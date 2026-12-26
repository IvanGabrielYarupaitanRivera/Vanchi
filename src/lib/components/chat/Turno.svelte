<script lang="ts">
	/**
	 * @component Turno.svelte
	 * @description Una pregunta y su respuesta: qué está haciendo el asistente, el texto que llega
	 * palabra por palabra, y su gráfico. Todo dentro de la conversación.
	 */
	import { tick, untrack } from 'svelte';
	import type { Attachment } from 'svelte/attachments';
	import { fly } from 'svelte/transition';
	import { whatsappUrlWith } from '$lib/constants/contact';
	import { renderMd, type Turno } from './chat';
	import { anima, partir, QUIETO, subir } from './movimiento';
	import Conversacion from './graficos/Conversacion.svelte';
	import Horas from './graficos/Horas.svelte';
	import Plan from './graficos/Plan.svelte';
	import Precio from './graficos/Precio.svelte';
	import Proyectos from './graficos/Proyectos.svelte';
	import Tiempo from './graficos/Tiempo.svelte';

	interface Props {
		turno: Turno;
		/** Recién preguntada: se anima. Al volver a una conversación, no. */
		vivo: boolean;
		ultimo: boolean;
		retomada: boolean;
		llena: boolean;
		aloja: Attachment<HTMLElement>;
		onescribe: () => void;
		oncompleta: (estado: Turno['estado']) => void;
		onpulso: () => void;
		onmostrar: (el: Element) => void;
	}
	let {
		turno,
		vivo,
		ultimo,
		retomada,
		llena,
		aloja,
		onescribe,
		oncompleta,
		onpulso,
		onmostrar
	}: Props = $props();

	const TEMAS: Record<string, string> = {
		precios: 'precios',
		servicio: 'servicios',
		proyecto: 'proyectos',
		'sobre-mi': 'la empresa',
		stack: 'tecnologías',
		legal: 'condiciones'
	};
	const PREPARANDO: Partial<Record<NonNullable<Turno['grafico']>['tipo'], string>> = {
		plan: 'Dibujando tu plan',
		conversacion: 'Preparando un ejemplo',
		horas: 'Preparando la cuenta'
	};
	const MENSAJES = {
		fallo: 'Ahora mismo no puedo responderte. Escríbenos por WhatsApp y te atendemos en persona.',
		detenida: 'Detuviste la respuesta.'
	};

	// svelte-ignore state_referenced_locally
	const animado = vivo || turno.estado === 'pensando';
	let fase = $state<'espera' | 'texto' | 'completa'>(animado ? 'espera' : 'completa');
	let palabras: HTMLElement[] = [];
	let reloj: ReturnType<typeof setTimeout> | undefined;

	const lista = $derived(turno.estado !== 'pensando');
	const texto = $derived(
		turno.estado === 'fallo' || turno.estado === 'detenida' ? MENSAJES[turno.estado] : turno.texto
	);
	const grafico = $derived(turno.estado === 'lista' ? turno.grafico : null);
	/** El plan ya trae su propio botón. */
	const contacto = $derived(
		turno.estado === 'lista' && turno.grafico?.tipo !== 'plan' ? turno.contacto : null
	);

	/** Lo que hace de verdad, según lo que ya consultó. */
	const estado = $derived.by(() => {
		const paso = turno.pasos.at(-1);
		if (paso) {
			if (paso.categoria === 'universo') return 'Recordando';
			const tema = paso.categoria ? TEMAS[paso.categoria] : null;
			const n = paso.documentos;
			return `Leyendo ${n === 1 ? 'un documento' : `${n || 'los'} documentos`}${tema ? ` de ${tema}` : ''}`;
		}
		return (turno.grafico && PREPARANDO[turno.grafico.tipo]) ?? 'Pensando';
	});

	$effect(() => {
		if (lista && untrack(() => fase) === 'espera') fase = 'texto';
	});
	$effect(() => () => clearTimeout(reloj));

	/** El texto se acomoda entero y las palabras aparecen una a una, sin que nada salte. */
	const escribir: Attachment<HTMLElement> = (caja) => {
		caja.innerHTML = renderMd(texto);
		// Nadie llega a WhatsApp con el mensaje vacío.
		for (const a of caja.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"]')) {
			a.href = whatsappUrlWith(
				turno.contacto ?? `Hola, Vanchi. Tengo una pregunta: ${turno.pregunta}`
			);
		}
		if (untrack(() => fase) !== 'texto') return;
		untrack(onescribe);
		palabras = partir(caja);
		const ritmo = Math.min(34, 1800 / palabras.length);
		palabras.forEach((p, i) =>
			anima(
				p,
				[
					{ opacity: 0, transform: 'translateY(.4em)' },
					{ opacity: 1, transform: 'none' }
				],
				420,
				{ delay: i * ritmo }
			)
		);
		reloj = setTimeout(completar, QUIETO ? 0 : palabras.length * ritmo + 200);
	};

	async function completar() {
		if (fase !== 'texto') return;
		clearTimeout(reloj);
		fase = 'completa';
		await tick();
		oncompleta(turno.estado);
	}

	/** Muestra de una vez lo que falta. */
	export function saltar() {
		for (const p of palabras) for (const a of p.getAnimations()) a.finish();
		void completar();
	}

	const entrar: Attachment<HTMLElement> = (caja) => {
		if (animado) subir(caja.querySelectorAll('[data-entra]'));
	};
</script>

<article
	class={[
		'mx-auto max-w-166 border-base-300 py-4 not-first:border-t',
		ultimo && llena && 'min-h-full'
	]}
>
	{#if ultimo}
		<div data-nido class="mx-auto mb-2.5 h-13 w-13" {@attach aloja}></div>
	{/if}
	{#if retomada}
		<p class="mb-1 text-center text-sm text-secondary">Seguimos donde lo dejamos</p>
	{/if}
	<h2
		data-pregunta
		class={[
			'text-center font-display leading-[1.1] font-semibold tracking-[-0.03em] text-balance wrap-anywhere',
			turno.pregunta.length > 90
				? 'text-lg lg:text-xl'
				: turno.pregunta.length > 26
					? 'text-2xl lg:text-[2.125rem]'
					: 'text-[1.75rem] lg:text-[2.75rem]'
		]}
	>
		{turno.pregunta}
	</h2>

	<div class="mt-4">
		{#if fase === 'espera'}
			<p class="grid min-h-7 text-center text-secondary">
				{#key estado}
					<span
						class="col-start-1 row-start-1"
						in:fly={{ y: 10, duration: QUIETO ? 0 : 320 }}
						out:fly={{ y: -10, duration: QUIETO ? 0 : 220 }}>{estado}…</span
					>
				{/key}
			</p>
		{:else}
			<div
				class="texto mx-auto max-w-[34rem] text-center text-base leading-[1.65] text-balance wrap-anywhere lg:text-lg"
				{@attach escribir}
			></div>
		{/if}

		{#if fase === 'completa'}
			<div {@attach entrar}>
				{#if grafico}
					<div class="mt-5">
						{#if grafico.tipo === 'precio'}
							<Precio />
						{:else if grafico.tipo === 'tiempo'}
							<Tiempo />
						{:else if grafico.tipo === 'proyectos'}
							<Proyectos casos={grafico.casos} {onmostrar} />
						{:else if grafico.tipo === 'horas'}
							<Horas consultas={grafico.consultas} minutos={grafico.minutos} {onpulso} />
						{:else if grafico.tipo === 'plan'}
							<Plan plan={grafico.plan} vivo={animado} />
						{:else}
							<Conversacion mensajes={grafico.mensajes} vivo={animado} {onmostrar} />
						{/if}
					</div>
				{/if}

				{#if contacto}
					<div data-entra class="mt-5 text-center">
						<a
							href={whatsappUrlWith(contacto)}
							target="_blank"
							rel="external noopener noreferrer"
							class="mx-auto flex min-h-11 w-fit items-center rounded-full bg-base-content px-5 text-sm font-medium text-base-100"
						>
							Hablar con Ivan por WhatsApp
						</a>
						<p class="mt-2 text-sm text-secondary">Tu mensaje ya va escrito.</p>
					</div>
				{/if}

				{#if turno.estado === 'fallo'}
					<a
						data-entra
						href={whatsappUrlWith(`Hola, Vanchi. Tengo una pregunta: ${turno.pregunta}`)}
						target="_blank"
						rel="external noopener noreferrer"
						class="mx-auto mt-5 flex min-h-11 w-fit items-center rounded-full bg-base-content px-5 text-sm font-medium text-base-100"
					>
						Escribir por WhatsApp
					</a>
				{/if}
			</div>
		{/if}
	</div>
</article>

<style>
	.texto :global(:is(p, ul, ol) + :is(p, ul, ol)) {
		margin-top: 0.75rem;
	}
	.texto :global(:is(ul, ol)) {
		width: fit-content;
		max-width: 100%;
		margin-inline: auto;
		padding-left: 1.25rem;
		text-align: left;
		text-wrap: wrap;
		list-style: disc;
	}
	.texto :global(ol) {
		list-style: decimal;
	}
	.texto :global(li::marker) {
		color: var(--color-accent);
	}
	.texto :global(strong) {
		font-weight: 600;
	}
	/* El subrayado no pasa a las palabras animadas (inline-block): cada una lleva el suyo. */
	.texto :global(a) {
		color: var(--color-accent);
		font-weight: 600;
	}
	.texto :global(:is(a, a span)) {
		text-decoration: underline 2px;
		text-underline-offset: 4px;
	}
	.texto :global(a:hover) {
		color: var(--color-base-content);
	}
	.texto :global(a .signo) {
		color: var(--color-base-content);
		font-weight: 400;
		text-decoration: none;
	}
</style>

<script lang="ts">
	import { ArrowUp } from '@lucide/svelte';
	import { useConvexClient, useQuery } from 'convex-svelte';
	import { onMount, tick, untrack } from 'svelte';
	import type { Attachment } from 'svelte/attachments';
	import { api } from '$convex/_generated/api';
	import icon from '$lib/assets/icons/icon.svg';
	import cerrosAncho from '$lib/assets/images/site/hero-cordillera.avif';
	import cerrosAngosto from '$lib/assets/images/site/hero-cordillera.avif?w=960&format=avif&quality=50&imagetools';
	import SEO from '$lib/components/SEO.svelte';
	import {
		nuevaSesion,
		olvidar,
		PARA_EMPEZAR,
		recordar,
		recuperar,
		type Sesion,
		type Turno as TurnoChat
	} from '$lib/components/chat/chat';
	import { LogoVivo } from '$lib/components/chat/logo-vivo';
	import {
		acomodar,
		anima,
		desde,
		encima,
		espera,
		fantasma,
		QUIETO,
		subir,
		VIAJE
	} from '$lib/components/chat/movimiento';
	import Resumen from '$lib/components/chat/Resumen.svelte';
	import Turno from '$lib/components/chat/Turno.svelte';
	import Valle from '$lib/components/chat/Valle.svelte';

	/** Pasado este tiempo sin respuesta, se ofrece WhatsApp. */
	const PACIENCIA = 45_000;
	const ESPERA_MEMORIA = 6_000;

	const convex = useConvexClient();

	let sesion = $state.raw<Sesion | null>(null);
	/** Hay una conversación guardada y todavía no llega. */
	let recuperando = $state(false);
	let retomada = $state<number | null>(null);
	/** La pregunta recién enviada, hasta que el servidor la devuelva. */
	let local = $state.raw<TurnoChat | null>(null);
	/** Cuántas veces se envió cada pregunta desde esta página: distingue lo nuevo de lo guardado. */
	let intentos = $state<Record<number, number>>({});
	let vencido = $state<number | null>(null);
	let ocupado = $state(false);
	let campo = $state('');
	let resumen = $state<{ texto: string | null } | null>(null);
	let anuncio = $state('');

	let logo = $state.raw<LogoVivo>();
	let vacio = $state<HTMLElement>();
	let ideas = $state<HTMLElement>();
	let cerros = $state<HTMLElement>();
	let registro = $state<HTMLElement>();
	let formulario: HTMLFormElement;
	let entrada: HTMLInputElement;
	let partes = $state<Turno[]>([]);

	const consulta = useQuery(api.agentV2.conversations.ver, () =>
		sesion?.threadId ? { threadId: sesion.threadId, clave: sesion.clave } : 'skip'
	);
	const guardados = $derived(recuperando ? [] : (consulta.data ?? []));
	const turnos = $derived.by(() => {
		const lista = guardados.map((t) =>
			t.estado === 'pensando' && t.orden === vencido ? { ...t, estado: 'fallo' as const } : t
		);
		if (local && !lista.some((t) => t.orden === local?.orden)) lista.push(local);
		return lista;
	});
	const ultimo = $derived(turnos.at(-1));
	const conversa = $derived(turnos.length > 0);
	const pensando = $derived(ultimo?.estado === 'pensando' ? ultimo.orden : null);
	/** Lo que la persona podría decir ahora. Aparece en gris dentro del cuadro. */
	const propuesta = $derived(ocupado || resumen ? '' : (ultimo?.sugerencia ?? ''));
	let pista = $state('');
	const hayRespuesta = $derived(turnos.some((t) => t.estado === 'lista'));

	/** El mismo sol pasa de una pregunta a la siguiente. */
	const aloja: Attachment<HTMLElement> = (nido) => {
		if (logo) nido.append(logo.el);
	};

	onMount(() => {
		logo = new LogoVivo(QUIETO, alternarNoche);
		const guardada = recuperar();
		sesion = guardada ?? nuevaSesion();
		recuperando = !!guardada;
		if (!guardada) saludar();
		else logo.girar(330);

		const limite = setTimeout(() => {
			if (recuperando) empezarSinMemoria();
		}, ESPERA_MEMORIA);
		return () => {
			clearTimeout(limite);
			logo?.destruir();
			document.documentElement.classList.remove('noche');
		};
	});

	async function saludar() {
		logo?.girar(620);
		await espera(520);
		if (conversa) return;
		logo?.parar();
		void logo?.guinar();
	}

	// ─── Memoria ──────────────────────────────────────────────

	function empezarSinMemoria() {
		recuperando = false;
		sesion = nuevaSesion();
		void saludar();
	}

	$effect(() => {
		if (!recuperando || (consulta.data === undefined && !consulta.error)) return;
		untrack(() => void retomar(consulta.data ?? []));
	});

	async function retomar(lista: TurnoChat[]) {
		const final = lista.at(-1);
		if (!final) {
			olvidar();
			return empezarSinMemoria();
		}
		const viejoLogo = logo?.el.getBoundingClientRect();
		for (const el of [vacio, ideas, cerros]) fantasma(el);
		retomada = final.orden;
		ocupado = final.estado === 'pensando';
		recuperando = false;
		await tick();
		// Abre en la última pregunta, no al final de su respuesta.
		registro?.querySelector('article:last-of-type')?.scrollIntoView({ block: 'start' });
		if (logo && viejoLogo) desde(logo.el, viejoLogo);
		if (ocupado) return;
		logo?.parar();
		void logo?.guinar();
	}

	async function reiniciar() {
		if (pensando !== null) void detener();
		olvidar();
		fantasma(registro);
		sesion = nuevaSesion();
		local = resumen = retomada = vencido = null;
		intentos = {};
		ocupado = false;
		campo = '';
		await tick();
		subir([vacio?.querySelector('h1'), formulario, ...(ideas?.children ?? [])].filter((e) => !!e));
		void saludar();
	}

	// ─── Preguntar ────────────────────────────────────────────

	async function preguntar(texto: string) {
		const pregunta = texto.trim();
		if (!pregunta || ocupado || recuperando || !sesion) return;

		// 1. Guarda dónde está todo.
		const antes = {
			logo: logo?.el.getBoundingClientRect(),
			formulario: formulario.getBoundingClientRect(),
			entrada: entrada.getBoundingClientRect()
		};
		const primera = !conversa;
		const anterior = registro?.querySelector('article:last-of-type');
		const anteriorFin = anterior?.getBoundingClientRect().bottom ?? 0;
		if (primera) for (const el of [vacio, ideas, cerros]) fantasma(el);

		// 2. Cambia la página de una vez.
		const orden = (guardados.at(-1)?.orden ?? -1) + 1;
		local = {
			orden,
			creado: Date.now(),
			pregunta,
			estado: 'pensando',
			pasos: [],
			texto: '',
			grafico: null,
			contacto: null,
			sugerencia: null
		};
		intentos[orden] = (intentos[orden] ?? 0) + 1;
		ocupado = true;
		retomada = vencido = resumen = null;
		campo = '';
		void enviar(sesion, local);
		await tick();
		if (!registro) return;
		registro.scrollTop = registro.scrollHeight;
		const raton = matchMedia('(pointer: fine)').matches;
		const cierraTeclado = !raton && document.activeElement === entrada;
		if (raton) entrada.focus({ preventScroll: true });
		// En el celular se cierra el teclado, para leer la respuesta con espacio.
		else entrada.blur();

		// 3. Anima desde lo guardado: la pregunta sale del cuadro y se vuelve título.
		logo?.girar(330);
		if (logo && antes.logo) desde(logo.el, antes.logo);
		if (primera) desde(formulario, antes.formulario);
		else if (anterior) {
			acomodar(
				anterior,
				anterior.getBoundingClientRect().top + anteriorFin - anterior.getBoundingClientRect().bottom
			);
		}
		const titulo = registro.querySelector<HTMLElement>('article:last-of-type [data-pregunta]');
		if (titulo && !QUIETO) volar(titulo, antes.entrada, cierraTeclado);
	}

	function volar(titulo: HTMLElement, cuadro: DOMRect, cierraTeclado: boolean) {
		const caja = titulo.getBoundingClientRect();
		const alto = registro?.clientHeight ?? 0;
		if (cierraTeclado && registro) {
			// Al cerrarse el teclado, la pregunta baja hasta quedar entera: se apunta ya a ese lugar.
			const inicio = titulo.closest('article')?.getBoundingClientRect().top ?? 0;
			caja.y += Math.max(0, registro.getBoundingClientRect().top - inicio);
		}
		const rango = document.createRange();
		rango.selectNodeContents(titulo);
		const escala = 16 / parseFloat(getComputedStyle(titulo).fontSize);
		const x = cuadro.left - caja.left - (rango.getBoundingClientRect().left - caja.left) * escala;
		const copia = titulo.cloneNode(true) as HTMLElement;
		copia.classList.add('z-10', 'origin-top-left');
		encima(copia, caja);
		titulo.style.opacity = '0';
		const vuelo = anima(
			copia,
			[
				{ transform: `translate(${x}px, ${cuadro.top - caja.top + 12}px) scale(${escala})` },
				{ transform: 'none' }
			],
			620,
			{ easing: VIAJE }
		);
		vuelo.finished.finally(() => {
			titulo.style.opacity = '';
			copia.remove();
		});

		// Si al crecer la conversación el título quedó en otro sitio, el destino se corrige en el vuelo.
		const chat = copia.offsetParent;
		if (!chat) return;
		const destino = caja.top - chat.getBoundingClientRect().top;
		const seguir = () => {
			if (!copia.isConnected) return;
			if (registro && registro.clientHeight > alto) {
				const real = titulo.getBoundingClientRect().top - chat.getBoundingClientRect().top;
				const avance = vuelo.effect?.getComputedTiming().progress ?? 1;
				copia.style.top = `${destino + (real - destino) * avance}px`;
			}
			requestAnimationFrame(seguir);
		};
		requestAnimationFrame(seguir);
	}

	async function enviar(actual: Sesion, turno: TurnoChat) {
		try {
			const { threadId, orden } = await convex.mutation(api.agentV2.conversations.enviar, {
				...actual,
				pregunta: turno.pregunta
			});
			if (sesion !== actual) return; // Empezó de nuevo mientras se enviaba.
			intentos[orden] ||= 1;
			if (threadId !== actual.threadId) {
				sesion = { ...actual, threadId };
				recordar(sesion);
			}
			if (orden !== turno.orden) local = null;
		} catch (error) {
			console.error('No se pudo enviar la pregunta', error);
			if (local === turno) local = { ...turno, estado: 'fallo' };
		}
	}

	async function detener() {
		if (!sesion?.threadId) return;
		const { threadId, clave } = sesion;
		await convex.mutation(api.agentV2.conversations.detener, { threadId, clave }).catch(() => {});
	}

	function alEnviar(e: SubmitEvent) {
		e.preventDefault();
		if (!ocupado) void preguntar(campo.trim() || propuesta);
		else if (pensando !== null) void detener();
		else partes[turnos.length - 1]?.saltar();
	}

	/** La sugerencia se escribe sola, en gris, como si alguien la estuviera pensando. */
	$effect(() => {
		const texto = propuesta;
		pista = QUIETO ? texto : '';
		if (!texto || QUIETO) return;
		let letras = 0;
		const reloj = setInterval(() => {
			pista = texto.slice(0, ++letras);
			if (letras >= texto.length) clearInterval(reloj);
		}, 22);
		return () => clearInterval(reloj);
	});

	/** Tab o flecha derecha la pasan al cuadro para corregirla. Si ya hay texto, Tab sigue su camino. */
	function alTeclear(e: KeyboardEvent) {
		if (campo || !propuesta || e.shiftKey || (e.key !== 'Tab' && e.key !== 'ArrowRight')) return;
		e.preventDefault();
		usarPropuesta();
	}

	function usarPropuesta() {
		campo = propuesta;
		logo?.diente();
		entrada.focus({ preventScroll: true });
	}

	$effect(() => {
		if (pensando === null) return;
		const orden = pensando;
		const reloj = setTimeout(() => (vencido = orden), PACIENCIA);
		return () => clearTimeout(reloj);
	});

	function alCompletar(estado: TurnoChat['estado']) {
		ocupado = false;
		logo?.parar();
		if (estado === 'lista') void logo?.guinar();
		anuncio = ultimo?.texto || 'No hubo respuesta. Puedes escribir por WhatsApp.';
		if (!registro) return;
		const sobra = registro.scrollHeight - registro.clientHeight - registro.scrollTop;
		if (sobra > 0) {
			registro.scrollBy({
				top: Math.min(sobra, registro.clientHeight * 0.4),
				behavior: QUIETO ? 'auto' : 'smooth'
			});
		}
	}

	/** Trae a la vista algo de la conversación, sin pasarse de su inicio. */
	function mostrar(el: Element) {
		if (!registro) return;
		const marco = registro.getBoundingClientRect();
		const r = el.getBoundingClientRect();
		const alInicio = r.top - marco.top - 12;
		const falta = Math.max(0, r.bottom - marco.bottom + 20);
		const top = r.top < marco.top ? alInicio : Math.min(falta, alInicio);
		if (top) registro.scrollBy({ top, behavior: QUIETO ? 'auto' : 'smooth' });
	}

	// ─── Llevar la conversación a WhatsApp ────────────────────

	async function llevar() {
		if (!sesion?.threadId || ocupado || resumen) return;
		const { threadId, clave } = sesion;
		const mio: { texto: string | null } = $state({ texto: null });
		resumen = mio;
		logo?.girar(330);
		await tick();
		registro?.scrollTo({ top: registro.scrollHeight, behavior: QUIETO ? 'auto' : 'smooth' });
		const propio = await convex
			.action(api.agentV2.conversations.resumir, { threadId, clave })
			.catch(() => null);
		const preguntas = turnos.map((t) => `"${t.pregunta}"`).slice(-3);
		mio.texto =
			propio ?? `Hola, Vanchi. Conversé con su asistente y pregunté: ${preguntas.join(', ')}.`;
		if (resumen !== mio) return;
		logo?.parar();
		void logo?.guinar();
		await tick();
		registro?.scrollTo({ top: registro.scrollHeight, behavior: QUIETO ? 'auto' : 'smooth' });
	}

	// ─── El valle del fondo ───────────────────────────────────

	/** Se aclara cuando el texto llega hasta él, para que siempre se lea bien. */
	let cielo = $state(true);
	let ladera = $state(true);

	const vigilarValle: Attachment<HTMLElement> = (caja) => {
		const medir = () => {
			const marco = caja.getBoundingClientRect();
			const fin = caja.querySelector('article:last-of-type > div:last-child');
			const valle = caja.parentElement?.querySelector('[data-valle]')?.getBoundingClientRect();
			if (!fin || !valle) return;
			// Arriba están la luna y las estrellas; los cerros y Rambo, en la mitad de abajo.
			const texto = resumen ? marco.bottom : fin.getBoundingClientRect().bottom;
			cielo = texto < valle.top + valle.height * 0.08;
			ladera = texto < valle.top + valle.height * 0.5;
		};
		const tamano = new ResizeObserver(medir);
		const observar = () => {
			tamano.disconnect();
			tamano.observe(caja);
			const fin = caja.querySelector('article:last-of-type > div:last-child');
			if (fin) tamano.observe(fin);
		};
		const cambios = new MutationObserver(observar);
		cambios.observe(caja, { childList: true, subtree: true });
		observar();
		caja.addEventListener('scroll', medir, { passive: true });
		return () => {
			tamano.disconnect();
			cambios.disconnect();
			caja.removeEventListener('scroll', medir);
		};
	};

	// ─── Día y noche ──────────────────────────────────────────

	/** La noche sale del ojo que guiña, como en la animación del logo. */
	async function alternarNoche() {
		if (!logo) return;
		const html = document.documentElement;
		const cambiar = () => html.classList.toggle('noche');
		if (!logo.girando) {
			void logo.guinar();
			await espera(800);
		}
		if (QUIETO || !document.startViewTransition) return cambiar();
		const r = logo.el.getBoundingClientRect();
		const x = r.left + r.width * 0.534;
		const y = r.top + r.height * 0.3625;
		const radio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
		await document.startViewTransition(cambiar).ready;
		html.animate(
			{ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radio}px at ${x}px ${y}px)`] },
			{
				duration: 850,
				easing: 'cubic-bezier(.5,0,.2,1)',
				pseudoElement: '::view-transition-new(root)'
			}
		);
	}
</script>

<SEO
	title="Chat con el asistente de IA | Vanchi"
	description="Conversa con el asistente de Vanchi: precios, tiempos, proyectos y cómo trabajaría un asistente en tu negocio. Gratis y sin formulario."
	url="https://www.vanchi.pro/chat"
/>

<div class={['flex min-h-0 flex-1 flex-col', !conversa && 'justify-center overflow-y-auto']}>
	{#if conversa}
		<div class="relative flex min-h-0 flex-1 flex-col">
			<Valle {cielo} cerros={ladera} />
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<div
				bind:this={registro}
				role="region"
				aria-label="Conversación"
				tabindex="0"
				{@attach vigilarValle}
				class="registro relative min-h-0 flex-1 overflow-y-auto px-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-base-content"
			>
				<h1 class="sr-only">Chat con el asistente de Vanchi</h1>
				{#each turnos as turno, i (`${turno.orden}.${intentos[turno.orden] ?? 0}`)}
					{@const esUltimo = i === turnos.length - 1}
					<Turno
						bind:this={partes[i]}
						{turno}
						vivo={!!intentos[turno.orden]}
						ultimo={esUltimo}
						retomada={retomada === turno.orden}
						llena={!resumen}
						{aloja}
						onescribe={() => logo?.ritmo(70)}
						oncompleta={alCompletar}
						onpulso={() => logo?.diente()}
						onmostrar={mostrar}
					/>
				{/each}
				{#if resumen}
					<Resumen bind:texto={resumen.texto} />
				{/if}
			</div>
		</div>
	{:else}
		<img
			bind:this={cerros}
			srcset="{cerrosAngosto} 960w, {cerrosAncho} 2752w"
			sizes="100vw"
			alt=""
			class="estampa pointer-events-none absolute bottom-0 left-0 h-[20%] w-full mask-t-from-55% object-cover object-top lg:h-[30%]"
		/>
		<div bind:this={vacio} class="relative px-5 text-center">
			<div data-nido class="mx-auto h-18 w-18 lg:h-22 lg:w-22" {@attach aloja}>
				{#if !logo}
					<span
						class="block h-full w-full bg-base-content"
						style:mask={`url("${icon}") center / contain no-repeat`}
						style:-webkit-mask={`url("${icon}") center / contain no-repeat`}
					></span>
				{/if}
			</div>
			<h1
				class="mt-6 font-display text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance lg:text-[4.75rem]"
			>
				¿Qué quieres <span class="text-accent">saber?</span>
			</h1>
		</div>
	{/if}

	<div
		data-pie
		class={[
			'relative w-full shrink-0 px-5',
			conversa ? 'border-t border-base-300 pt-4 pb-3' : 'mx-auto max-w-176 pt-7 pb-5'
		]}
	>
		<form
			bind:this={formulario}
			onsubmit={alEnviar}
			class="mx-auto flex max-w-166 items-center gap-2 rounded-full border border-base-300 bg-base-100 py-1.5 pr-1.5 pl-5 transition-colors duration-200 focus-within:border-base-content"
		>
			<input
				bind:this={entrada}
				bind:value={campo}
				oninput={() => logo?.diente()}
				onkeydown={alTeclear}
				type="text"
				aria-label="Tu pregunta"
				aria-describedby={propuesta ? 'propuesta' : undefined}
				placeholder={propuesta ? pista : 'Escribe tu pregunta'}
				autocomplete="off"
				enterkeyhint="send"
				maxlength="1000"
				class="h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-secondary placeholder-shown:text-ellipsis"
			/>
			{#if propuesta && !campo}
				<span id="propuesta" class="sr-only">
					Sugerencia: {propuesta}. Pulsa Tab para usarla o Enter para enviarla.
				</span>
				<button
					type="button"
					tabindex="-1"
					aria-hidden="true"
					onclick={usarPropuesta}
					class="hidden h-8 shrink-0 cursor-pointer items-center rounded-full border border-base-300 px-3 text-sm text-secondary transition-colors duration-200 hover:border-base-content hover:text-base-content lg:flex"
				>
					Tab
				</button>
			{/if}
			<button
				aria-label={ocupado ? 'Detener' : 'Enviar'}
				class="relative grid h-11 w-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full bg-base-content text-base-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content"
			>
				<ArrowUp
					size={20}
					strokeWidth={2}
					aria-hidden="true"
					class={[
						'col-start-1 row-start-1 transition-all duration-200 ease-out motion-reduce:transition-none',
						ocupado && '-translate-y-9 opacity-0'
					]}
				/>
				<span
					aria-hidden="true"
					class={[
						'col-start-1 row-start-1 h-3.5 w-3.5 rounded-[3px] bg-current transition-transform duration-200 ease-out motion-reduce:transition-none',
						!ocupado && 'scale-0'
					]}
				></span>
			</button>
		</form>

		{#if conversa}
			<div class="mt-1 flex flex-wrap items-center justify-center gap-x-5 text-sm text-secondary">
				{#if hayRespuesta}
					<button
						type="button"
						onclick={llevar}
						disabled={ocupado || !!resumen}
						class="min-h-11 cursor-pointer underline underline-offset-4 transition-colors duration-200 hover:text-base-content disabled:cursor-default disabled:opacity-60"
					>
						Seguir por WhatsApp
					</button>
				{/if}
				<button
					type="button"
					onclick={reiniciar}
					class="min-h-11 cursor-pointer underline underline-offset-4 transition-colors duration-200 hover:text-base-content"
				>
					Empezar de nuevo
				</button>
				<p class="w-full text-center lg:w-auto">La IA puede equivocarse.</p>
			</div>
		{/if}
	</div>

	{#if !conversa}
		<div
			bind:this={ideas}
			class="relative mx-auto mb-[12vh] grid w-full max-w-176 shrink-0 grid-cols-2 gap-2 px-5 lg:gap-3"
		>
			{#each PARA_EMPEZAR as pregunta (pregunta)}
				<button
					type="button"
					onclick={() => preguntar(pregunta)}
					class="min-h-12 cursor-pointer rounded-full border border-base-300 bg-base-100 px-4 py-2 text-sm leading-snug text-balance transition-colors duration-200 hover:border-base-content hover:bg-base-200 lg:px-4 lg:text-base"
				>
					{pregunta}
				</button>
			{/each}
		</div>
	{/if}
	<p class="sr-only" aria-live="polite">{anuncio}</p>
</div>

<style>
	.registro {
		scrollbar-width: thin;
		scrollbar-color: var(--color-base-300) transparent;
		scrollbar-gutter: stable both-edges;
	}
</style>

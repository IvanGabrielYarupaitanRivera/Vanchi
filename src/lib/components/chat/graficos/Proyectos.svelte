<script lang="ts">
	/** Tres casos con sus capturas. Al tocar uno, su imagen crece ahí mismo, sin salir del chat. */
	import { ArrowLeft, ArrowRight } from '@lucide/svelte';
	import { tick } from 'svelte';
	import { cubicInOut } from 'svelte/easing';
	import { fly } from 'svelte/transition';
	import type { Caso } from '$convex/agentV2/graficos';
	import { acomodar, desde, imprime, QUIETO, subir } from '../movimiento';
	import { FICHAS } from './casos';

	interface Props {
		casos: Caso[];
		onmostrar?: (el: Element) => void;
	}
	let { casos, onmostrar }: Props = $props();

	let caja: HTMLElement;
	let foto = $state<HTMLElement>();
	let abierto = $state<Caso | null>(null);
	let n = $state(0);
	let sentido = $state(0);
	const ficha = $derived(abierto && FICHAS[abierto]);
	const duration = QUIETO ? 0 : 460;

	async function abrir(caso: Caso, boton: HTMLElement) {
		const miniatura = abierto ? null : boton.querySelector('img')?.getBoundingClientRect();
		// Lo que está debajo acompaña el cambio de altura.
		const debajo = [
			caja.querySelector('[data-lista]'),
			caja.closest('article')?.querySelector('[data-sigue]')
		].filter((e) => !!e);
		const antes = debajo.map((e) => e.getBoundingClientRect().top);
		sentido = 0;
		n = 0;
		abierto = abierto === caso ? null : caso;
		await tick();
		debajo.forEach((e, i) => acomodar(e, antes[i], 520));
		if (!abierto) return;
		if (miniatura && foto) desde(foto, miniatura, 560);
		subir(caja.querySelectorAll('[data-leyenda]'), miniatura ? 260 : 60);
		onmostrar?.(caja);
	}

	function pasar(d: number) {
		if (!ficha) return;
		sentido = d;
		n = (n + d + ficha.capturas.length) % ficha.capturas.length;
	}
</script>

{#snippet flecha(d: number, nombre: string)}
	{@const Icono = d < 0 ? ArrowLeft : ArrowRight}
	<button
		type="button"
		aria-label={nombre}
		onclick={() => pasar(d)}
		class="grid h-11 w-11 cursor-pointer place-items-center rounded-full transition-colors duration-200 hover:bg-base-200 hover:text-base-content"
	>
		<Icono size={20} strokeWidth={1.75} aria-hidden="true" />
	</button>
{/snippet}

<div bind:this={caja}>
	{#if ficha}
		<div
			bind:this={foto}
			class="relative mx-auto aspect-video w-full max-w-[64dvh] overflow-hidden rounded-2xl"
		>
			{#key `${abierto}-${n}`}
				<img
					srcset={ficha.capturas[n]}
					sizes="(min-width: 1024px) 664px, 100vw"
					alt="{ficha.nombre}, captura {n + 1}"
					class="absolute inset-0 h-full w-full object-cover"
					in:fly={{ x: `${sentido * 100}%`, opacity: 1, duration, easing: cubicInOut }}
					out:fly={{ x: `${sentido * -30}%`, opacity: 1, duration, easing: cubicInOut }}
				/>
			{/key}
		</div>
		<div
			data-leyenda
			class="mt-1 flex items-center justify-center gap-2 text-sm text-secondary tabular-nums"
		>
			{@render flecha(-1, 'Captura anterior')}
			<p aria-live="polite">{n + 1} de {ficha.capturas.length}</p>
			{@render flecha(1, 'Captura siguiente')}
		</div>
		<p data-leyenda class="mb-4 text-center text-balance">{ficha.frase}</p>
	{/if}

	<div data-lista class={['grid gap-3', ficha ? 'grid-cols-3' : 'lg:grid-cols-3']}>
		{#each casos as caso, i (caso)}
			{@const { nombre, tipo, capturas } = FICHAS[caso]}
			<button
				type="button"
				data-entra
				aria-pressed={abierto === caso}
				onclick={(e) => abrir(caso, e.currentTarget)}
				class={[
					'flex cursor-pointer items-stretch overflow-hidden rounded-2xl border leading-snug transition-colors duration-200 hover:border-base-content lg:flex-col lg:text-center',
					abierto === caso ? 'border-base-content' : 'border-base-300',
					ficha ? 'justify-center text-center' : 'text-left'
				]}
			>
				{#if !ficha}
					<img
						srcset={capturas[0]}
						sizes="(min-width: 1024px) 214px, 128px"
						alt=""
						class="aspect-16/10 w-32 border-r border-base-300 object-cover object-top lg:w-full lg:border-r-0 lg:border-b"
						{@attach imprime(i)}
					/>
				{/if}
				<span class={['flex flex-col justify-center py-3', ficha ? 'px-1' : 'px-4 lg:px-2']}>
					<span class="font-display font-semibold tracking-[-0.02em]">{nombre}</span>
					<span class="text-sm text-secondary">{tipo}</span>
				</span>
			</button>
		{/each}
	</div>
</div>

<script lang="ts">
	/** Cuenta con los datos de la persona: es el tiempo que hoy se le va, no un ahorro prometido. */
	import { cubicOut } from 'svelte/easing';
	import { Tween } from 'svelte/motion';
	import { onMount } from 'svelte';
	import { QUIETO } from '../movimiento';

	interface Props {
		consultas?: number;
		minutos?: number;
		/** El sol acompaña cada movimiento del control. */
		onpulso?: () => void;
	}
	let { consultas = 30, minutos = 3, onpulso }: Props = $props();

	const DIAS = 26;
	const JORNADA = 8;
	const MAX_CONSULTAS = 60;
	const MAX_MINUTOS = 6;

	// svelte-ignore state_referenced_locally
	let alDia = $state(Math.max(1, Math.round(consultas)));
	// svelte-ignore state_referenced_locally
	let cadaUna = $state(Math.max(1, Math.round(minutos)));
	// svelte-ignore state_referenced_locally
	const topeConsultas = Math.max(MAX_CONSULTAS, alDia);
	// svelte-ignore state_referenced_locally
	const topeMinutos = Math.max(MAX_MINUTOS, cadaUna);

	const horas = $derived((alDia * cadaUna * DIAS) / 60);
	const dias = $derived(horas / JORNADA);
	const diasTexto = $derived(dias.toLocaleString('es-PE', { maximumFractionDigits: 1 }));

	let lista = $state(QUIETO);
	const contador = new Tween(0, { easing: cubicOut });
	$effect(() => {
		contador.set(horas, { duration: QUIETO ? 0 : contador.current ? 220 : 900 });
	});
	onMount(() => {
		const cuadro = requestAnimationFrame(() => (lista = true));
		return () => cancelAnimationFrame(cuadro);
	});

	let movido = $state(false);
	function mover() {
		movido = true;
		onpulso?.();
	}
</script>

{#snippet control(nombre: string, valor: number, tope: number, cambiar: (n: number) => void)}
	<label class="block">
		<span class="flex justify-between">
			{nombre}<output class="font-semibold tabular-nums">{valor}</output>
		</span>
		<input
			type="range"
			min="1"
			max={tope}
			value={valor}
			oninput={(e) => {
				cambiar(e.currentTarget.valueAsNumber);
				mover();
			}}
		/>
	</label>
{/snippet}

<div
	data-entra
	class="rounded-2xl border border-base-300 px-4 pt-4 pb-3 text-center text-sm lg:px-6 lg:text-base"
>
	<p class="font-display text-2xl leading-tight font-semibold tracking-[-0.02em]">
		<span class="mr-1 text-[3.5rem] tracking-[-0.04em] tabular-nums"
			>{Math.round(contador.current)}</span
		> horas al mes
	</p>
	<p class="text-secondary">
		{#if dias <= DIAS}
			Ocupa {diasTexto} de los {DIAS} días de trabajo de una persona
		{:else}
			Es más de un mes de trabajo de una persona
		{/if}
	</p>

	<div class="grid grid-cols-13 gap-1 pt-4 pb-5 lg:gap-1.5" aria-hidden="true">
		{#each { length: DIAS }, i (i)}
			<div class="h-6 overflow-hidden rounded-sm bg-base-200">
				<div
					class="h-full origin-bottom bg-accent transition-transform duration-200 ease-out motion-reduce:transition-none"
					style:transform="scaleY({lista ? Math.max(0, Math.min(1, dias - i)) : 0})"
					style:transition-delay="{movido ? 0 : i * 35}ms"
				></div>
			</div>
		{/each}
	</div>

	<div class="grid gap-1 lg:grid-cols-2 lg:gap-8">
		{@render control('Consultas al día', alDia, topeConsultas, (n) => (alDia = n))}
		{@render control('Minutos en cada una', cadaUna, topeMinutos, (n) => (cadaUna = n))}
	</div>
</div>

<style>
	input {
		display: block;
		width: 100%;
		height: 2.75rem;
		appearance: none;
		background: none;
		cursor: grab;
	}
	input::-webkit-slider-runnable-track {
		height: 2px;
		background: var(--color-base-300);
	}
	input::-moz-range-track {
		height: 2px;
		background: var(--color-base-300);
	}
	input::-webkit-slider-thumb {
		appearance: none;
		width: 1.375rem;
		height: 1.375rem;
		margin-top: -0.625rem;
		border: 0;
		border-radius: 50%;
		background: var(--color-base-content);
	}
	input::-moz-range-thumb {
		width: 1.375rem;
		height: 1.375rem;
		border: 0;
		border-radius: 50%;
		background: var(--color-base-content);
	}
	input:focus-visible {
		outline: 2px solid var(--color-base-content);
		outline-offset: -2px;
		border-radius: 0.5rem;
	}
</style>

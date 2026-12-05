<script lang="ts">
	/**
	 * @component DataBlock.svelte
	 * @description Contenedor universal de cards (16px, borde 1px, sin sombra).
	 *
	 * Niveles:
	 * - default:  bg-base-200, p-6 lg:p-10
	 * - compact:  bg-base-200, p-5 lg:p-7
	 * - elevated: bg-neutral,  p-6 lg:p-10  (solo 1 por pagina)
	 *
	 * hover=true agrega: lift de 2px + borde tinta.
	 *
	 * ANTI-PATRONES:
	 * - NO agregar shadow, blur o backdrop-filter.
	 * - NO anidar DataBlocks.
	 */

	import type { Snippet } from 'svelte';

	type DataBlockLevel = 'default' | 'compact' | 'elevated';

	let {
		level = 'default' as DataBlockLevel,
		padding = true,
		hover = false,
		children
	}: {
		level?: DataBlockLevel;
		padding?: boolean;
		hover?: boolean;
		children: Snippet;
	} = $props();

	const bg = $derived(level === 'elevated' ? 'bg-neutral' : 'bg-base-200');

	const pad = $derived(!padding ? '' : level === 'compact' ? 'p-5 lg:p-7' : 'p-6 lg:p-10');

	const fx = $derived(
		hover
			? 'group transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-base-content motion-reduce:transition-none'
			: ''
	);

	const containerClass = $derived(
		['relative rounded-2xl border border-base-300', bg, pad, fx].filter(Boolean).join(' ')
	);
</script>

<div class={containerClass}>
	{@render children()}
</div>

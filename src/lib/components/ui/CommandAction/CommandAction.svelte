<script lang="ts">
	/**
	 * @component CommandAction.svelte
	 * @description CTA button/link en pill. Sin DaisyUI.
	 *
	 * Renderiza <a> si recibe href, <button> si recibe onclick.
	 * Si se pasan ambos, href tiene prioridad.
	 *
	 * Niveles:
	 * - primary: pill de tinta sobre papel (CTA principal, 1 por vista)
	 * - outline-primary: pill transparente con borde base-300
	 * - ghost: texto con flecha, sin borde
	 * - secondary: pill base-200 con borde
	 *
	 * ANTI-PATRONES:
	 * - NO pasar colores fijos. Usar solo los niveles definidos.
	 */

	import type { Component } from 'svelte';

	type ActionLevel = 'primary' | 'outline-primary' | 'ghost' | 'secondary';
	type ActionSize = 'sm' | 'md';

	let {
		level = 'primary' as ActionLevel,
		size = 'md' as ActionSize,
		label,
		href,
		onclick,
		icon: Icon,
		target,
		rel
	}: {
		level?: ActionLevel;
		size?: ActionSize;
		label: string;
		href?: string;
		onclick?: () => void;
		icon?: Component;
		target?: string;
		rel?: string;
	} = $props();

	const isExternal = $derived(href?.startsWith('http'));
	const resolvedTarget = $derived(target ?? (isExternal ? '_blank' : undefined));
	const resolvedRel = $derived(rel ?? (isExternal ? 'external noopener noreferrer' : undefined));

	const sizeClass = $derived(
		level === 'ghost' ? 'h-11 px-1' : size === 'sm' ? 'h-10 px-4' : 'h-12 px-6'
	);

	const levelClass = $derived(
		level === 'primary'
			? 'border border-base-content bg-base-content text-base-100 hover:-translate-y-0.5'
			: level === 'outline-primary'
				? 'border border-base-300 bg-transparent text-base-content hover:border-base-content'
				: level === 'ghost'
					? 'text-base-content underline-offset-4 hover:underline'
					: 'border border-base-300 bg-base-200 text-base-content hover:border-base-content'
	);

	const actionClass = $derived(
		`inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-sans text-sm font-medium whitespace-nowrap transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content motion-reduce:transition-none lg:text-base ${sizeClass} ${levelClass}`
	);
</script>

{#if href}
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
	<a {href} target={resolvedTarget} rel={resolvedRel} class={actionClass}>
		{label}
		{#if Icon}
			<Icon class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
		{/if}
	</a>
{:else}
	<button {onclick} type="button" class={actionClass}>
		{label}
		{#if Icon}
			<Icon class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
		{/if}
	</button>
{/if}

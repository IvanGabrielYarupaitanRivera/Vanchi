<script lang="ts">
	/**
	 * @component Hero.svelte
	 * @description Encabezado de página. Canvas liso, texto siempre sobre papel.
	 *
	 * Niveles:
	 * - primary:   centrado y grande (portada alternativa)
	 * - secondary: centrado, para páginas de sección (nubes con parallax en márgenes, solo lg)
	 * - profile:   texto a la izquierda, foto a la derecha
	 * - tertiary:  encabezado compacto para páginas legales
	 *
	 * `italic_word` se pinta como segundo tono (matcha) dentro del título.
	 */

	import CommandAction from '../CommandAction/CommandAction.svelte';
	import { ArrowRight } from '@lucide/svelte';
	import type { Snippet } from 'svelte';
	import { BLANK_IMAGE } from '$lib/constants/images';
	import heroClouds from '$lib/assets/images/site/hero-nubes-internas.avif';

	/** Las nubes bajan más lento que la página: se quedan atrás, como un fondo lejano. */
	const SCROLL_RATE = 0.3;
	/** Desplazamiento máximo con el cursor, en px. */
	const POINTER_RANGE = 14;

	let heroEl: HTMLElement | undefined = $state();
	let cloudsEl: HTMLElement | undefined = $state();

	const target = { x: 0, scroll: 0 };
	const current = { x: 0, scroll: 0 };
	let frame = 0;

	const canMove = () =>
		window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches;

	/** Acerca la posición actual al objetivo en cada cuadro y se detiene al llegar. */
	function tick() {
		frame = 0;
		if (!cloudsEl) return;
		let moving = false;
		for (const key of ['x', 'scroll'] as const) {
			const gap = target[key] - current[key];
			const settled = Math.abs(gap) < (key === 'scroll' ? 0.3 : 0.002);
			current[key] = settled ? target[key] : current[key] + gap * 0.14;
			if (!settled) moving = true;
		}
		const x = current.x * POINTER_RANGE;
		const y = current.scroll * SCROLL_RATE;
		cloudsEl.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
		if (moving) frame = requestAnimationFrame(tick);
	}

	function requestTick() {
		if (!frame) frame = requestAnimationFrame(tick);
	}

	function onPointerMove(event: MouseEvent) {
		if (!cloudsEl || !canMove()) return;
		target.x = event.clientX / window.innerWidth - 0.5;
		requestTick();
	}

	function onScroll() {
		if (!heroEl || !cloudsEl || !canMove()) return;
		target.scroll = Math.min(window.scrollY, heroEl.offsetTop + heroEl.offsetHeight);
		requestTick();
	}

	$effect(() => {
		onScroll();
		return () => cancelAnimationFrame(frame);
	});

	export type HeroLevel = 'primary' | 'secondary' | 'profile' | 'tertiary';

	export interface HeroProps {
		level: HeroLevel;
		title: string;
		subtitle?: string;
		eyebrow?: string;
		italic_word?: string;
		action_label?: string;
		action_onclick?: () => void;
		action_secondary_label?: string;
		action_secondary_onclick?: () => void;
		image?: string;
		image_alt?: string;
		image_caption?: string;
		texture?: boolean;
		children?: Snippet;
	}

	let {
		level,
		title,
		subtitle,
		eyebrow,
		italic_word,
		action_label,
		action_onclick,
		action_secondary_label,
		action_secondary_onclick,
		image,
		image_alt,
		image_caption,
		texture = true,
		children
	}: HeroProps = $props();

	const segments = $derived.by(() => {
		if (!italic_word || !title.includes(italic_word)) {
			return { before: title, match: '', after: '' };
		}
		const index = title.indexOf(italic_word);
		return {
			before: title.slice(0, index),
			match: italic_word,
			after: title.slice(index + italic_word.length)
		};
	});
</script>

<svelte:window onmousemove={onPointerMove} onscroll={onScroll} />

{#snippet heading(sizeClass: string)}
	<h1
		class="font-display leading-[1.06] font-semibold tracking-[-0.03em] text-balance text-base-content {sizeClass}"
	>
		{segments.before}{#if segments.match}<span class="text-accent">{segments.match}</span
			>{/if}{segments.after}
	</h1>
{/snippet}

{#snippet actions(center: boolean)}
	{#if (action_label && action_onclick) || (action_secondary_label && action_secondary_onclick)}
		<div
			class="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center {center
				? 'sm:justify-center'
				: ''}"
		>
			{#if action_label && action_onclick}
				<CommandAction
					level="primary"
					label={action_label}
					onclick={action_onclick}
					icon={ArrowRight}
				/>
			{/if}
			{#if action_secondary_label && action_secondary_onclick}
				<CommandAction
					level="outline-primary"
					label={action_secondary_label}
					onclick={action_secondary_onclick}
				/>
			{/if}
		</div>
	{/if}
{/snippet}

{#if level === 'primary' || level === 'secondary'}
	<header bind:this={heroEl} class="relative overflow-hidden bg-base-100 px-5 lg:px-8">
		{#if texture && level === 'secondary'}
			<!-- Fondo lejano: nubes en los márgenes. Solo escritorio. -->
			<div
				bind:this={cloudsEl}
				class="pointer-events-none absolute inset-0 hidden lg:block"
				aria-hidden="true"
			>
				<picture>
					<source media="(min-width: 1024px)" srcset={heroClouds} />
					<img src={BLANK_IMAGE} alt="" class="h-auto w-full mask-t-from-75% mask-b-from-40%" />
				</picture>
			</div>
		{/if}

		<div
			class="relative mx-auto flex max-w-3xl flex-col items-center gap-6 text-center {level ===
			'primary'
				? 'pt-16 pb-24 lg:pt-28 lg:pb-36'
				: 'pt-14 pb-20 lg:pt-24 lg:pb-28'}"
		>
			{#if eyebrow}
				<p class="vanchi-eyebrow">{eyebrow}</p>
			{/if}
			{@render heading(level === 'primary' ? 'text-5xl lg:text-8xl' : 'text-4xl lg:text-6xl')}
			{#if subtitle}
				<p class="max-w-xl text-sm leading-relaxed text-pretty text-base-content/70 lg:text-lg">
					{subtitle}
				</p>
			{/if}
			{#if children}
				<div class="w-full">{@render children()}</div>
			{/if}
			<div class="mt-2 flex w-full justify-center">{@render actions(true)}</div>
		</div>
	</header>
{:else if level === 'profile'}
	<header class="bg-base-100 px-5 lg:px-8">
		<div
			class="mx-auto grid max-w-6xl gap-12 pt-14 pb-20 lg:grid-cols-12 lg:items-center lg:gap-16 lg:pt-24 lg:pb-28"
		>
			<div class="flex flex-col items-start gap-6 lg:col-span-7">
				{#if eyebrow}
					<p class="vanchi-eyebrow">{eyebrow}</p>
				{/if}
				{@render heading('text-5xl lg:text-7xl')}
				{#if subtitle}
					<p class="max-w-xl text-sm leading-relaxed text-pretty text-base-content/70 lg:text-lg">
						{subtitle}
					</p>
				{/if}
				{#if children}
					{@render children()}
				{/if}
				<div class="mt-2 w-full">{@render actions(false)}</div>
			</div>
			{#if image}
				<figure class="lg:col-span-5">
					<div class="overflow-hidden rounded-2xl border border-base-300 bg-base-200">
						<img src={image} alt={image_alt ?? ''} class="aspect-4/5 w-full object-cover" />
					</div>
					{#if image_caption}
						<figcaption class="mt-3 text-sm text-secondary">{image_caption}</figcaption>
					{/if}
				</figure>
			{/if}
		</div>
	</header>
{:else}
	<header class="bg-base-100 px-5 lg:px-8">
		<div class="mx-auto max-w-3xl border-b border-base-300 pt-14 pb-10 lg:pt-24 lg:pb-14">
			{#if subtitle}
				<p class="vanchi-eyebrow">{subtitle}</p>
			{/if}
			<h1
				class="mt-3 font-display text-4xl leading-tight font-semibold tracking-[-0.025em] text-base-content lg:text-5xl"
			>
				{title}
			</h1>
		</div>
	</header>
{/if}

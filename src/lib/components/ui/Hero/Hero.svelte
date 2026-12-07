<script lang="ts">
	/**
	 * @component Hero.svelte
	 * @description Encabezado de página. Canvas liso, texto siempre sobre papel.
	 *
	 * Niveles:
	 * - primary:   centrado y grande (portada alternativa)
	 * - secondary: centrado, para páginas de sección (con textura opcional en márgenes, solo lg)
	 * - profile:   texto a la izquierda, foto a la derecha
	 * - tertiary:  encabezado compacto para páginas legales
	 *
	 * `italic_word` se pinta como segundo tono (matcha) dentro del título.
	 */

	import CommandAction from '../CommandAction/CommandAction.svelte';
	import { ArrowRight } from '@lucide/svelte';
	import type { Snippet } from 'svelte';
	import domino from '$lib/assets/images/home/hero/shape-domino.avif';
	import hand from '$lib/assets/images/home/hero/shape-hand.avif';
	import heroClouds from '$lib/assets/images/site/hero-nubes.avif';

	const floats = [
		{ id: 'domino', src: domino, depth: 1.2, drift: 'vanchi-float-a' },
		{ id: 'hand', src: hand, depth: 0.8, drift: 'vanchi-float-b' }
	] as const;

	type FloatId = (typeof floats)[number]['id'];

	let heroEl: HTMLElement | undefined = $state();
	let reacting = $state<Partial<Record<FloatId, boolean>>>({});

	const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	function onPointerMove(event: MouseEvent) {
		if (!heroEl || reducedMotion()) return;
		const rect = heroEl.getBoundingClientRect();
		const dx = (event.clientX - rect.left) / rect.width - 0.5;
		const dy = (event.clientY - rect.top) / rect.height - 0.5;
		for (const layer of heroEl.querySelectorAll<HTMLElement>('[data-depth]')) {
			const depth = Number(layer.dataset.depth ?? 1);
			layer.style.translate = `${(-dx * 14 * depth).toFixed(1)}px ${(-dy * 14 * depth).toFixed(1)}px`;
		}
		for (const el of heroEl.querySelectorAll<HTMLElement>('[data-magnet]')) {
			const box = (el.parentElement ?? el).getBoundingClientRect();
			const mx = event.clientX - (box.left + box.width / 2);
			const my = event.clientY - (box.top + box.height / 2);
			const pull = Math.max(0, 1 - Math.hypot(mx, my) / 170);
			el.style.translate = `${(mx * 0.35 * pull).toFixed(1)}px ${(my * 0.35 * pull).toFixed(1)}px`;
		}
	}

	function react(id: FloatId) {
		if (reducedMotion() || reacting[id]) return;
		reacting[id] = true;
	}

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

<svelte:window onmousemove={onPointerMove} />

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
			<!-- Nubes arriba + flotantes interactivos en márgenes (solo escritorio) -->
			<div class="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
				<img
					src={heroClouds}
					alt=""
					class="absolute top-0 left-0 h-auto w-full mask-t-from-75% mask-b-from-40% mix-blend-multiply"
					loading="lazy"
				/>
			</div>
			<div class="pointer-events-none absolute inset-0 z-10 hidden lg:block" aria-hidden="true">
				{#each floats as float (float.id)}
					<div
						data-depth={float.depth}
						class="absolute {float.id === 'domino'
							? 'top-14 left-[max(2rem,calc(50%-34rem))]'
							: 'right-[max(2rem,calc(50%-34rem))] bottom-10'}"
					>
						<button
							type="button"
							tabindex="-1"
							data-magnet
							class="pointer-events-auto block cursor-pointer transition-[translate] duration-500 {reacting[
								float.id
							]
								? 'vanchi-react'
								: ''}"
							onclick={() => react(float.id)}
							onanimationend={(e) => {
								if (e.target === e.currentTarget) reacting[float.id] = false;
							}}
						>
							<img
								src={float.src}
								alt=""
								class="w-20 {float.drift} opacity-80 mix-blend-multiply"
								draggable="false"
							/>
						</button>
					</div>
				{/each}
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

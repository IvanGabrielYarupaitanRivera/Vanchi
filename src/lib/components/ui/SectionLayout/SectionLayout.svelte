<script lang="ts">
	/**
	 * @component SectionLayout.svelte
	 * @description Esqueleto unificado de sección.
	 *
	 * Variants:
	 * - primary:   etiqueta + grid 5/7 (título y descripción a la izquierda, contenido a la derecha)
	 * - secondary: etiqueta + contenido de una columna
	 *
	 * `italic_word` se pinta como segundo tono (matcha) del título.
	 *
	 * ANTI-PATRONES:
	 * - NO pasar colores fijos.
	 * - NO modificar el padding de la sección manualmente.
	 */

	import type { Snippet } from 'svelte';
	import { toSentenceCase } from '$lib/utils/label';

	type SectionVariant = 'primary' | 'secondary';

	let {
		variant = 'primary' as SectionVariant,
		label,
		title,
		italic_word,
		description,
		children,
		children_left
	}: {
		variant?: SectionVariant;
		label: string;
		title?: string;
		italic_word?: string;
		description?: string;
		children: Snippet;
		children_left?: Snippet;
	} = $props();

	const eyebrow = $derived(toSentenceCase(label));
</script>

<section class="w-full px-5 py-24 lg:px-8 lg:py-32">
	<div class="mx-auto max-w-6xl">
		{#if variant === 'primary'}
			<div class="grid gap-10 lg:grid-cols-12 lg:gap-16">
				<div class="lg:col-span-5">
					<div class="lg:sticky lg:top-[calc(var(--header-offset)+2rem)]">
						<p class="vanchi-eyebrow">{eyebrow}</p>
						{#if title}
							<h2
								class="mt-4 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance text-base-content lg:text-5xl"
							>
								{title}
								{#if italic_word}
									<span class="text-accent">{italic_word}</span>
								{/if}
							</h2>
						{/if}
						{#if description}
							<p
								class="mt-5 max-w-md text-sm leading-relaxed text-pretty text-base-content/70 lg:text-base"
							>
								{description}
							</p>
						{/if}
						{#if children_left}
							{@render children_left()}
						{/if}
					</div>
				</div>
				<div class="lg:col-span-7">
					{@render children()}
				</div>
			</div>
		{:else}
			<p class="mb-8 vanchi-eyebrow lg:mb-10">{eyebrow}</p>
			{@render children()}
		{/if}
	</div>
</section>

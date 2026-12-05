<script lang="ts">
	/**
	 * @component Results.svelte
	 * @description 05 · Resultados: cifras grandes en una franja y el balance como cita.
	 */
	import type { CaseStudy } from '$lib/types/project';
	import Chapter from './Chapter.svelte';

	let { results }: { results: CaseStudy['results'] } = $props();

	/** Clases literales para que Tailwind las detecte. */
	const COLS = ['lg:grid-cols-1', 'lg:grid-cols-2', 'lg:grid-cols-3', 'lg:grid-cols-4'];
	const cols = $derived(COLS[Math.min(results.metrics.length, 4) - 1]);
</script>

<Chapter id="resultados" number="05" title="Resultados">
	{#if results.metrics.length > 0}
		<dl class={['grid grid-cols-2 gap-x-6 gap-y-8', cols]}>
			{#each results.metrics as metric (metric.label)}
				<div class="border-t border-base-content pt-4">
					<dt class="sr-only">{metric.label}</dt>
					<dd>
						<span
							class="block font-display text-4xl font-semibold tracking-[-0.03em] text-base-content tabular-nums lg:text-6xl"
						>
							{metric.value}
						</span>
						<span class="mt-2 block text-sm leading-snug text-base-content/65">{metric.label}</span>
					</dd>
				</div>
			{/each}
		</dl>
	{/if}

	{#if results.feedback}
		<blockquote
			class={[
				'border-l-2 border-accent pl-6 text-base leading-relaxed text-base-content/80 lg:text-lg',
				results.metrics.length > 0 && 'mt-12'
			]}
		>
			{results.feedback}
		</blockquote>
	{/if}
</Chapter>

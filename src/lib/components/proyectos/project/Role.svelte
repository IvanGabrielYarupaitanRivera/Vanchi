<script lang="ts">
	/**
	 * @component Role.svelte
	 * @description 02 · Qué hicimos: el rol en un párrafo y los entregables numerados.
	 */
	import type { CaseStudy } from '$lib/types/project';
	import Chapter from './Chapter.svelte';

	let { myRole }: { myRole: CaseStudy['myRole'] } = $props();
</script>

<Chapter id="rol" number="02" title="Qué hicimos">
	<p class="text-base leading-relaxed text-base-content/80 lg:text-lg">{myRole.description}</p>

	{#if myRole.deliverables.length > 0}
		<h3 class="mt-10 text-sm font-medium text-secondary">Entregables</h3>
		<ol class="mt-4 grid gap-x-8 sm:grid-cols-2">
			{#each myRole.deliverables as item, i (item)}
				<li
					class="flex gap-3 border-t border-base-300 py-3 text-sm text-base-content/80 lg:text-base"
				>
					<span class="w-5 shrink-0 text-secondary tabular-nums"
						>{String(i + 1).padStart(2, '0')}</span
					>
					{item}
				</li>
			{/each}
		</ol>
	{/if}
</Chapter>

<script lang="ts">
	/**
	 * @component Solution.svelte
	 * @description 04 · La solución: el concepto como párrafo principal. Las decisiones
	 * técnicas quedan plegadas para quien quiera el detalle.
	 */
	import { Plus } from '@lucide/svelte';
	import type { CaseStudy } from '$lib/types/project';
	import Chapter from './Chapter.svelte';

	let { solution }: { solution: CaseStudy['solution'] } = $props();
</script>

<Chapter id="solucion" number="04" title="La solución">
	<p class="text-lg leading-relaxed text-base-content lg:text-2xl lg:leading-relaxed">
		{solution.concept}
	</p>

	{#if solution.decisions.length > 0}
		<details class="group mt-10 border-t border-base-300">
			<summary
				class="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-medium text-secondary transition-colors hover:text-base-content [&::-webkit-details-marker]:hidden"
			>
				Decisiones técnicas
				<span class="flex items-center gap-3">
					<span class="tabular-nums">{solution.decisions.length}</span>
					<Plus
						class="h-4 w-4 transition-transform duration-200 group-open:rotate-45"
						strokeWidth={1.75}
						aria-hidden="true"
					/>
				</span>
			</summary>
			<ol class="pb-4">
				{#each solution.decisions as item, i (item)}
					<li
						class="flex gap-3 border-t border-base-300 py-3 text-sm leading-relaxed text-base-content/75"
					>
						<span class="w-5 shrink-0 text-secondary tabular-nums"
							>{String(i + 1).padStart(2, '0')}</span
						>
						{item}
					</li>
				{/each}
			</ol>
		</details>
	{/if}
</Chapter>

<script lang="ts">
	/**
	 * @component Context.svelte
	 * @description 01 · El reto: el problema como párrafo principal y las condiciones que debía
	 * cumplir la solución como lista limpia en dos columnas.
	 */
	import { Check } from '@lucide/svelte';
	import type { CaseStudy } from '$lib/types/project';
	import Chapter from './Chapter.svelte';

	let { context }: { context: CaseStudy['context'] } = $props();
</script>

<Chapter id="reto" number="01" title="El reto">
	<p class="text-lg leading-relaxed text-base-content lg:text-2xl lg:leading-relaxed">
		{context.problem}
	</p>

	{#if context.constraints.length > 0}
		<h3 class="mt-10 text-sm font-medium text-secondary">Lo que debía cumplir</h3>
		<ul class="mt-4 grid gap-x-8 sm:grid-cols-2">
			{#each context.constraints as item (item)}
				<li
					class="flex gap-3 border-t border-base-300 py-3 text-sm text-base-content/80 lg:text-base"
				>
					<Check class="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2} aria-hidden="true" />
					{item}
				</li>
			{/each}
		</ul>
	{/if}
</Chapter>

<script lang="ts">
	/**
	 * @component Research.svelte
	 * @description 03 · Lo que descubrimos: hallazgos como entradas (título + texto) y la
	 * conclusión como cita destacada. Los métodos quedan plegados: son detalle, no historia.
	 */
	import { Plus } from '@lucide/svelte';
	import type { CaseStudy } from '$lib/types/project';
	import Chapter from './Chapter.svelte';

	let { research }: { research: CaseStudy['research'] } = $props();
</script>

<Chapter id="hallazgos" number="03" title="Lo que descubrimos">
	<div class="grid gap-x-8 gap-y-8 sm:grid-cols-2">
		{#each research.findings as finding (finding.title)}
			<article>
				<h3 class="font-display text-lg font-semibold tracking-[-0.01em] text-base-content">
					{finding.title}
				</h3>
				<p class="mt-2 text-sm leading-relaxed text-base-content/70">{finding.desc}</p>
			</article>
		{/each}
	</div>

	{#if research.insight}
		<blockquote
			class="mt-12 border-l-2 border-accent pl-6 font-display text-xl leading-snug font-medium tracking-[-0.01em] text-balance text-base-content lg:text-2xl"
		>
			{research.insight}
		</blockquote>
	{/if}

	{#if research.methods.length > 0}
		<details class="group mt-10 border-t border-base-300">
			<summary
				class="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-medium text-secondary transition-colors hover:text-base-content [&::-webkit-details-marker]:hidden"
			>
				Cómo lo investigamos
				<Plus
					class="h-4 w-4 transition-transform duration-200 group-open:rotate-45"
					strokeWidth={1.75}
					aria-hidden="true"
				/>
			</summary>
			<ul class="flex flex-col gap-2 pb-4">
				{#each research.methods as method (method)}
					<li class="text-sm leading-relaxed text-base-content/70">— {method}</li>
				{/each}
			</ul>
		</details>
	{/if}
</Chapter>

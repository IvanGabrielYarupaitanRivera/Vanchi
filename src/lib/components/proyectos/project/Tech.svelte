<script lang="ts">
	/**
	 * @component Tech.svelte
	 * @description Tecnología: los logos en una fila de pastillas y el detalle en una línea
	 * secundaria. Va al final: es para quien quiere el cómo, no el qué.
	 */
	import type { CaseStudy } from '$lib/types/project';
	import Chapter from './Chapter.svelte';

	let { tech }: { tech: CaseStudy['tech'] } = $props();

	const items = $derived(tech.logos.map((Logo, i) => ({ Logo, name: tech.logosNombres[i] })));
</script>

<Chapter id="tecnologia" title="Tecnología">
	<ul class="flex flex-wrap gap-2">
		{#each items as { Logo, name } (name)}
			<li
				class="inline-flex h-10 items-center gap-2 rounded-full border border-base-300 bg-base-100 px-4 text-sm text-base-content/80"
			>
				<!-- Silueta monocroma: unifica colores y rescata logos blancos (p. ej. Lit) -->
				<span class="flex opacity-80 brightness-0"><Logo size={16} /></span>
				{name}
			</li>
		{/each}
	</ul>
	{#if tech.stackDetails}
		<p class="mt-6 max-w-2xl text-sm leading-relaxed text-base-content/60">{tech.stackDetails}</p>
	{/if}
</Chapter>

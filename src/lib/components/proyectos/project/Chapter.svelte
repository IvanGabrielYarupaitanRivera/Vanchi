<script lang="ts">
	/**
	 * @component Chapter.svelte
	 * @description Capítulo del caso dentro de la columna de contenido: título y contenido,
	 * separado del anterior por una línea. El número vive en el índice lateral (CaseNav).
	 */
	import type { Snippet } from 'svelte';

	interface Props {
		id: string;
		title: string;
		children: Snippet;
	}

	let { id, title, children }: Props = $props();
</script>

<section
	{id}
	class="scroll-mt-28 border-t border-base-300 py-12 first:border-t-0 first:pt-0 lg:py-16 lg:first:pt-0"
	aria-labelledby="{id}-title"
>
	<h2
		id="{id}-title"
		class="font-display text-2xl font-semibold tracking-[-0.02em] text-base-content lg:text-3xl"
	>
		{title}
	</h2>
	<div class="mt-6 lg:mt-8">
		{@render children()}
	</div>
</section>

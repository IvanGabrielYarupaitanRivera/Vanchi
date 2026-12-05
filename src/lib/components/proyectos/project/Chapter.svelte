<script lang="ts">
	/**
	 * @component Chapter.svelte
	 * @description Capítulo del caso: número y título en una columna fija (sticky en desktop) y
	 * el contenido a la derecha. Da el ritmo editorial común a todas las secciones.
	 */
	import type { Snippet } from 'svelte';

	interface Props {
		id: string;
		number: string;
		title: string;
		children: Snippet;
	}

	let { id, number, title, children }: Props = $props();
</script>

<section {id} class="w-full scroll-mt-28 px-5 py-12 lg:px-8 lg:py-16" aria-labelledby="{id}-title">
	<div
		class="mx-auto grid max-w-6xl gap-6 border-t border-base-300 pt-8 lg:grid-cols-12 lg:gap-8 lg:pt-10"
	>
		<header class="lg:col-span-4">
			<div class="lg:sticky lg:top-28">
				<p class="text-sm text-secondary tabular-nums">{number}</p>
				<h2
					id="{id}-title"
					class="mt-1 font-display text-2xl font-semibold tracking-[-0.02em] text-base-content lg:text-3xl"
				>
					{title}
				</h2>
			</div>
		</header>
		<div class="min-w-0 lg:col-span-8">
			{@render children()}
		</div>
	</div>
</section>

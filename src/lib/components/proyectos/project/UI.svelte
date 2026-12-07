<script lang="ts">
	/**
	 * @component UI.svelte
	 * @description Galería a todo el ancho: una frase de contexto y las pantallas en grilla
	 * (la primera ya está en la portada; aquí se muestran todas, la segunda en grande).
	 * Pie de foto corto debajo de cada imagen.
	 */
	import type { CaseStudy } from '$lib/types/project';

	let { ui }: { ui: CaseStudy['ui'] } = $props();

	/** La primera pantalla vive en la portada; la galería empieza en la siguiente. */
	const shots = $derived(ui.gallery.length > 1 ? ui.gallery.slice(1) : ui.gallery);
</script>

{#if shots.length > 0}
	<section
		id="interfaz"
		class="w-full scroll-mt-28 px-3 py-14 lg:px-4 lg:py-20"
		aria-labelledby="interfaz-title"
	>
		<div class="mx-auto max-w-6xl px-2 lg:px-4">
			<div class="grid gap-6 border-t border-base-300 pt-8 lg:grid-cols-12 lg:gap-8 lg:pt-10">
				<header class="lg:col-span-4">
					<p class="text-sm text-secondary">En pantalla</p>
					<h2
						id="interfaz-title"
						class="mt-1 font-display text-2xl font-semibold tracking-[-0.02em] text-base-content lg:text-3xl"
					>
						La interfaz
					</h2>
				</header>
				<p class="text-base leading-relaxed text-base-content/70 lg:col-span-8 lg:text-lg">
					{ui.description}
				</p>
			</div>
		</div>

		<ul class="mx-auto mt-10 grid max-w-7xl gap-3 lg:mt-14 lg:grid-cols-2">
			{#each shots as shot, i (shot.src)}
				<li class={[i === 0 && shots.length % 2 === 1 && 'lg:col-span-2']}>
					<figure>
						<div class="overflow-hidden rounded-2xl border border-base-300 bg-base-200">
							<img
								src={shot.src}
								alt={shot.alt}
								loading="lazy"
								decoding="async"
								class="block w-full"
							/>
						</div>
						<figcaption
							class="mt-3 line-clamp-2 max-w-2xl px-1 text-sm leading-relaxed text-base-content/60"
						>
							{shot.caption}
						</figcaption>
					</figure>
				</li>
			{/each}
		</ul>
	</section>
{/if}

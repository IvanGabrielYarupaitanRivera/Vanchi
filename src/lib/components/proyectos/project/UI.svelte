<script lang="ts">
	/**
	 * @component UI.svelte
	 * @description La interfaz: una frase de contexto y las pantallas en grilla (la primera ya
	 * está en la portada). Al hacer clic, cada pantalla se abre a pantalla completa en un
	 * <dialog> con flechas (botones y teclado); Escape o clic fuera cierra.
	 */
	import { ChevronLeft, ChevronRight, Maximize2, X } from '@lucide/svelte';
	import type { CaseStudy } from '$lib/types/project';
	import Chapter from './Chapter.svelte';

	let { ui }: { ui: CaseStudy['ui'] } = $props();

	/** La primera pantalla vive en la portada; la galería empieza en la siguiente. */
	const shots = $derived(ui.gallery.length > 1 ? ui.gallery.slice(1) : ui.gallery);

	let dialog: HTMLDialogElement | undefined = $state();
	let current = $state(0);
	const shot = $derived(shots[current]);

	function open(index: number) {
		current = index;
		dialog?.showModal();
	}

	function step(delta: number) {
		current = (current + delta + shots.length) % shots.length;
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key === 'ArrowRight') step(1);
		if (event.key === 'ArrowLeft') step(-1);
	}

	const navButton =
		'flex h-11 w-11 items-center justify-center rounded-full bg-base-100/10 text-base-100 transition-colors duration-200 hover:bg-base-100/20 focus-visible:outline-2 focus-visible:outline-base-100';
</script>

{#if shots.length > 0}
	<Chapter id="interfaz" title="La interfaz">
		<p class="text-base leading-relaxed text-base-content/70 lg:text-lg">{ui.description}</p>

		<ul class="mt-8 grid gap-x-3 gap-y-6 sm:grid-cols-2">
			{#each shots as item, i (item.src)}
				<li class={[i === 0 && shots.length % 2 === 1 && 'sm:col-span-2']}>
					<figure>
						<button
							type="button"
							onclick={() => open(i)}
							class="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-base-300 bg-base-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content"
							aria-label="Ampliar: {item.alt}"
						>
							<img
								src={item.src}
								alt={item.alt}
								loading="lazy"
								decoding="async"
								class="block w-full transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
							/>
							<span
								class="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-base-100 text-base-content opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
								aria-hidden="true"
							>
								<Maximize2 class="h-4 w-4" strokeWidth={1.75} />
							</span>
						</button>
						<figcaption class="mt-3 line-clamp-2 px-1 text-sm leading-relaxed text-base-content/60">
							{item.caption}
						</figcaption>
					</figure>
				</li>
			{/each}
		</ul>
	</Chapter>

	<!-- Visor a pantalla completa -->
	<dialog
		bind:this={dialog}
		onkeydown={onKeydown}
		onclick={(event) => event.target === dialog && dialog?.close()}
		aria-label="Pantallas del proyecto"
		class="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-base-100 backdrop:bg-base-content/95"
	>
		{#if shot}
			<div class="flex h-full flex-col px-4 py-4 lg:px-10 lg:py-6">
				<div class="flex items-center justify-between">
					<p class="text-sm text-base-100/60 tabular-nums">{current + 1} / {shots.length}</p>
					<button
						type="button"
						onclick={() => dialog?.close()}
						class={navButton}
						aria-label="Cerrar"
					>
						<X class="h-5 w-5" strokeWidth={1.75} />
					</button>
				</div>

				<div class="flex min-h-0 flex-1 items-center gap-3 py-4 lg:gap-6">
					<button
						type="button"
						onclick={() => step(-1)}
						class={[navButton, 'hidden shrink-0 sm:flex']}
						aria-label="Anterior"
					>
						<ChevronLeft class="h-5 w-5" strokeWidth={1.75} />
					</button>
					<img
						src={shot.src}
						alt={shot.alt}
						class="mx-auto max-h-full min-w-0 rounded-xl object-contain"
					/>
					<button
						type="button"
						onclick={() => step(1)}
						class={[navButton, 'hidden shrink-0 sm:flex']}
						aria-label="Siguiente"
					>
						<ChevronRight class="h-5 w-5" strokeWidth={1.75} />
					</button>
				</div>

				<div class="flex items-center justify-between gap-4">
					<button
						type="button"
						onclick={() => step(-1)}
						class={[navButton, 'shrink-0 sm:hidden']}
						aria-label="Anterior"
					>
						<ChevronLeft class="h-5 w-5" strokeWidth={1.75} />
					</button>
					<p class="mx-auto max-w-3xl text-center text-sm leading-relaxed text-base-100/75">
						{shot.caption}
					</p>
					<button
						type="button"
						onclick={() => step(1)}
						class={[navButton, 'shrink-0 sm:hidden']}
						aria-label="Siguiente"
					>
						<ChevronRight class="h-5 w-5" strokeWidth={1.75} />
					</button>
				</div>
			</div>
		{/if}
	</dialog>
{/if}

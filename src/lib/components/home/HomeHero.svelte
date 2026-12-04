<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import heroImage from '$lib/assets/images/home/hero/hero-domino-sticker.avif';
	import heroSky from '$lib/assets/images/home/hero/hero-sky-b.avif';
</script>

<section class="relative mt-[calc(var(--header-offset)*-1)] overflow-hidden bg-base-100">
	<div
		class="pointer-events-none absolute inset-x-0 top-0 h-72 vanchi-sky-fade opacity-55 mix-blend-multiply"
		aria-hidden="true"
	>
		<img src={heroSky} alt="" class="h-full w-full object-cover object-top" />
	</div>

	<div
		class="relative mx-auto max-w-6xl px-5 pt-[calc(var(--header-offset)+2.5rem)] pb-16 lg:px-8 lg:pt-[calc(var(--header-offset)+4rem)] lg:pb-28"
	>
		<div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
			<!-- Texto esencial -->
			<div class="lg:col-span-6">
				<h1
					class="max-w-xl font-display text-5xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-base-content lg:text-7xl"
				>
					Tu empresa debería
					<span class="relative inline-block">
						funcionar sola
						<span
							class="absolute inset-x-0 -bottom-1 h-1.5 rounded-full bg-accent/30"
							aria-hidden="true"
						></span>
					</span>
				</h1>

				<p class="mt-6 max-w-md text-sm leading-relaxed text-base-content/70 lg:text-lg">
					Menos tareas manuales. Más tiempo para crecer.
				</p>

				<div class="mt-8 flex flex-col gap-3 lg:flex-row">
					<a
						href={resolve('/(main)/contacto')}
						class="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-base-content bg-base-content px-6 text-sm font-medium text-base-100 transition-colors duration-200 hover:bg-base-content/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content lg:text-base"
					>
						Hablemos
						<ArrowUpRight class="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
					</a>
					<a
						href={resolve('/(main)/proyectos')}
						class="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-base-300 bg-transparent px-6 text-sm font-medium text-base-content transition-colors duration-200 hover:border-base-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content lg:text-base"
					>
						Ver casos
					</a>
				</div>
			</div>

			<!-- Artefacto -->
			<div class="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none">
				<div class="relative overflow-hidden rounded-[2rem] border border-base-300 bg-base-100">
					<enhanced:img
						src={heroImage}
						alt="Mano en halftone grueso iniciando una cadena de dominó"
						class="aspect-[3/4] w-full object-cover"
					/>
				</div>
			</div>
		</div>
	</div>
</section>

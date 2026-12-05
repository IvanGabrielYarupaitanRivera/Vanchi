<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import heroBg from '$lib/assets/images/home/hero/hero-bg2.avif';
</script>

<section class="relative mt-[calc(var(--header-offset)*-1)] overflow-hidden bg-base-100">
	<!-- La imagen protagonista: paisaje halftone a sangre, texto encima -->
	<div
		class="pointer-events-none absolute inset-0 vanchi-hero-full opacity-60 mix-blend-multiply"
		aria-hidden="true"
	>
		<img src={heroBg} alt="" class="h-full w-full object-cover" fetchpriority="high" />
	</div>

	<div
		class="relative mx-auto flex min-h-[92svh] max-w-6xl flex-col items-center justify-center px-5 pt-[calc(var(--header-offset)+7.5rem)] pb-24 text-center lg:px-8 lg:pt-[calc(var(--header-offset)+3rem)]"
	>
		<h1
			class="mx-auto max-w-5xl font-display text-5xl leading-[1.02] font-semibold tracking-[-0.035em] text-balance text-base-content lg:text-8xl"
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

		<p class="mx-auto mt-6 max-w-md text-sm leading-relaxed text-base-content/70 lg:text-lg">
			Menos tareas manuales. Más tiempo para crecer.
		</p>

		<div class="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto lg:flex-row">
			<a
				href={resolve('/(main)/contacto')}
				class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-base-content bg-base-content px-6 text-sm font-medium text-base-100 transition-colors duration-200 hover:bg-base-content/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content sm:w-auto lg:text-base"
			>
				Hablemos
				<ArrowUpRight class="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
			</a>
			<a
				href={resolve('/(main)/proyectos')}
				class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-base-300 bg-base-100/60 px-6 text-sm font-medium text-base-content transition-colors duration-200 hover:border-base-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content sm:w-auto lg:text-base"
			>
				Ver casos
			</a>
		</div>
	</div>
</section>

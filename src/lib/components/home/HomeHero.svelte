<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowRight, ArrowUpRight } from '@lucide/svelte';
	import domino from '$lib/assets/images/home/hero/shape-domino.avif';
	import hand from '$lib/assets/images/home/hero/shape-hand.avif';

	let heroEl: HTMLElement | undefined = $state();

	function parallax(event: MouseEvent) {
		if (
			!heroEl ||
			!(event.target instanceof Node && heroEl.contains(event.target)) ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		)
			return;
		const rect = heroEl.getBoundingClientRect();
		const dx = (event.clientX - rect.left) / rect.width - 0.5;
		const dy = (event.clientY - rect.top) / rect.height - 0.5;
		for (const layer of heroEl.querySelectorAll<HTMLElement>('[data-depth]')) {
			const depth = Number(layer.dataset.depth ?? 1);
			layer.style.translate = `${(-dx * 14 * depth).toFixed(1)}px ${(-dy * 14 * depth).toFixed(1)}px`;
		}
	}

	function reset() {
		if (!heroEl) return;
		for (const layer of heroEl.querySelectorAll<HTMLElement>('[data-depth]')) {
			layer.style.translate = '0px 0px';
		}
	}
</script>

<svelte:window onmousemove={parallax} onmouseleave={reset} />

<section bind:this={heroEl} class="relative overflow-hidden bg-base-100">
	<!-- Textura en márgenes: nunca detrás del texto -->
	<div class="pointer-events-none absolute inset-0" aria-hidden="true">
		<div data-depth="1.4" class="absolute top-24 left-2 lg:top-32 lg:left-12">
			<img
				src={domino}
				alt=""
				class="w-20 vanchi-float-a opacity-90 mix-blend-multiply lg:w-52"
				loading="lazy"
			/>
		</div>
		<div data-depth="1" class="absolute top-28 right-2 lg:top-48 lg:right-14">
			<img
				src={hand}
				alt=""
				class="w-14 vanchi-float-b opacity-90 mix-blend-multiply lg:w-44"
				loading="lazy"
			/>
		</div>
		<div
			data-depth="0.6"
			class="absolute bottom-16 -left-6 hidden sm:block lg:bottom-24 lg:left-40"
		>
			<img
				src={hand}
				alt=""
				class="w-24 rotate-12 vanchi-float-b opacity-70 mix-blend-multiply lg:w-32"
				loading="lazy"
			/>
		</div>
		<div data-depth="0.6" class="absolute -right-4 bottom-24 hidden sm:block lg:right-44">
			<img
				src={domino}
				alt=""
				class="w-28 -rotate-12 vanchi-float-a opacity-70 mix-blend-multiply lg:w-36"
				loading="lazy"
			/>
		</div>
	</div>

	<div class="relative mx-auto max-w-6xl px-5 pt-10 pb-16 text-center lg:px-8 lg:pt-16 lg:pb-24">
		<h1
			class="mx-auto max-w-4xl font-display text-5xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance lg:text-7xl"
		>
			<span class="text-base-content">Tu empresa debería</span>
			<br />
			<span class="text-accent">funcionar sola.</span>
		</h1>

		<p class="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-base-content/70 lg:text-lg">
			Agentes de IA que responden, agendan y procesan por ti. Menos tareas manuales, más tiempo para
			crecer.
		</p>

		<div class="mt-8 flex flex-col items-center justify-center gap-3 lg:flex-row">
			<a
				href={resolve('/(main)/contacto')}
				class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-base-content bg-base-content px-6 text-sm font-medium text-base-100 transition-colors duration-200 hover:bg-base-content/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content sm:w-auto lg:text-base"
			>
				Hablemos
				<ArrowRight class="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
			</a>
			<a
				href={resolve('/(main)/proyectos')}
				class="inline-flex items-center gap-1 px-2 py-3 text-sm font-medium text-base-content transition-colors duration-200 hover:text-accent lg:text-base"
			>
				Ver casos
				<ArrowUpRight class="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
			</a>
		</div>
	</div>
</section>

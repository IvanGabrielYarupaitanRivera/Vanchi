<script lang="ts">
	/**
	 * @component FinalCta.svelte
	 * @description Cierre: la pregunta, los botones y la mano que empuja la primera ficha de
	 * dominó (grabado punteado, mismo estilo que el resto del sitio; cierra con la misma ficha
	 * que flota en el hero). Al entrar en pantalla la fila se desliza y se inclina, como si
	 * empezara a caer. Se reutiliza en otras páginas vía PageEnd con otros textos.
	 */
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';
	import domino from '$lib/assets/images/site/cierre-domino.avif';
	import { WHATSAPP_URL } from '$lib/constants/contact';

	interface Props {
		title?: string;
		accent?: string;
		text?: string;
	}

	let {
		title = '¿Qué tarea le darías a tu',
		accent = 'primer empleado digital?',
		text = 'Te respondemos con preguntas sobre tu operación, no con un discurso de ventas.'
	}: Props = $props();

	let shown = $state(false);
	let artEl: HTMLDivElement | undefined = $state();

	$effect(() => {
		if (!artEl) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					shown = true;
					observer.disconnect();
				}
			},
			{ threshold: 0.4 }
		);
		observer.observe(artEl);
		return () => observer.disconnect();
	});
</script>

<section class="w-full px-3 pb-3 lg:px-6 lg:pb-6">
	<div
		class="group mx-auto grid max-w-7xl overflow-hidden rounded-2xl border border-base-300 bg-neutral lg:grid-cols-12"
	>
		<div class="relative z-10 px-6 pt-14 pb-6 lg:col-span-6 lg:px-16 lg:py-24">
			<h2
				class="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-base-content lg:text-6xl"
			>
				{title} <span class="text-accent">{accent}</span>
			</h2>
			<p class="mt-6 max-w-md text-sm leading-relaxed text-base-content/70 lg:text-lg">{text}</p>
			<div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-10">
				<a
					href={WHATSAPP_URL}
					target="_blank"
					rel="external noopener noreferrer"
					class="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-base-content bg-base-content px-7 text-sm font-medium whitespace-nowrap text-base-100 transition-all duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content motion-reduce:transition-none lg:h-14 lg:text-base"
				>
					Escríbenos por WhatsApp
					<ArrowRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
				</a>
				<a
					href={resolve('/(main)/contacto')}
					class="inline-flex h-12 items-center justify-center rounded-full border border-base-400 px-7 text-sm font-medium whitespace-nowrap text-base-content transition-colors duration-200 hover:border-base-content lg:h-14 lg:text-base"
				>
					Otras formas de contacto
				</a>
			</div>
		</div>

		<!-- Dominó: al lado (abajo en móvil), sangra por el borde derecho de la tarjeta -->
		<div bind:this={artEl} class="relative h-64 lg:col-span-6 lg:h-auto" aria-hidden="true">
			<img
				src={domino}
				alt=""
				width="1100"
				height="628"
				loading="lazy"
				class="absolute top-1/2 left-1/2 w-[125%] max-w-none origin-[20%_80%] -translate-y-1/2 mix-blend-multiply transition-all duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none lg:left-0 lg:w-[118%] {shown
					? '-translate-x-[38%] rotate-0 opacity-100 group-hover:-rotate-1 lg:translate-x-0'
					: '-translate-x-[30%] rotate-3 opacity-0 lg:translate-x-10'}"
			/>
		</div>
	</div>
</section>

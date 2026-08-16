<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import CommandAction from '$lib/components/ui/CommandAction/CommandAction.svelte';
	import { PROJECTS } from '$lib/constants/projects';
	import bgCtaBanner from '$lib/assets/images/home/ctaBanner/bg-ctabanner.jpeg';
	import detectiveCtaImg from '$lib/assets/images/home/ctaBanner/detective-cta.jpeg';

	/**
	 * @component CtaBanner
	 * @description Banner CTA full-width con artefacto visual (detective pixel art).
	 * Texto en HTML real (SEO/accesible) en las 4 primeras columnas;
	 * la ilustración ocupa las 2 últimas columnas, grande y sin marco,
	 * fundida con el fondo del banner.
	 *
	 * Reglas (The Invisible Ledger):
	 * - Superficie base-500 (matiz oscuro propio del banner).
	 * - Sin gradientes de color, sin sombras, sin glass. Separacion = bordes 1px.
	 * - accent (phosphor green) solo en el dot de estado.
	 */
</script>

<section class="relative w-full overflow-hidden bg-black">
	<!-- Fondo: ladrillos dither pixel, fundido suave solo en los extremos de los 4 bordes -->
	<div
		class="pointer-events-none absolute inset-0 mask-y-from-80% mask-y-to-95% mask-x-from-80% mask-x-to-95% opacity-40"
		aria-hidden="true"
	>
		<img src={bgCtaBanner} alt="" class="h-full w-full object-cover" />
	</div>

	<div class="relative mx-auto grid w-full max-w-6xl lg:grid-cols-6">
		<!-- Texto: cols 1-2 -->
		<div
			class="flex flex-col items-start justify-center gap-5 px-4 py-16 lg:col-span-2 lg:px-8 lg:py-24"
		>
			<div class="flex items-center gap-2.5">
				<span class="vanchi-agent-dot animate-pulse"></span>
				<span class="vanchi-eyebrow">ARCHIVO COMPLETO // {PROJECTS.length} PROYECTOS</span>
			</div>
			<h2 class="vanchi-display text-3xl lg:text-5xl">Todo mi registro</h2>

			<div class=" ">
				<CommandAction
					level="outline-primary"
					label="Ver todos los proyectos"
					href={resolve('/(main)/proyectos')}
					icon={ArrowUpRight}
				/>
			</div>
		</div>

		<!-- Detective: cols 3-6, proporcion 4:3 respetada (object-contain, sin deformar) -->
		<div class="relative flex items-center justify-center lg:col-span-4">
			<img
				src={detectiveCtaImg}
				alt="Ilustración de un detective de espaldas abriendo su abrigo como archivo clasificado"
				class="aspect-4/3 h-full w-full object-contain"
			/>
		</div>
	</div>
</section>

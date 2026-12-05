<script lang="ts">
	/**
	 * @component AboutMe.svelte
	 * @description "Quién está detrás": retrato en grabado punteado (mismo estilo que el resto
	 * del sitio), la cita y las credenciales en pastillas.
	 */
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';
	import portrait from '$lib/assets/images/site/ivan-grabado.avif';

	const credentials = [
		'Ingeniero de Sistemas · UPLA',
		'Maestría en IA · U. Continental',
		'Huancayo, Perú'
	];
</script>

<section class="w-full px-5 py-24 lg:px-8 lg:py-32">
	<div class="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
		<!-- Retrato -->
		<figure class="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
			<img
				src={portrait}
				alt="Retrato en grabado de Ivan Yarupaitan Rivera, fundador de Vanchi"
				width="720"
				height="837"
				loading="lazy"
				class="w-full mix-blend-multiply"
			/>
		</figure>

		<div class="lg:col-span-7">
			<p class="vanchi-eyebrow">Quién está detrás</p>
			<blockquote
				class="mt-6 font-display text-2xl leading-snug font-semibold tracking-[-0.02em] text-balance text-base-content lg:text-4xl"
			>
				“Un buen empleado digital no reemplaza a tu equipo. Le quita lo repetitivo para que se
				concentre en lo que <span class="text-accent">solo una persona</span> puede hacer.”
			</blockquote>

			<div class="mt-8 border-t border-base-300 pt-6">
				<p class="text-base font-semibold text-base-content lg:text-lg">Ivan Yarupaitan Rivera</p>
				<p class="mt-0.5 text-sm text-secondary">Fundador de Vanchi</p>
				<ul class="mt-4 flex flex-wrap gap-2">
					{#each credentials as item (item)}
						<li
							class="rounded-full border border-base-300 px-3 py-1.5 text-xs font-medium text-base-content/80 lg:text-sm"
						>
							{item}
						</li>
					{/each}
				</ul>
			</div>

			<a
				href={resolve('/(main)/ivan-yarupaitan-rivera')}
				class="mt-8 inline-flex items-center gap-2 text-sm font-medium text-base-content underline-offset-4 hover:underline lg:text-base"
			>
				Conoce su trayectoria
				<ArrowRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
			</a>
		</div>
	</div>
</section>

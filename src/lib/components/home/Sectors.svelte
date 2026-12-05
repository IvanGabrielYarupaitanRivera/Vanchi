<script lang="ts">
	/**
	 * @component Sectors.svelte
	 * @description Sectores en cuatro tarjetas visuales: ilustración punteada (mismo estilo que
	 * los íconos del hero), una línea de ejemplo y los clientes reales de ese sector.
	 * Al pasar el mouse la tarjeta se aclara y la ilustración se levanta y gira.
	 */
	import { resolve } from '$app/paths';
	import { ArrowRight, ArrowUpRight } from '@lucide/svelte';
	import town from '$lib/assets/images/site/sectores-pueblo.avif';
	import imgEducacion from '$lib/assets/images/site/sector-educacion.avif';
	import imgSalud from '$lib/assets/images/site/sector-salud.avif';
	import imgLegal from '$lib/assets/images/site/sector-legal.avif';
	import imgPublico from '$lib/assets/images/site/sector-publico.avif';

	const sectors = [
		{
			route: '/(main)/sectores/educacion',
			name: 'Educación',
			example: 'Tutores que resuelven dudas a cualquier hora.',
			clients: ['ENCAP', 'Colegio Educere'],
			image: imgEducacion,
			tilt: 'group-hover:-rotate-6'
		},
		{
			route: '/(main)/sectores/salud',
			name: 'Salud',
			example: 'Recepción que agenda citas y recuerda controles.',
			clients: ['Farmape'],
			image: imgSalud,
			tilt: 'group-hover:rotate-6'
		},
		{
			route: '/(main)/sectores/legal',
			name: 'Legal',
			example: 'Expedientes en orden y consultas resueltas.',
			clients: ['Peralta & Asociados'],
			image: imgLegal,
			tilt: 'group-hover:-rotate-6'
		},
		{
			route: '/(main)/sectores',
			name: 'Sector público',
			example: 'Seguimiento de informes y pendientes entre áreas.',
			clients: ['GORE Junín'],
			image: imgPublico,
			tilt: 'group-hover:rotate-6'
		}
	] as const;
</script>

<section class="relative w-full overflow-hidden bg-base-200">
	<div class="relative z-10 mx-auto max-w-6xl px-5 pt-24 pb-12 lg:px-8 lg:pt-32">
		<header class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
			<div class="max-w-2xl">
				<p class="vanchi-eyebrow">Sectores</p>
				<h2
					class="mt-4 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance lg:text-5xl"
				>
					Hecho para cómo trabaja <span class="text-accent">tu sector</span>
				</h2>
			</div>
			<a
				href={resolve('/(main)/sectores')}
				class="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-base-content underline-offset-4 hover:underline lg:text-base"
			>
				Ver todos los sectores
				<ArrowRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
			</a>
		</header>

		<ul class="mt-12 grid grid-cols-2 gap-2 lg:mt-16 lg:grid-cols-4 lg:gap-3">
			{#each sectors as sector (sector.name)}
				<li>
					<a
						href={resolve(sector.route)}
						class="group relative flex h-full flex-col rounded-2xl border border-base-300 bg-base-200 p-4 transition-colors duration-300 hover:border-base-content/20 hover:bg-base-100 lg:p-6"
					>
						<ArrowUpRight
							class="absolute top-4 right-4 h-4 w-4 text-secondary transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-base-content lg:top-6 lg:right-6 lg:h-5 lg:w-5"
							strokeWidth={1.5}
							aria-hidden="true"
						/>

						<!-- Ilustración: se levanta y gira al pasar el mouse -->
						<div class="flex h-24 items-center justify-center lg:h-40">
							<img
								src={sector.image}
								alt=""
								loading="lazy"
								class="h-full w-auto max-w-[85%] object-contain mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-2 group-hover:scale-105 motion-reduce:transition-none {sector.tilt}"
							/>
						</div>

						<h3
							class="mt-5 font-display text-lg leading-tight font-semibold tracking-[-0.01em] text-base-content lg:mt-8 lg:text-2xl"
						>
							{sector.name}
						</h3>
						<p class="mt-1.5 hidden text-sm leading-relaxed text-base-content/70 lg:block">
							{sector.example}
						</p>

						<!-- Clientes reales del sector -->
						<p class="mt-auto flex flex-wrap gap-1.5 pt-4 lg:pt-6">
							{#each sector.clients as client (client)}
								<span
									class="rounded-full border border-base-300 px-2.5 py-1 text-[11px] font-medium text-secondary transition-colors duration-300 group-hover:border-base-content/15 group-hover:text-base-content lg:text-xs"
									>{client}</span
								>
							{/each}
						</p>
					</a>
				</li>
			{/each}
		</ul>
	</div>

	<!-- Pueblo andino: colegio, posta, juzgado y municipio, los cuatro sectores. Banda aparte, nunca detrás del texto. -->
	<div class="pointer-events-none relative -mt-10 overflow-hidden lg:-mt-36" aria-hidden="true">
		<img
			src={town}
			alt=""
			loading="lazy"
			class="relative left-1/2 h-auto w-[190%] max-w-none -translate-x-1/2 mask-t-from-55% mask-b-from-85% opacity-80 mix-blend-multiply lg:w-full"
		/>
	</div>
</section>

<script lang="ts">
	/**
	 * @component CaseHero.svelte
	 * @description Portada del caso: volver a casos, cliente con su logo, título, bajada,
	 * enlaces, ficha (rol y fecha) y una portada con la primera pantalla del proyecto
	 * enmarcada sobre su fondo de color.
	 */
	import { resolve } from '$app/paths';
	import { ArrowLeft } from '@lucide/svelte';
	import type { CaseStudy } from '$lib/types/project';
	import Assets from './Assets.svelte';

	let { project }: { project: CaseStudy } = $props();

	const cover = $derived(project.ui.gallery[0]);
	const facts = $derived([
		{ label: 'Rol', value: project.meta.role },
		{ label: 'Fecha', value: project.meta.date }
	]);
</script>

<section class="w-full px-5 pt-8 lg:px-8 lg:pt-12">
	<div class="mx-auto max-w-6xl">
		<a
			href={resolve('/(main)/proyectos')}
			class="group inline-flex items-center gap-2 text-sm font-medium text-secondary transition-colors duration-200 hover:text-base-content"
		>
			<ArrowLeft
				class="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
				strokeWidth={1.75}
				aria-hidden="true"
			/>
			Casos
		</a>

		<div class="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
			<div class="lg:col-span-8">
				<p class="flex items-center gap-3 text-sm text-secondary">
					<!-- Logo monocromo: se pinta con el color del texto (máscara), así se ve en cualquier fondo -->
					<span
						class="h-7 w-7 shrink-0 bg-base-content"
						style:mask={`url("${project.context.logo}") center / contain no-repeat`}
						style:-webkit-mask={`url("${project.context.logo}") center / contain no-repeat`}
						aria-hidden="true"
					></span>
					{project.context.client}
				</p>
				<h1
					class="mt-5 font-display text-[clamp(2rem,11vw,3rem)] leading-none font-semibold tracking-[-0.035em] text-base-content lg:text-8xl"
				>
					{project.meta.title}
				</h1>
				<p
					class="mt-5 max-w-2xl font-display text-xl leading-snug tracking-[-0.01em] text-balance text-base-content/60 lg:text-3xl"
				>
					{project.meta.tagline}
				</p>
			</div>
			<div class="lg:col-span-4 lg:flex lg:justify-end">
				<Assets assets={project.assets} />
			</div>
		</div>

		<!-- Ficha -->
		<dl
			class="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-base-300 pt-6 lg:mt-14 lg:grid-cols-4"
		>
			{#each facts as fact (fact.label)}
				<div class={[fact.label === 'Rol' && 'lg:col-span-2']}>
					<dt class="text-xs text-secondary lg:text-sm">{fact.label}</dt>
					<dd class="mt-1 text-sm font-medium text-base-content lg:text-base">{fact.value}</dd>
				</div>
			{/each}
		</dl>
	</div>

	<!-- Portada: primera pantalla sobre el fondo del proyecto (sin marco propio: las capturas
	     suelen traer su propia barra de navegador) -->
	<figure class="relative mx-auto mt-10 max-w-7xl overflow-hidden rounded-4xl bg-base-200 lg:mt-14">
		<img
			src={project.meta.bgHero.src}
			alt=""
			class="absolute inset-0 h-full w-full object-cover"
			fetchpriority="high"
		/>
		{#if cover}
			<div class="relative px-4 pt-8 lg:px-16 lg:pt-16">
				<img
					src={cover.src}
					alt={cover.alt}
					class="block max-h-160 w-full rounded-t-xl object-cover object-top lg:rounded-t-2xl"
					fetchpriority="high"
				/>
			</div>
		{:else}
			<div class="aspect-21/9"></div>
		{/if}
	</figure>
</section>

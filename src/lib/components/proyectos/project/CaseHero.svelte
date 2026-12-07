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
					<span
						class="flex h-8 w-8 items-center justify-center rounded-lg border border-base-300 bg-base-100 p-1.5"
					>
						<img src={project.context.logo} alt="" class="h-full w-full object-contain" />
					</span>
					{project.context.client}
				</p>
				<h1
					class="mt-5 font-display text-5xl leading-none font-semibold tracking-[-0.035em] text-base-content lg:text-8xl"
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

	<!-- Portada: primera pantalla enmarcada sobre el fondo del proyecto -->
	<figure class="relative mx-auto mt-10 max-w-7xl overflow-hidden rounded-4xl bg-base-200 lg:mt-14">
		<img
			src={project.meta.bgHero.src}
			alt=""
			class="absolute inset-0 h-full w-full object-cover"
			fetchpriority="high"
		/>
		{#if cover}
			<div class="relative px-5 pt-10 lg:px-24 lg:pt-20">
				<div
					class="overflow-hidden rounded-t-xl bg-base-100 ring-1 ring-base-content/10 lg:rounded-t-2xl"
				>
					<div class="flex h-7 items-center gap-1.5 border-b border-base-300 px-3 lg:h-9 lg:px-4">
						<span class="h-2 w-2 rounded-full bg-base-300"></span>
						<span class="h-2 w-2 rounded-full bg-base-300"></span>
						<span class="h-2 w-2 rounded-full bg-base-300"></span>
					</div>
					<img
						src={cover.src}
						alt={cover.alt}
						class="block max-h-136 w-full object-cover object-top"
						fetchpriority="high"
					/>
				</div>
			</div>
		{:else}
			<div class="aspect-21/9"></div>
		{/if}
	</figure>
</section>

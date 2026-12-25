<script lang="ts">
	/**
	 * @component Body.svelte
	 * @description /proyectos: título a la izquierda, filtros por categoría y una grilla tipo
	 * bento con la imagen primero. El primer caso es destacado (2×2 en desktop); el resto son
	 * tarjetas con imagen, categoría, nombre y una línea. Sin etiquetas técnicas: la página
	 * promete "sin tecnicismos"; el stack vive en cada caso.
	 */
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import { SvelteMap } from 'svelte/reactivity';
	import { flip } from 'svelte/animate';
	import { fade } from 'svelte/transition';

	export interface ProjectItem {
		id: number;
		title: string;
		category: string;
		description: string;
		image: string;
		slug: string;
		date: string;
	}

	let { projects }: { projects: readonly ProjectItem[] } = $props();

	let selectedCategory = $state<string | undefined>(undefined);

	const categories = $derived([...new Set(projects.map((p) => p.category))]);

	const filtered = $derived(
		selectedCategory ? projects.filter((p) => p.category === selectedCategory) : projects
	);

	/** El destacado solo tiene sentido si hay con qué llenar la columna de al lado. */
	const hasFeatured = $derived(filtered.length >= 3);

	const counts = $derived.by(() => {
		const map = new SvelteMap<string, number>();
		for (const p of projects) map.set(p.category, (map.get(p.category) ?? 0) + 1);
		return map;
	});

	const pill =
		'inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content';
</script>

<section class="w-full px-5 pt-10 pb-20 lg:px-8 lg:pt-16 lg:pb-28">
	<div class="mx-auto max-w-6xl">
		<header class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
			<div class="max-w-3xl">
				<p class="vanchi-eyebrow">Casos</p>
				<h1
					class="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-base-content lg:text-7xl"
				>
					Proyectos reales, <span class="text-accent">sin tecnicismos</span>
				</h1>
			</div>
			<p class="max-w-xs text-base text-base-content/70 lg:pb-2 lg:text-right">
				Qué problema había y qué cambió, caso por caso.
			</p>
		</header>

		<!-- Filtros: en móvil se desplazan en horizontal -->
		<div
			class="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:mt-14 lg:flex-wrap lg:px-0"
			role="group"
			aria-label="Filtrar por categoría"
		>
			<button
				type="button"
				aria-pressed={!selectedCategory}
				onclick={() => (selectedCategory = undefined)}
				class="{pill} {!selectedCategory
					? 'border-base-content bg-base-content text-base-100'
					: 'border-base-300 text-base-content hover:border-base-content'}"
			>
				Todos <span class="opacity-60">{projects.length}</span>
			</button>
			{#each categories as cat (cat)}
				{@const active = cat === selectedCategory}
				<button
					type="button"
					aria-pressed={active}
					onclick={() => (selectedCategory = cat)}
					class="{pill} {active
						? 'border-base-content bg-base-content text-base-100'
						: 'border-base-300 text-base-content hover:border-base-content'}"
				>
					{cat} <span class="opacity-60">{counts.get(cat) ?? 0}</span>
				</button>
			{/each}
		</div>

		<ul class="mt-6 grid gap-x-3 gap-y-10 lg:mt-8 lg:grid-cols-3 lg:gap-y-12">
			{#each filtered as project, i (project.id)}
				{@const featured = hasFeatured && i === 0}
				<li
					class="min-w-0 {featured ? 'lg:col-span-2 lg:row-span-2' : ''}"
					animate:flip={{ duration: 350 }}
					in:fade={{ duration: 250 }}
				>
					<a
						href={resolve('/(main)/proyectos/[projectId]', { projectId: project.slug })}
						class="group flex h-full flex-col focus-visible:outline-none"
					>
						<!-- Imagen vertical con el logo al 37 % de la altura: el encuadre lo deja al centro -->
						<div
							class="relative overflow-hidden rounded-2xl border border-base-300 bg-base-200 transition-colors duration-300 group-hover:border-base-content/30 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-base-content {featured
								? 'aspect-4/3 lg:aspect-auto lg:flex-1'
								: 'aspect-4/3'}"
						>
							<img
								srcset={project.image}
								sizes="(min-width: 1024px) {featured ? '48rem' : '24rem'}, calc(100vw - 2.5rem)"
								width="1013"
								height="1350"
								alt="Vista del proyecto {project.title}"
								loading={i === 0 ? 'eager' : 'lazy'}
								fetchpriority={i === 0 ? 'high' : undefined}
								class="absolute inset-0 h-full w-full object-cover object-[50%_21%] transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none {featured
									? 'lg:object-[50%_7%]'
									: ''}"
							/>
							<span
								class="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-base-100 text-base-content opacity-0 transition-all duration-300 group-hover:opacity-100 lg:top-4 lg:right-4"
								aria-hidden="true"
							>
								<ArrowUpRight class="h-4 w-4" strokeWidth={1.75} />
							</span>
						</div>

						<!-- Texto -->
						<div class="mt-4 flex items-center gap-2 text-xs text-secondary lg:text-sm">
							<span class="font-medium text-base-content/80">{project.category}</span>
							<span aria-hidden="true">·</span>
							<span>{project.date}</span>
						</div>
						<h2
							class="mt-1.5 font-display leading-tight font-semibold tracking-[-0.02em] text-base-content {featured
								? 'text-2xl lg:text-4xl'
								: 'text-xl lg:text-2xl'}"
						>
							{project.title}
						</h2>
						<p
							class="mt-2 text-sm leading-relaxed text-base-content/65 {featured
								? 'line-clamp-2 max-w-[60ch] lg:text-base'
								: 'line-clamp-2'}"
						>
							{project.description}
						</p>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

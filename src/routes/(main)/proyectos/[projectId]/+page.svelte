<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import CaseHero from '$lib/components/proyectos/project/CaseHero.svelte';
	import Context from '$lib/components/proyectos/project/Context.svelte';
	import Role from '$lib/components/proyectos/project/Role.svelte';
	import Research from '$lib/components/proyectos/project/Research.svelte';
	import Solution from '$lib/components/proyectos/project/Solution.svelte';
	import UI from '$lib/components/proyectos/project/UI.svelte';
	import Tech from '$lib/components/proyectos/project/Tech.svelte';
	import Results from '$lib/components/proyectos/project/Results.svelte';
	import Summary from '$lib/components/proyectos/project/Summary.svelte';
	import CaseNav from '$lib/components/proyectos/project/CaseNav.svelte';
	import type { CaseChapter } from '$lib/components/proyectos/project/CaseNav.svelte';
	import NextCase from '$lib/components/proyectos/project/NextCase.svelte';
	import PageEnd from '$lib/components/PageEnd.svelte';

	let { data } = $props();
	let { project } = $derived(data);
	const projectUrl = $derived(`https://www.vanchi.pro/proyectos/${project.id}`);

	/** Capítulos para el índice lateral; la interfaz solo si hay pantallas. */
	const chapters: CaseChapter[] = $derived(
		[
			{ id: 'reto', title: 'El reto' },
			{ id: 'rol', title: 'Qué hicimos' },
			{ id: 'hallazgos', title: 'Lo que descubrimos' },
			{ id: 'solucion', title: 'La solución' },
			project.ui.gallery.length > 0 && { id: 'interfaz', title: 'La interfaz' },
			{ id: 'resultados', title: 'Resultados' },
			{ id: 'tecnologia', title: 'Tecnología' }
		].filter((chapter): chapter is CaseChapter => Boolean(chapter))
	);
</script>

<SEO
	title={`${project.meta.seoTitle} | Vanchi`}
	description={project.meta.description}
	url={projectUrl}
	type="article"
	image={project.meta.ogImage?.src}
	imageAlt={project.meta.ogImage?.alt}
	imageWidth={project.meta.ogImage ? 1200 : undefined}
	imageHeight={project.meta.ogImage ? 1200 : undefined}
	breadcrumbs={[
		{ name: 'Casos', item: '/proyectos' },
		{ name: project.meta.title, item: `/proyectos/${project.id}` }
	]}
/>

<CaseHero {project} />
<Summary {project} />

<!-- Cuerpo: índice fijo a la izquierda, capítulos a la derecha -->
<div class="w-full px-5 pt-12 pb-8 lg:px-8 lg:pt-20">
	<div class="mx-auto max-w-6xl lg:grid lg:grid-cols-12 lg:gap-8">
		<CaseNav {chapters} />
		<div class="min-w-0 lg:col-span-9">
			<Context context={project.context} />
			<Role myRole={project.myRole} />
			<Research research={project.research} />
			<Solution solution={project.solution} />
			<UI ui={project.ui} />
			<Results results={project.results} />
			<Tech tech={project.tech} />
		</div>
	</div>
</div>

<NextCase currentId={project.id} />
<PageEnd
	title="¿Tienes un proyecto"
	accent="en mente?"
	text="Cuéntanos qué necesitas y te diremos con honestidad si tiene sentido abordarlo."
/>

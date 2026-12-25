<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SEO from '$lib/components/SEO.svelte';
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
	import Body from '$lib/components/sectores/educacion/Body.svelte';
	import PageFooter from '$lib/components/sectores/educacion/Footer.svelte';
	import type { EducationProject } from '$lib/components/sectores/educacion/Body.svelte';

	const projects: readonly EducationProject[] = [
		{
			slug: 'encap',
			id: '001',
			name: 'Tutor AI integrado en plataforma educativa',
			client: 'ENCAP',
			result:
				'Tutor de IA disponible a cualquier hora, con el contenido de cada curso. Cliente real, en uso.'
		},
		{
			slug: 'colegio-educere',
			id: '002',
			name: 'Sitio web institucional + formularios de admisión',
			client: 'Colegio Educere',
			result:
				'Sitio web institucional con la información de admisión clara y siempre disponible. Cliente real en Huancayo.'
		},
		{
			slug: 'diapis',
			id: '003',
			name: 'Plataforma de preguntas interactivas con IA',
			client: 'Diapis',
			result:
				'Proyecto propio: genera preguntas desde el contenido de la clase y muestra en tiempo real qué temas necesitan refuerzo. Probado con estudiantes de la Universidad Roosevelt.'
		}
	] as const;

	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: 'Asistentes de IA para el sector educación',
		description:
			'Tutores de IA supervisados que responden dudas de los estudiantes y generan preguntas a partir de la clase.',
		url: 'https://www.vanchi.pro/sectores/educacion',
		areaServed: { '@type': 'Country', name: 'Perú' },
		provider: { '@id': 'https://www.vanchi.pro/#organization' }
	};

	const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');
</script>

<SEO
	title="IA para colegios e institutos en Perú | Vanchi"
	description="Tutores de IA que responden dudas a cualquier hora y preguntas de clase generadas al instante, para colegios e institutos del Perú."
	url="https://www.vanchi.pro/sectores/educacion"
	breadcrumbs={[
		{ name: 'Sectores', item: '/sectores' },
		{ name: 'Educación', item: '/sectores/educacion' }
	]}
/>

<svelte:head>
	<svelte:element this={'script'} type="application/ld+json">
		{structuredDataJson}
	</svelte:element>
</svelte:head>

<Hero
	level="secondary"
	eyebrow="Sectores · Educación"
	title="Más tiempo para enseñar, menos para el papeleo"
	italic_word="menos para el papeleo"
	subtitle="Asistentes que resuelven dudas de los estudiantes a cualquier hora, ordenan matrículas y liberan a tu equipo administrativo y docente."
	action_label="Ver casos"
	action_onclick={() => goto(resolve('/(main)/proyectos'))}
/>

<Body {projects} />

<PageFooter>
	<a
		href={resolve('/(main)/sectores')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content">Sectores</a
	>
	<a
		href={resolve('/(main)/precios')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content">Precios</a
	>
	<a
		href={resolve('/(main)/proyectos')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content">Proyectos</a
	>
	<a
		href={resolve('/(main)/contacto')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content">Contacto</a
	>
</PageFooter>

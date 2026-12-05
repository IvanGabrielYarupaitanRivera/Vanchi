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
		'@type': 'WebPage',
		name: 'Automatización con IA para el sector Educación en Perú | Vanchi',
		description:
			'Implementación de agentes de IA para colegios y plataformas educativas en Huancayo, Junín y Perú. Tutores IA 24/7, generación automática de preguntas y automatización de matrículas con GaaS.',
		url: 'https://www.vanchi.pro/sectores/educacion',
		about: {
			'@type': 'EducationalOrganization',
			name: 'Automatización de procesos educativos con IA',
			description:
				'Asistentes de IA supervisados para el sector educación: tutores inteligentes 24/7, plataformas de preguntas interactivas y gestión automatizada de admisiones.'
		},
		provider: {
			'@type': 'Person',
			'@id': 'https://www.vanchi.pro/#person',
			name: 'Ivan Yarupaitan'
		}
	};

	const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');
</script>

<SEO
	title="Automatizacion educativa con IA en Huancayo | Vanchi"
	description="¿Tus docentes saturados de consultas repetitivas? Agentes de IA que responden dudas 24/7, generan preguntas automáticas y gestionan matrículas. Implementación GaaS para colegios en Perú."
	keywords="atencion a padres de familia automatizada, reducir carga administrativa en colegios, automatizar matricula y calificaciones, gestion escolar con ia huancayo, tutor ia para plataformas educativas"
	url="https://www.vanchi.pro/sectores/educacion"
	breadcrumbs={[
		{ name: 'Sectores', item: '/sectores' },
		{ name: 'Educacion', item: '/sectores/educacion' }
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

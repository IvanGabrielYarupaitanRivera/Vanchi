<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SEO from '$lib/components/SEO.svelte';
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
	import Body from '$lib/components/servicios/consultoria/Body.svelte';
	import PageFooter from '$lib/components/servicios/consultoria/Footer.svelte';
	import type { ConsultingProject } from '$lib/components/servicios/consultoria/Body.svelte';

	const projects: readonly ConsultingProject[] = [
		{
			slug: 'peralta-asociados',
			client: 'Peralta Asociados',
			name: 'Consultoría digital para estudio de abogados en Huancavelica',
			result:
				'Análisis de su presencia digital, sitio web profesional, optimización para buscadores e integración con Google My Business.'
		},
		{
			slug: 'junin360',
			client: 'Gobierno Regional de Junín',
			name: 'Consultoría de automatización para gestión de informes',
			result:
				'Diagnóstico de los procesos manuales en la gestión de informes de control, hoja de ruta de digitalización y, después, el sistema completo con avisos automáticos.'
		}
	] as const;

	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: 'Consultoría de IA y automatización',
		description:
			'Consultoría de inteligencia artificial para empresas en Huancayo, Junín y Perú. Análisis de operación, detección de cuellos de botella y hoja de ruta concreta. Primera consulta sin costo.',
		url: 'https://www.vanchi.pro/servicios/consultoria',
		provider: { '@id': 'https://www.vanchi.pro/#organization' }
	};

	const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');
</script>

<SEO
	title="Consultoría de IA y automatización | Vanchi"
	description="Revisamos tu operación, vemos qué conviene automatizar primero y te entregamos una hoja de ruta concreta. Primera conversación sin costo."
	url="https://www.vanchi.pro/servicios/consultoria"
	breadcrumbs={[
		{ name: 'Servicios', item: '/servicios' },
		{ name: 'Consultoría', item: '/servicios/consultoria' }
	]}
/>

<svelte:head>
	<svelte:element this={'script'} type="application/ld+json">
		{structuredDataJson}
	</svelte:element>
</svelte:head>

<Hero
	level="secondary"
	eyebrow="Servicios · Consultoría"
	title="Sabes que necesitas IA. Empecemos por lo correcto"
	italic_word="por lo correcto"
	subtitle="Analizamos tu operación, identificamos las tareas que más tiempo consumen y te entregamos una hoja de ruta concreta. Sin humo."
	action_label="Agendar consulta gratuita"
	action_onclick={() => goto(resolve('/(main)/contacto'))}
	action_secondary_label="Ver el método"
	action_secondary_onclick={() => goto(resolve('/(main)/metodologia'))}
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

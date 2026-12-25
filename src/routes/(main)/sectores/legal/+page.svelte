<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SEO from '$lib/components/SEO.svelte';
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
	import Body from '$lib/components/sectores/legal/Body.svelte';
	import PageFooter from '$lib/components/sectores/legal/Footer.svelte';
	import type { LegalProject } from '$lib/components/sectores/legal/Body.svelte';

	const projects: readonly LegalProject[] = [
		{
			slug: 'junin360',
			id: '001',
			name: 'Sistema de gestión de informes de control',
			client: 'Gobierno Regional de Junín',
			result:
				'Asigna los informes de control, avisa por WhatsApp y correo y genera los reportes de seguimiento en PDF.'
		},
		{
			slug: 'peralta-asociados',
			id: '002',
			name: 'Sitio web profesional para estudio jurídico',
			client: 'Peralta Asociados',
			result:
				'Sitio web profesional optimizado para buscadores, para un estudio jurídico de Huancavelica.'
		}
	] as const;

	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: 'Asistentes de IA para estudios jurídicos',
		description:
			'Asistentes de IA supervisados que ordenan expedientes, siguen plazos procesales y avisan al equipo legal.',
		url: 'https://www.vanchi.pro/sectores/legal',
		areaServed: { '@type': 'Country', name: 'Perú' },
		provider: { '@id': 'https://www.vanchi.pro/#organization' }
	};

	const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');
</script>

<SEO
	title="Automatización de expedientes legales con IA | Vanchi"
	description="Asistentes que leen, ordenan y avisan sobre cada expediente y cada vencimiento. Tus abogados revisan y deciden. Huancayo y todo el Perú."
	url="https://www.vanchi.pro/sectores/legal"
	breadcrumbs={[
		{ name: 'Sectores', item: '/sectores' },
		{ name: 'Legal', item: '/sectores/legal' }
	]}
/>

<svelte:head>
	<svelte:element this={'script'} type="application/ld+json">
		{structuredDataJson}
	</svelte:element>
</svelte:head>

<Hero
	level="secondary"
	eyebrow="Sectores · Legal"
	title="Ningún plazo procesal más se te escapa"
	italic_word="se te escapa"
	subtitle="Asistentes que leen, ordenan y avisan sobre cada expediente, cada fecha y cada vencimiento. Tus abogados revisan y deciden."
	action_label="Ver casos"
	action_onclick={() => goto(resolve('/(main)/proyectos'))}
/>

<Body {projects} />

<PageFooter>
	<a
		href={resolve('/(main)/soluciones-legales')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content"
		>Plan por fases para estudios</a
	>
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

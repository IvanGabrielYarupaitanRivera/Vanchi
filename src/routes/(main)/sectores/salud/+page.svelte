<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SEO from '$lib/components/SEO.svelte';
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
	import Body from '$lib/components/sectores/salud/Body.svelte';
	import PageFooter from '$lib/components/sectores/salud/Footer.svelte';
	import type { HealthProject } from '$lib/components/sectores/salud/Body.svelte';

	const projects: readonly HealthProject[] = [
		{
			slug: 'mediroosevelt',
			id: '001',
			name: 'Plataforma de recursos médicos + chatbot IA',
			client: 'MediRoosevelt',
			result:
				'Primer puesto en Expociencia 2025-II. Información médica disponible en cualquier momento, con un uso responsable de la IA validado por la Escuela de Medicina Humana de la Universidad Roosevelt.'
		},
		{
			slug: 'farmape',
			id: '002',
			name: 'Plataforma de recursos farmacéuticos + chatbot IA',
			client: 'Farmape',
			result:
				'1° puesto Expociencia 2025-II. Calculadora de dosis, información de medicamentos y chatbot para consultas farmacéuticas con IA responsable.'
		},
		{
			slug: 'obstetraconecta',
			id: '003',
			name: 'Plataforma de obstetricia + calculadora gestacional',
			client: 'Obstetra Conecta',
			result:
				'2° puesto Expociencia 2025-II. Calculadora gestacional, chatbot obstétrico y recursos para madres gestantes con IA validada.'
		},
		{
			slug: 'molaric',
			id: '004',
			name: 'Agente IA 24/7 para clínicas dentales vía WhatsApp',
			client: 'Molaric',
			result:
				'Prototipo propio: recepcionista por WhatsApp con Google Calendar, recordatorios y audios. No consiguió clientes, pero nos enseñó a diseñar para cómo trabaja el equipo.'
		}
	] as const;

	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: 'Asistentes de IA para el sector salud',
		description:
			'Asistentes de IA supervisados que confirman citas, responden consultas frecuentes y ayudan a ordenar la agenda de clínicas y consultorios.',
		url: 'https://www.vanchi.pro/sectores/salud',
		areaServed: { '@type': 'Country', name: 'Perú' },
		provider: { '@id': 'https://www.vanchi.pro/#organization' }
	};

	const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');
</script>

<SEO
	title="Automatización de citas médicas con IA | Vanchi"
	description="Asistentes de IA que confirman y reagendan citas, responden consultas frecuentes y ordenan la agenda de tu clínica. Tu equipo supervisa."
	url="https://www.vanchi.pro/sectores/salud"
	breadcrumbs={[
		{ name: 'Sectores', item: '/sectores' },
		{ name: 'Salud', item: '/sectores/salud' }
	]}
/>

<svelte:head>
	<svelte:element this={'script'} type="application/ld+json">
		{structuredDataJson}
	</svelte:element>
</svelte:head>

<Hero
	level="secondary"
	eyebrow="Sectores · Salud"
	title="Menos citas perdidas, más pacientes atendidos"
	italic_word="más pacientes atendidos"
	subtitle="Una recepción que confirma, reagenda y recuerda las citas por WhatsApp, también fuera del horario de atención. Tu equipo mantiene el control de la agenda."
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

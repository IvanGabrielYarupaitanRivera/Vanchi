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
		'@type': 'WebPage',
		name: 'Automatización con IA para el sector Salud en Perú | Vanchi',
		description:
			'Implementación de agentes de IA para clínicas, farmacias y telemedicina en Huancayo, Junín y Perú. Reducción de ausentismo, confirmación de citas 24/7 y automatización de procesos médicos con GaaS.',
		url: 'https://www.vanchi.pro/sectores/salud',
		about: {
			'@type': 'MedicalBusiness',
			name: 'Automatización de procesos médicos con IA',
			description:
				'Asistentes de IA supervisados para el sector salud: confirmación de citas, gestión de inventario farmacéutico, chatbots de consulta médica y telemedicina asistida.'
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
	title="Automatizacion de citas medicas con IA | Vanchi"
	description="¿Tu clínica pierde plata por pacientes que faltan a sus citas? Agentes de IA que confirman, reagendan y responden consultas 24/7. Implementación GaaS para el sector salud en Junín y Perú."
	keywords="automatizar citas medicas con ia, reducir ausentismo pacientes clinica, agente virtual para consultorios huancayo, confirmar citas por whatsapp automatico, gestion de citas multi sede, ia sector salud peru"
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

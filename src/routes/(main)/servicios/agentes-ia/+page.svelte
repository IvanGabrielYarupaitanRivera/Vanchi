<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SEO from '$lib/components/SEO.svelte';
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
	import Body from '$lib/components/servicios/agentes-ia/Body.svelte';
	import PageFooter from '$lib/components/servicios/agentes-ia/Footer.svelte';
	import type { AgentProject } from '$lib/components/servicios/agentes-ia/Body.svelte';

	const projects: readonly AgentProject[] = [
		{
			slug: 'encap',
			client: 'ENCAP',
			name: 'Tutor de IA para la plataforma educativa',
			result:
				'Chat integrado en la plataforma de ENCAP que conoce cada curso y responde las dudas de los estudiantes con el contexto de la materia, a cualquier hora.'
		},
		{
			slug: 'molaric',
			client: 'Molaric · Prototipo propio',
			name: 'Recepcionista por WhatsApp para clínicas dentales',
			result:
				'Prueba de un asistente que agenda, reprograma y cancela citas conversando por WhatsApp, sincroniza con Google Calendar, envía recordatorios y entiende audios.'
		},
		{
			slug: 'mediroosevelt',
			client: 'MediRoosevelt',
			name: 'Plataforma de recursos médicos + chatbot IA',
			result:
				'Primer puesto en Expociencia 2025-II. Asistente con información médica validada por la Escuela de Medicina Humana, para que estudiantes y docentes consulten recursos académicos con sus propias palabras.'
		},
		{
			slug: 'obstetraconecta',
			client: 'Obstetra Conecta',
			name: 'Plataforma de obstetricia + chatbot gestacional',
			result:
				'Segundo puesto en Expociencia 2025-II. Calculadora gestacional y asistente de obstetricia con recursos educativos para madres gestantes, con respuestas validadas por la escuela.'
		}
	] as const;


	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: 'Desarrollo de Agentes de IA autónomos para empresas | Vanchi',
		description:
			'Empleados digitales con IA que conocen los documentos de tu empresa, hacen tareas concretas y trabajan con la supervisión de tu equipo. Para empresas en Huancayo, Junín y todo el Perú.',
		url: 'https://www.vanchi.pro/servicios/agentes-ia',
		provider: {
			'@type': 'Person',
			'@id': 'https://www.vanchi.pro/#person',
			name: 'Ivan Yarupaitan'
		}
	};

	const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');
</script>

<SEO
	title="Empleados digitales con IA para tu empresa | Vanchi"
	description="¿Tu equipo pierde horas en tareas repetitivas? Implementamos empleados digitales con IA que atienden clientes, agendan citas y ordenan información, con la supervisión de tu equipo. Huancayo, Junín y todo el Perú."
	keywords="agente ia autonomo para empresas, automatizar procesos con agentes de inteligencia artificial, agente virtual para negocio huancayo, implementar agente ia peru, outsourcing de ia para pymes"
	url="https://www.vanchi.pro/servicios/agentes-ia"
	breadcrumbs={[
		{ name: 'Servicios', item: '/servicios' },
		{ name: 'Empleados digitales', item: '/servicios/agentes-ia' }
	]}
/>

<svelte:head>
	<svelte:element this={'script'} type="application/ld+json">
		{structuredDataJson}
	</svelte:element>
</svelte:head>

<Hero
	level="secondary"
	eyebrow="Servicios · Empleados digitales"
	title="Un empleado digital para las tareas que se repiten"
	italic_word="las tareas que se repiten"
	subtitle="No es un chatbot genérico. Es un asistente que conoce tus documentos, hace una tarea concreta y le reporta a tu equipo."
	action_label="Agenda una conversación"
	action_onclick={() => goto(resolve('/(main)/contacto'))}
	action_secondary_label="Ver casos por sector"
	action_secondary_onclick={() => goto(resolve('/(main)/sectores'))}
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

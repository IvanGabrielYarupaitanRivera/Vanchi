<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SEO from '$lib/components/SEO.svelte';
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
	import ServiceCards from '$lib/components/servicios/ServiceCards.svelte';
	import PageFooter from '$lib/components/servicios/Footer.svelte';
	import type { Service } from '$lib/components/servicios/ServiceCards.svelte';

	const services: readonly Service[] = [
		{
			slug: 'agentes-ia',
			id: '01',
			title: 'Empleados digitales',
			pain: '¿Tu equipo pierde horas respondiendo lo mismo?',
			desc: 'Asistentes de IA que atienden consultas, agendan citas, ordenan información y siguen pendientes. Trabajan con tus documentos y tu equipo supervisa lo que hacen.',
			proof: 'Ejemplo: tutor de ENCAP'
		},
		{
			slug: 'automatizacion',
			id: '02',
			title: 'Automatización',
			pain: '¿Tus sistemas no se comunican entre sí?',
			desc: 'Conectamos las herramientas que ya usas, como WhatsApp, Google Calendar, hojas de cálculo o tu base de datos, para que la información fluya sin copiar y pegar.',
			proof: 'Ejemplo: avisos de Junin360'
		},
		{
			slug: 'consultoria',
			id: '03',
			title: 'Consultoría',
			pain: '¿No sabes por dónde empezar?',
			desc: 'Revisamos tu operación, detectamos qué tareas conviene automatizar primero y te entregamos una hoja de ruta concreta.',
			proof: 'Primera conversación sin costo'
		}
	] as const;


	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: 'Servicios de implementación de agentes de IA para empresas | Vanchi',
		description:
			'Empleados digitales con IA, automatización de procesos y consultoría de inteligencia artificial para empresas en Huancayo, Junín y Perú. Implementación GaaS orientada a resultados.',
		url: 'https://www.vanchi.pro/servicios',
		provider: {
			'@type': 'Person',
			'@id': 'https://www.vanchi.pro/#person',
			name: 'Ivan Yarupaitan',
			url: 'https://www.vanchi.pro'
		},
		offers: services.map((s) => ({
			'@type': 'Offer',
			name: s.title,
			description: s.desc,
			url: `https://www.vanchi.pro/servicios/${s.slug}`
		}))
	};

	const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');
</script>

<SEO
	title="Agentes de IA, Automatizacion y Consultoria | Vanchi"
	description="¿Tu personal pierde horas en tareas repetitivas? Empleados digitales con IA, automatización de procesos y consultoría de inteligencia artificial. Implementación GaaS en Huancayo, Junín y Perú."
	keywords="servicios de automatizacion inteligente para empresas, como automatizar procesos repetitivos de mi negocio, soluciones de ia para pymes huancayo, que procesos de mi empresa puedo automatizar"
	url="https://www.vanchi.pro/servicios"
	breadcrumbs={[{ name: 'Servicios', item: '/servicios' }]}
/>

<svelte:head>
	<svelte:element this={'script'} type="application/ld+json">
		{structuredDataJson}
	</svelte:element>
</svelte:head>

<Hero
	level="secondary"
	eyebrow="Servicios"
	title="Pon la IA a trabajar en tu empresa"
	italic_word="a trabajar"
	subtitle="Implementamos empleados digitales, conectamos tus sistemas y te ayudamos a decidir por dónde empezar. Tu equipo mantiene el control."
	action_label="Agenda una conversación"
	action_onclick={() => goto(resolve('/(main)/contacto'))}
/>

<ServiceCards {services} />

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

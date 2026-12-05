<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SEO from '$lib/components/SEO.svelte';
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
	import Body from '$lib/components/servicios/automatizacion/Body.svelte';
	import PageFooter from '$lib/components/servicios/automatizacion/Footer.svelte';
	import type { AutomationProject } from '$lib/components/servicios/automatizacion/Body.svelte';

	const projects: readonly AutomationProject[] = [
		{
			slug: 'junin360',
			client: 'Gobierno Regional de Junín',
			name: 'Automatización de notificaciones y gestión de informes',
			result:
				'Sistema que asigna los informes de control a sus responsables, avisa por WhatsApp y correo, y hace seguimiento hasta que cada observación se subsana.'
		},
		{
			slug: 'molaric',
			client: 'Molaric · Prototipo propio',
			name: 'Citas de WhatsApp sincronizadas con Google Calendar',
			result:
				'Cada cita agendada por WhatsApp aparece en el calendario de la clínica, con recordatorio y confirmación 24 horas antes para evitar dobles reservas.'
		},
		{
			slug: 'farmape',
			client: 'Farmape',
			name: 'Plataforma farmacéutica con calculadora de dosis',
			result:
				'Plataforma que reúne información de medicamentos, una calculadora de dosis y un asistente para consultas, con información farmacéutica validada.'
		}
	] as const;


	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: 'Automatización de procesos empresariales con IA | Vanchi',
		description:
			'Automatización de flujos de trabajo, notificaciones multicanal, sincronización de calendarios e integración de herramientas. Implementación GaaS para empresas en Huancayo, Junín y Perú.',
		url: 'https://www.vanchi.pro/servicios/automatizacion',
		provider: {
			'@type': 'Person',
			'@id': 'https://www.vanchi.pro/#person',
			name: 'Ivan Yarupaitan'
		}
	};

	const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');
</script>

<SEO
	title="Automatización de procesos con IA para empresas | Vanchi"
	description="¿Tus sistemas no se comunican entre sí? Conectamos WhatsApp, Google Calendar, correo y tu base de datos para que la información fluya sola, con tu equipo al mando. Junín y todo el Perú."
	keywords="automatizar procesos de mi empresa con ia, integracion whatsapp google calendar automatizada, automatizacion de procesos en junin, workflow automation peru, orquestacion de herramientas ia"
	url="https://www.vanchi.pro/servicios/automatizacion"
	breadcrumbs={[
		{ name: 'Servicios', item: '/servicios' },
		{ name: 'Automatizacion', item: '/servicios/automatizacion' }
	]}
/>

<svelte:head>
	<svelte:element this={'script'} type="application/ld+json">
		{structuredDataJson}
	</svelte:element>
</svelte:head>

<Hero
	level="secondary"
	eyebrow="Servicios · Automatización"
	title="Que tus herramientas trabajen juntas"
	italic_word="trabajen juntas"
	subtitle="Conectamos los sistemas que ya usas, como WhatsApp, Google Calendar, correo o tu base de datos, para que la información fluya sola."
	action_label="Automatizar mi proceso"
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

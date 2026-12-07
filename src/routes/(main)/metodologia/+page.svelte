<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SEO from '$lib/components/SEO.svelte';
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
	import Body from '$lib/components/metodologia/Body.svelte';
	import PageFooter from '$lib/components/metodologia/Footer.svelte';

	const structuredData = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'TechArticle',
				name: 'Cómo implementamos empleados digitales con IA: el método de Vanchi',
				description:
					'Método de cinco pasos para implementar asistentes de IA en empresas: elegir el puesto, enseñarle la empresa, probarlo con el equipo, ponerlo a trabajar con supervisión y mejorarlo con el uso.',
				url: 'https://www.vanchi.pro/metodologia',
				author: {
					'@type': 'Person',
					'@id': 'https://www.vanchi.pro/#person',
					name: 'Ivan Yarupaitan Rivera',
					url: 'https://www.vanchi.pro'
				},
				about: {
					'@type': 'Thing',
					name: 'Generative Agent as a Service (GaaS)',
					description:
						'Forma de implementar IA en la que la empresa recibe trabajo hecho por asistentes especializados, supervisados por su propio equipo, en lugar de un software más que operar.'
				}
			},
			{
				'@type': 'FAQPage',
				mainEntity: [
					{
						'@type': 'Question',
						name: '¿Qué es un empleado digital?',
						acceptedAnswer: {
							'@type': 'Answer',
							text: 'Es un asistente de IA preparado para una tarea concreta de tu empresa. Conoce tus documentos, trabaja con tus herramientas y le reporta a tu equipo, que supervisa y toma las decisiones importantes.'
						}
					},
					{
						'@type': 'Question',
						name: '¿Qué es GaaS?',
						acceptedAnswer: {
							'@type': 'Answer',
							text: 'GaaS (Generative Agent as a Service) es el nombre interno de nuestro método: en lugar de entregar un software que alguien debe operar, entregamos asistentes que hacen el trabajo y que tu equipo supervisa.'
						}
					},
					{
						'@type': 'Question',
						name: '¿El empleado digital reemplaza a mi equipo?',
						acceptedAnswer: {
							'@type': 'Answer',
							text: 'No. Se encarga de lo repetitivo para que tu equipo se concentre en lo que requiere criterio. Las decisiones sensibles, como pagos, diagnósticos o plazos, siempre pasan por una persona.'
						}
					},
					{
						'@type': 'Question',
						name: '¿En qué sectores funciona?',
						acceptedAnswer: {
							'@type': 'Answer',
							text: 'Hoy trabajamos sobre todo con educación, salud, legal y sector público. Sirve en cualquier empresa con tareas repetitivas y mucha carga administrativa.'
						}
					},
					{
						'@type': 'Question',
						name: '¿Cuánto cuesta?',
						acceptedAnswer: {
							'@type': 'Answer',
							text: 'Los proyectos se pagan por hitos de resultado, no por horas. Los rangos van desde S/ 2,000 para un asistente con una sola tarea hasta S/ 15,000 o más para varios asistentes coordinados.'
						}
					}
				]
			}
		]
	};

	const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');
</script>

<SEO
	title="Cómo implementamos empleados digitales con IA | Vanchi"
	description="Nuestro método en cinco pasos: elegimos el puesto, le enseñamos tu empresa, lo probamos con tu equipo y lo ponemos a trabajar con supervisión. Tecnología que trabaja, personas que deciden."
	keywords="como implementar ia en mi empresa, empleado digital ia, asistente de ia para empresas peru, que es gaas, ia con supervision humana"
	url="https://www.vanchi.pro/metodologia"
	breadcrumbs={[{ name: 'Método', item: '/metodologia' }]}
/>

<svelte:head>
	<svelte:element this={'script'} type="application/ld+json">
		{structuredDataJson}
	</svelte:element>
</svelte:head>

<Hero
	level="secondary"
	eyebrow="Método"
	title="Una herramienta espera, un empleado trabaja"
	italic_word="un empleado trabaja"
	subtitle="Así construimos cada empleado digital: un objetivo claro, tus documentos como base y tu equipo supervisando cada paso importante."
	action_label="Agenda una conversación"
	action_onclick={() => goto(resolve('/(main)/contacto'))}
	action_secondary_label="Verlo en ENCAP"
	action_secondary_onclick={() =>
		goto(resolve('/(main)/proyectos/[projectId]', { projectId: 'encap' }))}
/>

<Body />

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

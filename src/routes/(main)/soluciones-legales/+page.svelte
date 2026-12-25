<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
	import PhaseBentoGrid from '$lib/components/soluciones-legales/PhaseBentoGrid.svelte';
	import PhaseDetails from '$lib/components/soluciones-legales/PhaseDetails.svelte';
	import TrustAndFaq from '$lib/components/soluciones-legales/TrustAndFaq.svelte';

	const legalPageUrl = 'https://www.vanchi.pro/soluciones-legales';

	const legalStructuredData = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Service',
				'@id': `${legalPageUrl}#service`,
				name: 'Vanchi Legal: Modernización tecnológica para estudios jurídicos',
				description:
					'Implementación por fases para despachos legales: presencia digital, automatizaciones, sistema interno, IA y agentes.',
				provider: { '@id': 'https://www.vanchi.pro/#organization' },
				areaServed: {
					'@type': 'Country',
					name: 'Perú'
				}
			},
			{
				'@type': 'FAQPage',
				'@id': `${legalPageUrl}#faq`,
				mainEntity: [
					{
						'@type': 'Question',
						name: '¿Es difícil de usar?',
						acceptedAnswer: {
							'@type': 'Answer',
							text: 'No. Se diseña para que el equipo legal lo use con facilidad desde el primer día, con acompañamiento inicial.'
						}
					},
					{
						'@type': 'Question',
						name: '¿Necesito instalar algo?',
						acceptedAnswer: {
							'@type': 'Answer',
							text: 'Generalmente no. El acceso es web y móvil, sin instalaciones complejas.'
						}
					},
					{
						'@type': 'Question',
						name: '¿Qué pasa si ya tengo una web?',
						acceptedAnswer: {
							'@type': 'Answer',
							text: 'Se puede mejorar por fases o integrar con nuevos módulos sin empezar desde cero.'
						}
					}
				]
			}
		]
	};

	const legalStructuredDataJson = JSON.stringify(legalStructuredData).replace(/</g, '\\u003c');
</script>

<SEO
	title="Legal Tech para estudios jurídicos | Vanchi"
	description="Moderniza tu estudio jurídico por fases: web profesional, automatización, sistema interno, IA y agentes."
	url={legalPageUrl}
	breadcrumbs={[{ name: 'Soluciones legales', item: '/soluciones-legales' }]}
/>

<svelte:head>
	<svelte:element this={'script'} type="application/ld+json">
		{legalStructuredDataJson}
	</svelte:element>
</svelte:head>

<Hero
	level="secondary"
	eyebrow="Soluciones legales"
	title="Un estudio jurídico más ordenado, con IA"
	italic_word="con IA"
	subtitle="Asistentes que organizan expedientes, siguen plazos y responden las consultas frecuentes de tus clientes. Tus abogados supervisan y deciden."
	action_label="Conversemos"
	action_onclick={() => goto(resolve('/(main)/contacto'))}
/>

<PhaseBentoGrid />

<!-- Detalles flexibles modo "Addon" por fases -->
<PhaseDetails />

<!-- Confianza, comparativa y FAQ para cierre de objeciones -->
<TrustAndFaq />

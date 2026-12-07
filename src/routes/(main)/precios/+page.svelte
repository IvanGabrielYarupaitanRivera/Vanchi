<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SEO from '$lib/components/SEO.svelte';
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
	import PriceSheet from '$lib/components/precios/PriceSheet.svelte';
	import PaymentModel from '$lib/components/precios/PaymentModel.svelte';
	import Faq from '$lib/components/precios/Faq.svelte';
	import PageFooter from '$lib/components/precios/Footer.svelte';

	const tiers = [
		{
			num: '01',
			name: 'Algo simple',
			price: 'Desde S/ 1,000',
			desc: 'Un problema concreto de tu negocio, resuelto con software.',
			features: [
				'Por ejemplo: un registro, un reporte o una automatización',
				'Precio exacto antes de empezar',
				'La primera conversación no tiene costo'
			]
		},
		{
			num: '02',
			name: 'Proyecto a medida',
			price: 'Se cotiza',
			desc: 'Sistemas con varios procesos, integraciones o asistentes de IA.',
			features: [
				'Cotización según el alcance',
				'Pago por hitos de resultado',
				'Tu equipo supervisa lo que hace la IA'
			]
		}
	];

	const faqItems = [
		{
			question: '¿Por qué no hay un precio fijo?',
			answer:
				'Cada proyecto resuelve un problema distinto. Un registro simple no cuesta lo mismo que un sistema que gestiona expedientes completos. Por eso verás desde dónde parte y recibirás el precio exacto cuando entienda tu caso.'
		},
		{
			question: '¿Cómo funciona el pago por hitos?',
			answer:
				'Dividimos el proyecto en fases con resultados medibles. Solo pagas cuando cada fase está funcionando. Por ejemplo: Hito 1 = agente responde WhatsApp (30%), Hito 2 = agente agenda citas solo (30%), Hito 3 = dashboard de control (20%), Hito 4 = 30 días estable (20%). Nunca pagas todo por adelantado.'
		},
		{
			question: '¿Cuánto tarda implementar un agente?',
			answer:
				'Un agente simple: 2 a 4 semanas. Un agente con múltiples herramientas: 4 a 8 semanas. Orquestación multi-agente: 8 a 12 semanas. El tiempo real depende de la complejidad de tus procesos actuales y de qué tan rápido podamos definir los hitos de resultado juntos.'
		},
		{
			question: '¿Y si mi empresa es chica? ¿Hay algo más accesible?',
			answer:
				'Sí. Un proyecto simple comienza en S/ 1,000. Conviene empezar por el problema que más tiempo te quita y crecer después.'
		},
		{
			question: '¿Qué pasa si el agente se equivoca?',
			answer:
				'Todos incluyen un panel de supervisión donde tu equipo revisa cada conversación y cada acción, y puede corregirla. En las decisiones sensibles, además, el asistente se detiene y consulta a una persona. Nunca pierdes el control.'
		}
	] as const;

	const faqStructuredData = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqItems.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: item.answer
			}
		}))
	};

	const softwareAppStructuredData = {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: 'Vanchi: software a medida',
		description:
			'Sistemas, automatizaciones y asistentes de IA a medida, desde S/ 1,000 por un proyecto simple.',
		offers: {
			'@type': 'Offer',
			priceSpecification: {
				'@type': 'PriceSpecification',
				minPrice: '1000',
				priceCurrency: 'PEN'
			}
		},
		provider: {
			'@type': 'Person',
			'@id': 'https://www.vanchi.pro/#person',
			name: 'Ivan Yarupaitan'
		},
		areaServed: { '@type': 'Country', name: 'Perú' }
	};

	const faqStructuredDataJson = JSON.stringify(faqStructuredData).replace(/</g, '\\u003c');
	const softwareAppStructuredDataJson = JSON.stringify(softwareAppStructuredData).replace(
		/</g,
		'\\u003c'
	);
	const whatsappUrl =
		'https://api.whatsapp.com/send/?phone=51985942670&text=Hola,%20quiero%20cotizar%20un%20proyecto%20de%20software.';
</script>

<SEO
	title="Cuánto cuesta tu software a medida | Vanchi"
	description="Software a medida, automatizaciones y asistentes de IA desde S/ 1,000. Precio exacto antes de empezar y primera conversación sin costo."
	keywords="cuanto cuesta implementar inteligencia artificial, precio de agente virtual para empresa, costo de automatizar procesos con ia, implementar ia peru precio, agente ia para pymes costo"
	url="https://www.vanchi.pro/precios"
	breadcrumbs={[{ name: 'Precios', item: '/precios' }]}
/>

<svelte:head>
	<svelte:element this={'script'} type="application/ld+json">
		{softwareAppStructuredDataJson}
	</svelte:element>
	<svelte:element this={'script'} type="application/ld+json">
		{faqStructuredDataJson}
	</svelte:element>
</svelte:head>

<Hero
	level="secondary"
	eyebrow="Precios"
	title="Cuánto cuesta tu software a medida"
	italic_word="software a medida"
	subtitle="Un proyecto simple comienza en S/ 1,000. Lo demás se cotiza según lo que tu negocio necesite."
	action_label="Conversemos"
	action_onclick={() => goto(resolve('/(main)/contacto'))}
/>

<PriceSheet {tiers} {whatsappUrl} />

<PaymentModel />

<Faq items={faqItems} />

<PageFooter>
	<a
		href={resolve('/(main)/proyectos')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content">Proyectos</a
	>
	<a
		href={resolve('/(main)/proyectos/[projectId]', { projectId: 'encap' })}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content"
		>Caso ENCAP</a
	>
	<a
		href={resolve('/(main)/ivan-yarupaitan-rivera')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content">Sobre mí</a
	>
</PageFooter>

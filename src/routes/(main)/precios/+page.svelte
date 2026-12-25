<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SEO from '$lib/components/SEO.svelte';
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
	import PriceSheet from '$lib/components/precios/PriceSheet.svelte';
	import CaseFinder from '$lib/components/precios/CaseFinder.svelte';
	import PaymentModel from '$lib/components/precios/PaymentModel.svelte';
	import AfterDelivery from '$lib/components/precios/AfterDelivery.svelte';
	import Faq from '$lib/components/precios/Faq.svelte';
	import PageFooter from '$lib/components/precios/Footer.svelte';

	const faqItems = [
		{
			question: '¿Cuánto tarda?',
			answer:
				'Un asistente con una sola tarea, de 2 a 4 semanas. Con varias herramientas, de 4 a 8. Varios asistentes, de 8 a 12.'
		},
		{
			question: '¿Sirve para una empresa pequeña?',
			answer: 'Sí. Empieza por una sola tarea, desde S/ 1,000 con IGV incluido.'
		},
		{
			question: '¿Y si después necesito algo más?',
			answer: 'Lo cotizamos aparte y tú decides.'
		},
		{
			question: '¿Y si la IA se equivoca?',
			answer:
				'Tu equipo revisa y corrige desde un panel. Lo sensible siempre lo decide una persona.'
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
			'Sistemas, automatizaciones y asistentes de IA a medida, desde S/ 1,000 con IGV incluido por un proyecto simple.',
		offers: {
			'@type': 'Offer',
			priceSpecification: {
				'@type': 'PriceSpecification',
				minPrice: '1000',
				priceCurrency: 'PEN',
				valueAddedTaxIncluded: true
			}
		},
		provider: { '@id': 'https://www.vanchi.pro/#organization' },
		areaServed: { '@type': 'Country', name: 'Perú' }
	};

	const faqStructuredDataJson = JSON.stringify(faqStructuredData).replace(/</g, '\\u003c');
	const softwareAppStructuredDataJson = JSON.stringify(softwareAppStructuredData).replace(
		/</g,
		'\\u003c'
	);
</script>

<SEO
	title="Cuánto cuesta tu software a medida | Vanchi"
	description="Software a medida, automatizaciones y asistentes de IA desde S/ 1,000, IGV incluido. Precio exacto antes de empezar y primera conversación sin costo."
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
	title="Sabes cuánto cuesta antes de empezar"
	italic_word="antes de empezar"
	subtitle="Desde S/ 1,000, IGV incluido. La primera conversación es gratis."
	action_label="Conversemos"
	action_onclick={() => goto(resolve('/(main)/contacto'))}
/>

<PriceSheet />

<CaseFinder />

<PaymentModel />

<AfterDelivery />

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
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content"
		>Quién está detrás</a
	>
</PageFooter>

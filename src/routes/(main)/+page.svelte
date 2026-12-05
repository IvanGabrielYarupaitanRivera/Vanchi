<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import HomeHero from '$lib/components/home/HomeHero.svelte';
	import HowItWorks from '$lib/components/home/HowItWorks.svelte';
	import EncapCase from '$lib/components/home/EncapCase.svelte';
	import Sectors from '$lib/components/home/Sectors.svelte';
	import AboutMe from '$lib/components/home/AboutMe.svelte';
	import FinalCta from '$lib/components/home/FinalCta.svelte';

	const personStructuredData = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		'@id': 'https://www.vanchi.pro/#person',
		name: 'Ivan Yarupaitan Rivera',
		url: 'https://www.vanchi.pro',
		sameAs: [
			'https://github.com/IvanGabrielYarupaitanRivera',
			'https://linkedin.com/in/ivan-yarupaitan-rivera',
			'https://youtube.com/@VanchiDev',
			'https://instagram.com/vanchi.dev'
		],
		jobTitle: 'Especialista en Inteligencia Artificial',
		worksFor: {
			'@type': 'Organization',
			'@id': 'https://www.vanchi.pro/#organization',
			name: 'Vanchi',
			url: 'https://www.vanchi.pro'
		},
		knowsAbout: [
			'Generative Agent as a Service',
			'Automatización de procesos con IA',
			'Desarrollo de agentes autónomos'
		]
	};

	const gaasStructuredData = {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		'@id': 'https://www.vanchi.pro/#gaas',
		name: 'Generative Agent as a Service',
		description:
			'Método para implementar empleados digitales con IA que hacen tareas concretas con la supervisión del equipo de la empresa.',
		author: { '@id': 'https://www.vanchi.pro/#person' },
		offers: {
			'@type': 'Offer',
			areaServed: { '@type': 'Country', name: 'Perú' }
		}
	};

	const personJson = JSON.stringify(personStructuredData).replace(/</g, '\\u003c');
	const gaasJson = JSON.stringify(gaasStructuredData).replace(/</g, '\\u003c');
</script>

<SEO
	title="Vanchi | Empleados digitales con IA para tu empresa"
	description="Implementamos asistentes de IA que conocen tus documentos y hacen tareas concretas, con la supervisión de tu equipo. Desde Junín para todo el Perú."
	keywords="Vanchi, Ivan Yarupaitan Rivera, Agentes de IA, Automatización de procesos, Huancayo, IA Junin, GaaS"
	url="https://www.vanchi.pro/"
/>

<svelte:head>
	<svelte:element this={'script'} type="application/ld+json">
		{personJson}
	</svelte:element>
	<svelte:element this={'script'} type="application/ld+json">
		{gaasJson}
	</svelte:element>
</svelte:head>

<HomeHero />
<HowItWorks />
<EncapCase />
<Sectors />
<AboutMe />
<FinalCta />

<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import Body from '$lib/components/proyectos/Body.svelte';
	import PageFooter from '$lib/components/proyectos/Footer.svelte';
	import { PROJECTS } from '$lib/constants/projects';
	import type { ProjectItem } from '$lib/components/proyectos/Body.svelte';

	const projects: readonly ProjectItem[] = PROJECTS.map((p) => ({
		id: p.id,
		title: p.title,
		category: p.category,
		description: p.description,
		image: p.image,
		slug: p.href.replace('/proyectos/', ''),
		date: p.date
	}));

	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'CollectionPage',
		'@id': 'https://www.vanchi.pro/proyectos#webpage',
		url: 'https://www.vanchi.pro/proyectos',
		mainEntity: {
			'@type': 'ItemList',
			itemListElement: projects.map((p, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				item: {
					'@type': 'CreativeWork',
					name: p.title,
					url: `https://www.vanchi.pro/proyectos/${p.slug}`
				}
			}))
		}
	};

	const structuredDataJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');
</script>

<SEO
	title="Casos reales de automatización con IA | Vanchi"
	description="Nueve proyectos de IA, automatización y web en educación, salud, legal y sector público: qué problema había y qué cambió en cada uno."
	url="https://www.vanchi.pro/proyectos"
	pageType="CollectionPage"
	breadcrumbs={[{ name: 'Casos', item: '/proyectos' }]}
/>

<svelte:head>
	<svelte:element this={'script'} type="application/ld+json">
		{structuredDataJson}
	</svelte:element>
</svelte:head>

<Body {projects} />

<PageFooter />

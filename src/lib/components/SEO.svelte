<script lang="ts">
	import { page } from '$app/state';

	interface SEOProps {
		title?: string;
		description?: string;
		keywords?: string;
		author?: string;
		type?: 'website' | 'profile' | 'article';
		image?: string;
		url?: string;
		siteName?: string;
		twitterSite?: string;
		twitterCreator?: string;
		locale?: 'es_ES' | 'en_US' | string;
		noindex?: boolean;
		nofollow?: boolean;
		ogImageWidth?: number;
		ogImageHeight?: number;
		breadcrumbs?: { name: string; item: string }[];
	}

	const SITE_URL = 'https://www.vanchi.pro';
	const LEGAL_OWNER = 'Ivan Yarupaitan Rivera';
	const LEGAL_EMAIL = 'ivangyr321@gmail.com';
	const CONTACT_PHONE = '+51985942670';
	const POSTAL_ADDRESS = {
		'@type': 'PostalAddress',
		addressLocality: 'Huancayo',
		addressRegion: 'Junín',
		addressCountry: 'PE'
	};

	let {
		title = 'Vanchi — Empleados digitales con IA para tu empresa',
		description = 'Implementamos asistentes de IA que conocen tus documentos y hacen tareas concretas, con la supervisión de tu equipo. Desde Junín para todo el Perú.',
		keywords = 'Vanchi, Ivan Yarupaitan Rivera, Agentes de IA, Automatización de procesos, Huancayo, IA Junin, GaaS, SvelteKit, TypeScript',
		author = 'Vanchi',
		type = 'website',
		image = 'https://www.vanchi.pro/images/og-image.webp',
		url = `${SITE_URL}${page.url.pathname}`,
		siteName = 'Vanchi',
		twitterSite = '',
		twitterCreator = '',
		locale = 'es_ES',
		noindex = false,
		nofollow = false,
		ogImageWidth = 1200,
		ogImageHeight = 1200,
		breadcrumbs = []
	}: SEOProps = $props();

	// Construir el robots content
	const robotsContent = $derived(
		[
			noindex ? 'noindex' : 'index',
			nofollow ? 'nofollow' : 'follow',
			'max-snippet:160',
			'max-image-preview:large',
			'max-video-preview:-1'
		].join(', ')
	);

	const canonicalUrl = $derived(url.split('#')[0].split('?')[0]);

	// Fecha actual para dateModified
	const today = new Date().toISOString().split('T')[0];

	// Breadcrumbs estructurados
	const breadcrumbData = $derived(
		breadcrumbs.length > 0
			? {
					'@type': 'BreadcrumbList',
					'@id': `${canonicalUrl}/#breadcrumb`,
					itemListElement: [
						{
							'@type': 'ListItem',
							position: 1,
							name: 'Inicio',
							item: SITE_URL
						},
						...breadcrumbs.map((crumb, i) => ({
							'@type': 'ListItem',
							position: i + 2,
							name: crumb.name,
							item: `${SITE_URL}${crumb.item}`
						}))
					]
				}
			: null
	);

	// Datos estructurados JSON-LD: Usamos @graph para conectar Organización, Persona y Sitio Web
	const structuredData = $derived({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Organization',
				'@id': `${SITE_URL}/#organization`,
				name: 'Vanchi',
				legalName: LEGAL_OWNER,
				url: SITE_URL,
				email: LEGAL_EMAIL,
				telephone: CONTACT_PHONE,
				founder: { '@id': `${SITE_URL}/#person` },
				contactPoint: {
					'@type': 'ContactPoint',
					contactType: 'customer service',
					telephone: CONTACT_PHONE,
					email: LEGAL_EMAIL,
					areaServed: 'PE',
					availableLanguage: 'es'
				},
				address: POSTAL_ADDRESS,
				areaServed: {
					'@type': 'Country',
					name: 'Perú'
				},
				sameAs: [
					'https://www.linkedin.com/in/ivan-yarupaitan-rivera/',
					'https://github.com/IvanGabrielYarupaitanRivera'
				]
			},
			{
				'@type': 'Person',
				'@id': `${SITE_URL}/#person`,
				name: 'Ivan',
				alternateName: 'Vanchi',
				description: description,
				url: `${SITE_URL}/ivan-yarupaitan-rivera`,
				image: image,
				jobTitle: 'Ingeniero de Sistemas y Computacion',
				alumniOf: [
					{
						'@type': 'CollegeOrUniversity',
						name: 'Universidad Peruana de los Andes'
					},
					{
						'@type': 'CollegeOrUniversity',
						name: 'Universidad Continental'
					}
				],
				sameAs: [
					'https://www.linkedin.com/in/ivan-yarupaitan-rivera/',
					'https://github.com/IvanGabrielYarupaitanRivera'
				],
				knowsAbout: [
					'SvelteKit',
					'TypeScript',
					'Artificial Intelligence',
					'UI/UX Design',
					'Tailwind CSS',
					'Convex',
					'Agent IA',
					'GaaS'
				]
			},
			{
				'@type': 'WebSite',
				'@id': `${SITE_URL}/#website`,
				url: SITE_URL,
				name: siteName,
				description: description,
				publisher: {
					'@id': `${SITE_URL}/#organization`
				},
				inLanguage: locale,
				dateModified: today
			},
			{
				'@type': 'LocalBusiness',
				'@id': `${SITE_URL}/#localbusiness`,
				name: 'Vanchi',
				description: description,
				url: SITE_URL,
				email: LEGAL_EMAIL,
				areaServed: 'Huancayo, Junín, Perú',
				address: POSTAL_ADDRESS,
				telephone: CONTACT_PHONE
			},
			...(breadcrumbData ? [breadcrumbData] : [])
		]
	});

	const structuredDataJson = $derived(JSON.stringify(structuredData).replace(/</g, '\\u003c'));
</script>

<svelte:head>
	<!-- Título -->
	<title>{title}</title>

	<!-- Meta tags básicos -->
	<meta name="description" content={description} />
	<meta name="keywords" content={keywords} />
	<meta name="author" content={author} />
	<meta name="robots" content={robotsContent} />
	<meta name="googlebot" content={robotsContent} />

	<!-- Open Graph / Facebook -->
	<meta property="og:type" content={type} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content={String(ogImageWidth)} />
	<meta property="og:image:height" content={String(ogImageHeight)} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:locale" content={locale} />

	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	{#if twitterSite}
		<meta name="twitter:site" content={twitterSite} />
	{/if}
	{#if twitterCreator}
		<meta name="twitter:creator" content={twitterCreator} />
	{/if}

	<!-- Canonical URL -->
	<link rel="canonical" href={canonicalUrl} />

	<!-- Manifest para PWA -->
	<link rel="manifest" href="/manifest.json" />

	<!-- Datos estructurados JSON-LD -->
	<svelte:element this={'script'} type="application/ld+json">
		{structuredDataJson}
	</svelte:element>
</svelte:head>

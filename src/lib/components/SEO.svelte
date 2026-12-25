<script lang="ts">
	/**
	 * @component SEO.svelte
	 * @description Título, descripción, canónica, Open Graph y datos estructurados de cada página.
	 * La organización, el fundador y el sitio se describen solo aquí. Las páginas los citan por
	 * `@id` (`#organization`, `#person`, `#website`) y nunca los repiten.
	 */
	import { page } from '$app/state';

	type PageType = 'WebPage' | 'CollectionPage' | 'ContactPage' | 'ProfilePage' | 'AboutPage';

	interface SEOProps {
		title?: string;
		/** Hasta 155 caracteres: Google corta lo demás. */
		description?: string;
		type?: 'website' | 'profile' | 'article';
		pageType?: PageType;
		image?: string;
		imageAlt?: string;
		imageWidth?: number;
		imageHeight?: number;
		url?: string;
		noindex?: boolean;
		nofollow?: boolean;
		breadcrumbs?: { name: string; item: string }[];
	}

	const SITE_URL = 'https://www.vanchi.pro';
	const EMAIL = 'ivangyr321@gmail.com';
	const PHONE = '+51985942670';
	const LANGUAGE = 'es-PE';

	const ORGANIZATION = {
		'@type': 'Organization',
		'@id': `${SITE_URL}/#organization`,
		name: 'Vanchi',
		legalName: 'VANCHI CORPORATION E.I.R.L.',
		taxID: '20615874591',
		url: `${SITE_URL}/`,
		logo: `${SITE_URL}/icons/icon-512.png`,
		description:
			'Empresa de Huancayo, Perú, que desarrolla software a medida y asistentes de IA que hacen tareas concretas con la supervisión del equipo del cliente.',
		foundingDate: '2026-05-11',
		founder: { '@id': `${SITE_URL}/#person` },
		email: EMAIL,
		telephone: PHONE,
		contactPoint: {
			'@type': 'ContactPoint',
			contactType: 'customer service',
			telephone: PHONE,
			email: EMAIL,
			url: `${SITE_URL}/contacto`,
			areaServed: 'PE',
			availableLanguage: 'es'
		},
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Huancayo',
			addressRegion: 'Junín',
			addressCountry: 'PE'
		},
		areaServed: { '@type': 'Country', name: 'Perú' },
		sameAs: [
			'https://www.linkedin.com/in/ivan-yarupaitan-rivera/',
			'https://github.com/IvanGabrielYarupaitanRivera',
			'https://youtube.com/@VanchiDev',
			'https://instagram.com/vanchi.dev',
			'https://tiktok.com/@vanchi.dev',
			'https://x.com/Vanchi_Dev',
			'https://facebook.com/vanchi.dev'
		]
	};

	const PERSON = {
		'@type': 'Person',
		'@id': `${SITE_URL}/#person`,
		name: 'Ivan Yarupaitan Rivera',
		alternateName: 'Ivan Gabriel Yarupaitan Rivera',
		url: `${SITE_URL}/ivan-yarupaitan-rivera`,
		jobTitle: 'Fundador de Vanchi, ingeniero de sistemas y computación',
		worksFor: { '@id': `${SITE_URL}/#organization` },
		image: `${SITE_URL}/images/ivan-yarupaitan-rivera.jpg`,
		birthPlace: { '@type': 'Place', name: 'Huancavelica, Perú' },
		homeLocation: { '@type': 'Place', name: 'Huancayo, Perú' },
		alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Peruana Los Andes' },
		/** Maestría en curso: afiliación, no egresado. */
		affiliation: { '@type': 'CollegeOrUniversity', name: 'Universidad Continental' },
		identifier: { '@type': 'PropertyValue', propertyID: 'CIP', value: '367539' },
		hasCredential: {
			'@type': 'EducationalOccupationalCredential',
			credentialCategory: 'Colegiatura profesional',
			name: 'Ingeniero de Sistemas y Computación, CIP 367539',
			recognizedBy: { '@type': 'Organization', name: 'Colegio de Ingenieros del Perú' }
		},
		knowsAbout: [
			'Inteligencia artificial',
			'Asistentes de IA para empresas',
			'Automatización de procesos',
			'Desarrollo de software a medida'
		],
		sameAs: [
			'https://www.linkedin.com/in/ivan-yarupaitan-rivera/',
			'https://github.com/IvanGabrielYarupaitanRivera'
		]
	};

	const THESIS = {
		'@type': 'Thesis',
		'@id': 'https://hdl.handle.net/20.500.12848/8452',
		url: 'https://hdl.handle.net/20.500.12848/8452',
		name: 'Implementación de una aplicación web para mejorar la gestión académica de la I.E.P. San Juan de Dios Huancayo – 2024',
		author: { '@id': `${SITE_URL}/#person` },
		datePublished: '2024',
		inLanguage: 'es',
		publisher: { '@type': 'CollegeOrUniversity', name: 'Universidad Peruana Los Andes' }
	};

	const WEBSITE = {
		'@type': 'WebSite',
		'@id': `${SITE_URL}/#website`,
		url: `${SITE_URL}/`,
		name: 'Vanchi',
		publisher: { '@id': `${SITE_URL}/#organization` },
		inLanguage: LANGUAGE
	};

	let {
		title = 'Vanchi | Empleados digitales con IA para tu empresa',
		description = 'Implementamos asistentes de IA que conocen tus documentos y hacen tareas concretas, con la supervisión de tu equipo. Desde Junín para todo el Perú.',
		type = 'website',
		pageType = 'WebPage',
		image = `${SITE_URL}/images/og-vanchi.jpg`,
		imageAlt = 'Vanchi: empleados digitales para tu empresa',
		imageWidth = 1200,
		imageHeight = 630,
		url = `${SITE_URL}${page.url.pathname}`,
		noindex = false,
		nofollow = false,
		breadcrumbs = []
	}: SEOProps = $props();

	/** Sin límite de texto: Google también usa este permiso para sus respuestas con IA. */
	const robots = $derived(
		noindex
			? `noindex, ${nofollow ? 'nofollow' : 'follow'}`
			: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
	);

	const canonicalUrl = $derived(url.split('#')[0].split('?')[0]);

	const breadcrumbData = $derived(
		breadcrumbs.length > 0
			? {
					'@type': 'BreadcrumbList',
					'@id': `${canonicalUrl}#breadcrumb`,
					itemListElement: [{ name: 'Inicio', item: '/' }, ...breadcrumbs].map((crumb, i) => ({
						'@type': 'ListItem',
						position: i + 1,
						name: crumb.name,
						item: `${SITE_URL}${crumb.item}`
					}))
				}
			: null
	);

	const structuredData = $derived({
		'@context': 'https://schema.org',
		'@graph': [
			ORGANIZATION,
			PERSON,
			WEBSITE,
			{
				'@type': pageType,
				'@id': `${canonicalUrl}#webpage`,
				url: canonicalUrl,
				name: title,
				description,
				inLanguage: LANGUAGE,
				isPartOf: { '@id': `${SITE_URL}/#website` },
				...(pageType === 'ProfilePage' && { mainEntity: { '@id': `${SITE_URL}/#person` } }),
				...(breadcrumbData && { breadcrumb: { '@id': breadcrumbData['@id'] } })
			},
			...(pageType === 'ProfilePage' ? [THESIS] : []),
			...(breadcrumbData ? [breadcrumbData] : [])
		]
	});

	const structuredDataJson = $derived(JSON.stringify(structuredData).replace(/</g, '\\u003c'));
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="robots" content={robots} />

	{#if !noindex}
		<link rel="canonical" href={canonicalUrl} />

		<!-- Vista previa al compartir -->
		<meta property="og:type" content={type} />
		<meta property="og:site_name" content="Vanchi" />
		<meta property="og:locale" content="es_PE" />
		<meta property="og:title" content={title} />
		<meta property="og:description" content={description} />
		<meta property="og:url" content={canonicalUrl} />
		<meta property="og:image" content={image} />
		<meta property="og:image:width" content={String(imageWidth)} />
		<meta property="og:image:height" content={String(imageHeight)} />
		<meta property="og:image:alt" content={imageAlt} />
		<meta name="twitter:card" content="summary_large_image" />

		<svelte:element this={'script'} type="application/ld+json">
			{structuredDataJson}
		</svelte:element>
	{/if}
</svelte:head>

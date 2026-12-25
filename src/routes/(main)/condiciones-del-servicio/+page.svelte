<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowLeft, ArrowUpRight } from '@lucide/svelte';
	import SEO from '$lib/components/SEO.svelte';
	import SectionLayout from '$lib/components/ui/SectionLayout/SectionLayout.svelte';
	import DataBlock from '$lib/components/ui/DataBlock/DataBlock.svelte';
	import CommandAction from '$lib/components/ui/CommandAction/CommandAction.svelte';
	import Dropdown from '$lib/components/ui/Dropdown/Dropdown.svelte';

	const updatedAt = '25 de diciembre de 2026';
	const effectiveFrom = '28 de diciembre de 2026';
	const documentVersion = '3.0';
	const legalCompany = 'VANCHI CORPORATION E.I.R.L.';
	const legalRuc = '20615874591';
	const legalOwner = 'Ivan Yarupaitan Rivera';
	const legalEmail = 'ivangyr321@gmail.com';
	const legalAddress = 'Cal. Las Estrellas Nro. 153, Urb. Los Eucaliptos, Huancayo, Junín, Perú';

	const directQnA = [
		{
			question: '¿El código es mío?',
			answer:
				'Sí. Se te entrega cuando terminas de pagar el proyecto, sin ninguna cuota adicional por liberarlo.'
		},
		{
			question: '¿Hay permanencia mínima o penalidad?',
			answer:
				'No. El mantenimiento mensual es opcional y puedes cancelarlo cuando quieras; solo pagas hasta el mes en curso.'
		},
		{
			question: '¿Qué pasa si detengo el proyecto a la mitad?',
			answer: 'Pagas los hitos que ya se entregaron. No hay penalidad por los que faltan.'
		},
		{
			question: '¿El dominio es mío?',
			answer:
				'Sí. El dominio es tuyo y puedes gestionarlo directamente o encargarnos la compra, siempre a tu nombre.'
		},
		{
			question: '¿Qué pasa si necesito algo nuevo después de la entrega?',
			answer: 'Se cotiza aparte y decides si lo hacemos. Nada se cobra sin que lo apruebes antes.'
		}
	] as const;

	const termsFaqStructuredData = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: directQnA.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: item.answer
			}
		}))
	};

	const termsFaqStructuredDataJson = JSON.stringify(termsFaqStructuredData).replace(
		/</g,
		'\\u003c'
	);

	const sectionsGroup1 = [
		{
			title: '01. Qué se contrata',
			content: [
				'Vanchi desarrolla software a medida: sistemas, automatizaciones, páginas web y asistentes de IA.',
				'El alcance, el precio, los plazos y los entregables de cada proyecto figuran en la propuesta que el cliente acepta.',
				'Si la propuesta aceptada dice algo distinto a estas condiciones, vale lo que dice la propuesta.'
			]
		},
		{
			title: '02. Precio y pagos',
			content: [
				'El precio se cotiza según el proyecto y se paga por hitos: cada fase se paga cuando ya está funcionando, según lo acordado en la propuesta.',
				'Los precios publicados en esta web incluyen IGV.',
				'El hosting, el dominio, el consumo de IA y otros servicios de terceros se pagan aparte, salvo que la propuesta los incluya.'
			]
		},
		{
			title: '03. Entrega del código',
			content: [
				'El código del proyecto se entrega al cliente cuando termina de pagarlo, sin cuota de liberación.',
				'Desde la entrega, el cliente puede operar el sistema por su cuenta, con otro proveedor o con el mantenimiento de Vanchi.'
			]
		},
		{
			title: '04. Correcciones después de la entrega',
			content: [
				'Los proyectos simples incluyen 15 días de correcciones desde la entrega. En los demás, el plazo figura en la propuesta.',
				'Una corrección es arreglar algo que se acordó y no funciona como debía. Los cambios y las funciones nuevas se cotizan aparte.'
			]
		},
		{
			title: '05. Dominio',
			content: [
				'El dominio del proyecto es propiedad del cliente en todo momento.',
				'La renovación corre por cuenta del cliente, que puede gestionarla directamente o encargarla a Vanchi, siempre a nombre del cliente.'
			]
		}
	] as const;

	const sectionsGroup2 = [
		{
			title: '06. Mantenimiento mensual opcional',
			content: [
				'Después de la entrega, el cliente puede contratar un mantenimiento mensual. Su precio y lo que incluye se acuerdan por escrito.',
				'No hay permanencia mínima ni penalidad. El cliente puede cancelarlo cuando quiera y paga hasta el mes en curso.'
			]
		},
		{
			title: '07. Cambios de alcance',
			content: [
				'Las funciones, páginas o integraciones que no estén en la propuesta se cotizan aparte.',
				'Ningún adicional se cobra sin que el cliente lo apruebe antes.'
			]
		},
		{
			title: '08. Si el cliente detiene el proyecto',
			content: [
				'El cliente puede detener el proyecto avisando por escrito. En ese caso paga los hitos ya entregados, sin penalidad por los que faltan.'
			]
		},
		{
			title: '09. Falta de pago',
			content: [
				'Este punto se aplica a los servicios que Vanchi opera para el cliente, como el mantenimiento mensual.',
				'Con 5 días de retraso, el servicio puede suspenderse temporalmente.',
				'Con 30 días de retraso y sin comunicación del cliente, el servicio puede darse de baja. Los montos pendientes se mantienen.',
				'Al terminar un servicio, los respaldos técnicos se conservan por 30 días y luego se eliminan de forma permanente.'
			]
		},
		{
			title: '10. Tiempos de respuesta',
			content: [
				'Para incidencias críticas, el tiempo referencial de primera respuesta es de hasta 12 horas.',
				'Para soporte estándar y solicitudes no críticas, el tiempo referencial de respuesta es de 24 a 48 horas.',
				'Estos tiempos no aplican en casos de fuerza mayor, caídas de terceros o eventos fuera del control razonable de Vanchi.'
			]
		},
		{
			title: '11. Asistentes de IA',
			content: [
				'Un asistente de IA puede equivocarse. El cliente designa a una persona que revise su trabajo.',
				'Las decisiones sensibles, como pagos, diagnósticos o plazos legales, siempre las toma una persona.'
			]
		}
	] as const;

	const sectionsGroup3 = [
		{
			title: '12. Limitación de responsabilidad',
			content: [
				'Vanchi no garantiza ausencia absoluta de interrupciones, errores de terceros o contingencias externas a su control razonable.',
				'La responsabilidad se limita al marco legal aplicable y a lo expresamente pactado en el servicio contratado.'
			]
		},
		{
			title: '13. Protección de datos y confidencialidad',
			content: [
				'El tratamiento de datos personales se rige por la Política de Privacidad vigente.',
				'Las partes se comprometen a usar la información compartida de forma confidencial y conforme a la finalidad del servicio.'
			]
		},
		{
			title: '14. Jurisdicción y resolución de disputas',
			content: [
				'Estas condiciones se interpretan y ejecutan conforme a las leyes de la República del Perú.',
				'Para cualquier controversia, las partes se someten a la competencia de los juzgados de Huancayo, Junín.',
				`Los reclamos formales deben enviarse a ${legalEmail}; Vanchi responderá en un plazo referencial de hasta 5 días hábiles.`
			]
		},
		{
			title: '15. Modificaciones de estas condiciones',
			content: [
				'Vanchi puede actualizar estas condiciones para reflejar cambios legales, operativos o de los servicios que ofrece.',
				`Las versiones nuevas se publican en este sitio. Esta rige desde el ${effectiveFrom}.`,
				'Los acuerdos firmados antes de esa fecha mantienen lo que se pactó en ellos.'
			]
		},
		{
			title: '16. Contacto legal',
			content: [
				`${legalCompany} — RUC: ${legalRuc}.`,
				`Titular: ${legalOwner}.`,
				`Domicilio fiscal: ${legalAddress}.`,
				`Para consultas legales o contractuales puedes escribir a ${legalEmail}.`
			]
		}
	] as const;
</script>

<SEO
	title="Condiciones del Servicio | Vanchi"
	description="Alcance, pagos por hitos, entrega del código, correcciones y mantenimiento opcional. Condiciones de VANCHI CORPORATION E.I.R.L., RUC 20615874591."
	url="https://www.vanchi.pro/condiciones-del-servicio"
/>

<svelte:head>
	<svelte:element this={'script'} type="application/ld+json">
		{termsFaqStructuredDataJson}
	</svelte:element>
</svelte:head>

<main>
	<div class="w-full px-5 lg:px-8">
		<!-- Cabecera del documento -->
		<div class="mx-auto max-w-6xl py-24 lg:py-32">
			<a
				href={resolve('/(main)/precios')}
				class="inline-flex items-center gap-2 font-sans text-sm text-base-content/60 transition-colors hover:text-base-content"
			>
				<ArrowLeft size={14} />
				Volver a Precios
			</a>

			<header class="mt-10 border-b border-base-300 pb-10">
				<h1 class="vanchi-display text-5xl text-base-content lg:text-7xl">
					Condiciones del <span class="text-accent">Servicio</span>
				</h1>
				<p class="mt-6 max-w-2xl font-sans text-sm leading-relaxed text-base-content/60">
					Las reglas con las que Vanchi trabaja con sus clientes: qué incluye un proyecto, cómo se
					paga, cuándo se entrega el código y qué pasa después.
				</p>
				<div
					class="mt-8 flex flex-wrap gap-x-8 gap-y-2 font-sans text-sm tracking-normal text-secondary"
				>
					<span>{legalCompany}</span>
					<span>RUC: {legalRuc}</span>
					<span>v.{documentVersion}</span>
					<span>Vigente: {effectiveFrom}</span>
					<span>Actualizado: {updatedAt}</span>
				</div>
			</header>
		</div>
	</div>

	<!-- Grupo 1: Términos del Servicio -->
	<SectionLayout variant="secondary" label="TÉRMINOS DEL SERVICIO">
		<div class="flex flex-col gap-3">
			{#each sectionsGroup1 as section (section.title)}
				<DataBlock level="compact">
					<h2 class="mb-4 vanchi-eyebrow">{section.title}</h2>
					<div class="space-y-4 font-sans text-sm leading-relaxed text-base-content/80">
						{#each section.content as paragraph (paragraph)}
							<p>{paragraph}</p>
						{/each}
					</div>
				</DataBlock>
			{/each}
		</div>
	</SectionLayout>

	<!-- Grupo 2: Operación y Soporte -->
	<SectionLayout variant="secondary" label="OPERACIÓN Y SOPORTE">
		<div class="flex flex-col gap-3">
			{#each sectionsGroup2 as section (section.title)}
				<DataBlock level="compact">
					<h2 class="mb-4 vanchi-eyebrow">{section.title}</h2>
					<div class="space-y-4 font-sans text-sm leading-relaxed text-base-content/80">
						{#each section.content as paragraph (paragraph)}
							<p>{paragraph}</p>
						{/each}
					</div>
				</DataBlock>
			{/each}
		</div>
	</SectionLayout>

	<!-- Grupo 3: Marco Legal -->
	<SectionLayout variant="secondary" label="MARCO LEGAL">
		<div class="flex flex-col gap-3">
			{#each sectionsGroup3 as section (section.title)}
				<DataBlock level="compact">
					<h2 class="mb-4 vanchi-eyebrow">{section.title}</h2>
					<div class="space-y-4 font-sans text-sm leading-relaxed text-base-content/80">
						{#each section.content as paragraph (paragraph)}
							<p>{paragraph}</p>
						{/each}
					</div>
				</DataBlock>
			{/each}
		</div>
	</SectionLayout>

	<!-- Grupo 4: Preguntas Frecuentes -->
	<SectionLayout variant="secondary" label="PREGUNTAS FRECUENTES">
		<Dropdown items={directQnA.map((item) => ({ title: item.question, content: item.answer }))} />
	</SectionLayout>

	<!-- Footer links -->
	<div class="mx-auto max-w-5xl border-t border-base-300 px-4 py-16">
		<div class="flex flex-wrap justify-center gap-3">
			<CommandAction
				level="ghost"
				label="Ver planes y precios"
				href={resolve('/(main)/precios')}
				icon={ArrowUpRight}
			/>
			<CommandAction
				level="ghost"
				label="Cómo trabajamos"
				href={resolve('/(main)/metodologia')}
				icon={ArrowUpRight}
			/>
			<CommandAction
				level="ghost"
				label="Política de privacidad"
				href={resolve('/(main)/politica-de-privacidad')}
				icon={ArrowUpRight}
			/>
			<CommandAction
				level="ghost"
				label="Eliminación de datos"
				href={resolve('/(main)/eliminacion-de-datos-de-usuario')}
				icon={ArrowUpRight}
			/>
		</div>
	</div>
</main>

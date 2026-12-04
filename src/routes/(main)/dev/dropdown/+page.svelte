<script lang="ts">
	import SectionLayout from '$lib/components/ui/SectionLayout/SectionLayout.svelte';
	import Dropdown from '$lib/components/ui/Dropdown/Dropdown.svelte';
</script>

<svelte:head>
	<title>Dev — Dropdown | Vanchi</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="min-h-screen bg-base-100">
	<div class="mx-auto max-w-5xl px-4 py-8">
		<div class="mb-4 flex items-center gap-2.5">
			<span class="vanchi-agent-dot animate-pulse"></span>
			<span class="vanchi-eyebrow">DEV · DROPDOWN</span>
		</div>
		<p class="mb-12 font-sans text-sm text-base-content/40">
			Componente Dropdown.svelte importado. Acordeon FAQ.
		</p>
	</div>

	<!-- Con SectionLayout (modo recomendado) -->
	<SectionLayout variant="secondary" number="01" label="FAQ">
		<Dropdown
			items={[
				{
					title: 'Como contratar una consultoria?',
					content:
						'Completa el formulario de contacto con los detalles de tu proyecto. Te respondemos en 24 horas con una propuesta.'
				},
				{
					title: 'Cuanto dura un proyecto tipico?',
					content:
						'Depende del alcance. Una automatizacion simple: 2-4 semanas. Un sistema con agentes IA: 4-8 semanas.'
				},
				{
					title: 'Que tecnologias usan?',
					content:
						'SvelteKit, Convex Cloud, TypeScript, Tailwind CSS, DaisyUI. Agentes de IA con Vercel AI Gateway.'
				},
				{
					title: 'Ofrecen soporte post-entrega?',
					content:
						'Si. Todos los proyectos incluyen 30 dias de soporte y documentacion completa del sistema.'
				}
			]}
		/>
	</SectionLayout>

	<!-- Sin bordes completos (solo border-b) -->
	<SectionLayout variant="secondary" number="02" label="DROPDOWN SIN BORDES">
		<div class="rounded vanchi-container p-6">
			<Dropdown
				with_borders={false}
				items={[
					{
						title: 'Requisitos tecnicos',
						content: 'Node.js 18+, Bun runtime, cuenta de Convex Cloud.'
					},
					{
						title: 'Stack recomendado',
						content: 'SvelteKit, Convex, Tailwind CSS, DaisyUI, TypeScript.'
					}
				]}
			/>
		</div>
	</SectionLayout>
</div>

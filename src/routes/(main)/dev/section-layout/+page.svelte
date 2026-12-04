<script lang="ts">
	import SectionLayout from '$lib/components/ui/SectionLayout/SectionLayout.svelte';
	import DataBlock from '$lib/components/ui/DataBlock/DataBlock.svelte';
</script>

<svelte:head>
	<title>Dev — SectionLayout | Vanchi</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="min-h-screen bg-base-100">
	<div class="mx-auto max-w-5xl px-4 py-8">
		<div class="mb-4 flex items-center gap-2.5">
			<span class="vanchi-agent-dot animate-pulse"></span>
			<span class="vanchi-eyebrow">DEV · SECTION LAYOUT</span>
		</div>
		<p class="mb-12 font-sans text-sm text-base-content/40">
			Componente SectionLayout.svelte importado. 2 variantes.
		</p>
	</div>

	<!-- PRIMARY -->
	<SectionLayout
		variant="primary"
		number="01"
		label="EVIDENCIA"
		title="Seis proyectos pagados por clientes reales"
		italic_word="pagados"
		description="Gobierno Regional de Junin, Universidad Roosevelt, Clinica de Salud Ocupacional. Evidencia concreta, no estadisticas infladas."
	>
		<DataBlock level="compact" hover={true}>
			<p class="font-sans text-sm text-secondary">CLIENTE 01</p>
			<p class="mt-1 font-sans text-sm text-base-content">Gobierno Regional de Junin</p>
			<p class="mt-1 font-sans text-sm text-base-content/60">
				Sistema de tramite documentario con IA
			</p>
		</DataBlock>
	</SectionLayout>

	<!-- SECONDARY -->
	<SectionLayout variant="secondary" number="02" label="FAQ">
		<div class="rounded vanchi-container p-6">
			<p class="font-sans text-sm text-base-content/70">
				Modo secondary: una sola columna, sin titulo ni descripcion. Ideal para FAQ, listas,
				contenido continuo.
			</p>
		</div>
	</SectionLayout>
</div>

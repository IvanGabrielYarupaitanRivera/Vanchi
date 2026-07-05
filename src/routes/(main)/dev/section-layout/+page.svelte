<script lang="ts">
	import SectionLayout from '$lib/components/ui/SectionLayout/SectionLayout.svelte';
	import DataBlock from '$lib/components/ui/DataBlock/DataBlock.svelte';
</script>

<svelte:head>
	<title>Dev — SectionLayout | Vanchi</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="min-h-screen bg-base-100">
	<div class="max-w-5xl mx-auto px-4 py-8">
		<div class="flex items-center gap-2.5 mb-4">
			<span class="vanchi-agent-dot animate-pulse"></span>
			<span class="vanchi-eyebrow">DEV // SECTION LAYOUT</span>
		</div>
		<p class="text-sm text-base-content/40 font-sans mb-12">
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
			<p class="font-mono text-xs text-secondary uppercase">CLIENTE 01</p>
			<p class="mt-1 text-sm text-base-content font-sans">Gobierno Regional de Junin</p>
			<p class="mt-1 text-xs text-base-content/60 font-sans">Sistema de tramite documentario con IA</p>
		</DataBlock>
	</SectionLayout>

	<!-- SECONDARY -->
	<SectionLayout variant="secondary" number="02" label="FAQ">
		<div class="vanchi-container p-6 rounded">
			<p class="text-sm text-base-content/70 font-sans">
				Modo secondary: una sola columna, sin titulo ni descripcion. Ideal para FAQ, listas, contenido continuo.
			</p>
		</div>
	</SectionLayout>
</div>

<script lang="ts">
	import DataBlock from '$lib/components/ui/DataBlock/DataBlock.svelte';
</script>

<svelte:head>
	<title>Dev — DataBlock | Vanchi</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="min-h-screen bg-base-100">
	<div class="mx-auto max-w-5xl px-4 py-8">
		<div class="mb-4 flex items-center gap-2.5">
			<span class="vanchi-agent-dot animate-pulse"></span>
			<span class="vanchi-eyebrow">DEV · DATA BLOCK</span>
		</div>
		<p class="mb-12 font-sans text-sm text-base-content/40">
			Componente DataBlock.svelte importado. 3 niveles.
		</p>
	</div>

	<!-- DEFAULT -->
	<section class="border-t border-base-300">
		<div class="mx-auto max-w-5xl px-4 py-8">
			<span class="vanchi-eyebrow">default — p-8 lg:p-10</span>
			<div class="mt-6 grid gap-6 lg:grid-cols-7">
				<div class="lg:col-span-5">
					<DataBlock>
						<h3 class="vanchi-display text-2xl">Card default</h3>
						<p class="mt-2 font-sans text-sm text-base-content/70">
							Fondo bg-base-200, borde 1px base-300. Sin hover.
						</p>
					</DataBlock>
				</div>
				<div class="lg:col-span-5">
					<DataBlock hover={true}>
						<h3 class="vanchi-display text-2xl">Default con hover</h3>
						<p class="mt-2 font-sans text-sm text-base-content/70">
							Levanta 2px y borde se aclara.
						</p>
						<span
							class="mt-3 inline-block font-sans text-sm text-base-content transition-transform duration-200 group-hover:translate-x-1"
							>→ Ir a proyecto</span
						>
					</DataBlock>
				</div>
			</div>
		</div>
	</section>

	<!-- COMPACT -->
	<section class="border-t border-base-300">
		<div class="mx-auto max-w-5xl px-4 py-8">
			<span class="vanchi-eyebrow">compact — p-6 lg:p-8</span>
			<div class="mt-6 grid gap-x-6 gap-y-px sm:grid-cols-2">
				<DataBlock level="compact">
					<p class="font-sans text-sm text-secondary">CLIENTE 01</p>
					<p class="mt-1 font-sans text-sm text-base-content">Gobierno Regional de Junin</p>
					<p class="mt-1 font-sans text-sm text-base-content/60">Tramite documentario con IA</p>
				</DataBlock>
				<DataBlock level="compact" hover={true}>
					<p class="font-sans text-sm text-secondary">CLIENTE 02</p>
					<p class="mt-1 font-sans text-sm text-base-content">Universidad Roosevelt</p>
					<p class="mt-1 font-sans text-sm text-base-content/60">
						Sistema de matricula inteligente
					</p>
					<span
						class="mt-3 inline-block font-sans text-sm text-base-content transition-transform duration-200 group-hover:translate-x-1"
						>→ Ver caso</span
					>
				</DataBlock>
			</div>
		</div>
	</section>

	<!-- ELEVATED -->
	<section class="border-t border-base-300">
		<div class="mx-auto max-w-5xl px-4 py-8">
			<span class="vanchi-eyebrow">elevated — p-8 lg:p-10, bg-neutral (max 1 por pagina)</span>
			<div class="mt-6">
				<DataBlock level="elevated">
					<h3 class="vanchi-display text-2xl">Bloque destacado</h3>
					<p class="mt-2 font-sans text-sm text-base-content/70">
						Fondo bg-neutral. Solo uno por pagina. Para la seccion mas importante.
					</p>
				</DataBlock>
			</div>
		</div>
	</section>

	<!-- SIN PADDING -->
	<section class="border-t border-base-300">
		<div class="mx-auto max-w-5xl px-4 py-8">
			<span class="vanchi-eyebrow">padding={false}</span>
			<div class="mt-6">
				<DataBlock padding={false}>
					<img src="https://picsum.photos/800/300" alt="Imagen de prueba" class="w-full" />
				</DataBlock>
			</div>
		</div>
	</section>
</div>

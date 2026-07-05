<script lang="ts">
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
</script>

<svelte:head>
	<title>Dev — Hero | Vanchi</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="min-h-screen bg-base-100">
	<div class="mx-auto max-w-5xl px-4 py-8">
		<div class="mb-4 flex items-center gap-2.5">
			<span class="vanchi-agent-dot animate-pulse"></span>
			<span class="vanchi-eyebrow">DEV // HERO</span>
		</div>
		<div class="mb-12 flex items-center gap-4">
			<p class="font-sans text-sm text-base-content/40">
				4 niveles del componente Hero.svelte importado.
			</p>
		</div>
	</div>

	<!-- PRIMARY -->
	<section class="border-t border-base-300">
		<Hero
			level="primary"
			title="Primary — Titulo de prueba"
			italic_word="prueba"
			subtitle="Reticula 40x40 + puntos 2px/40px + esquinas secondary en las 4 puntas. SystemStatus arriba."
			action_label="Accion"
			action_onclick={() => {}}
			action_secondary_label="Secundaria"
			action_secondary_onclick={() => {}}
			status_active={true}
		/>
	</section>

	<!-- SECONDARY -->
	<section class="border-t border-base-300">
		<Hero
			level="secondary"
			title="Secondary — Seccion de pagina"
			italic_word="pagina"
			subtitle="Misma reticula, sin SystemStatus, altura py-24 lg:py-40. Soporta children."
			action_label="Accion"
			action_onclick={() => {}}
		/>
	</section>

	<!-- PROFILE -->
	<section class="border-t border-base-300">
		<Hero
			level="profile"
			title="Profile — Ivan Yarupaitan"
			italic_word="Yarupaitan"
			subtitle="Ingeniero de Sistemas. Full-Stack & IA. Huancayo, Peru."
			action_label="LinkedIn"
			action_onclick={() => {}}
			action_secondary_label="Proyectos"
			action_secondary_onclick={() => {}}
			image="https://picsum.photos/400/533"
			image_alt="Ivan"
			image_caption="Ivan // Huancayo, Peru"
		/>
	</section>

	<!-- TERTIARY -->
	<section class="border-t border-base-300">
		<Hero
			level="tertiary"
			title="vanchi.pro / politicas de privacidad"
			subtitle="Ultima revision: Junio 2026"
		/>
	</section>
</div>

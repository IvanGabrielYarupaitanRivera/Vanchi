<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Dev — Laboratorio | Vanchi</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="min-h-screen bg-base-100">
	<div class="mx-auto max-w-5xl px-4 py-16">
		<div class="mb-4 flex items-center gap-2.5">
			<span class="vanchi-agent-dot animate-pulse"></span>
			<span class="vanchi-eyebrow">DEV · LABORATORIO</span>
		</div>
		<p class="mb-12 font-sans text-sm text-base-content/40">
			Seleccioná un componente para ver sus variaciones.
		</p>

		<div class="flex flex-col gap-px">
			<a
				href={resolve('/(main)/dev/heroes')}
				class="border border-base-300 bg-base-200 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-base-content"
			>
				<h2 class="vanchi-display text-3xl font-normal">Hero</h2>
				<p class="mt-2 font-sans text-sm text-base-content/60">
					Primary, secondary, profile, tertiary. 4 niveles con reticula y esquinas L.
				</p>
				<span class="mt-3 inline-block font-sans text-sm text-secondary">/dev/heroes →</span>
			</a>

			<a
				href={resolve('/(main)/dev/system-status')}
				class="border border-base-300 bg-base-200 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-base-content"
			>
				<h2 class="vanchi-display text-3xl font-normal">SystemStatus</h2>
				<p class="mt-2 font-sans text-sm text-base-content/60">
					Active, idle, error. Dot 6px con opacity pulse.
				</p>
				<span class="mt-3 inline-block font-sans text-sm text-secondary">/dev/system-status →</span>
			</a>

			<a
				href={resolve('/(main)/dev/command-action')}
				class="border border-base-300 bg-base-200 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-base-content"
			>
				<h2 class="vanchi-display text-3xl font-normal">CommandAction</h2>
				<p class="mt-2 font-sans text-sm text-base-content/60">
					Primary, outline-primary, ghost, secondary. 4 niveles. Auto-detecta links externos.
				</p>
				<span class="mt-3 inline-block font-sans text-sm text-secondary">/dev/command-action →</span
				>
			</a>

			<a
				href={resolve('/(main)/dev/section-layout')}
				class="border border-base-300 bg-base-200 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-base-content"
			>
				<h2 class="vanchi-display text-3xl font-normal">SectionLayout</h2>
				<p class="mt-2 font-sans text-sm text-base-content/60">
					Primary (grid 5/7) + secondary (1 columna). Eyebrow + dot.
				</p>
				<span class="mt-3 inline-block font-sans text-sm text-secondary">/dev/section-layout →</span
				>
			</a>

			<a
				href={resolve('/(main)/dev/data-block')}
				class="border border-base-300 bg-base-200 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-base-content"
			>
				<h2 class="vanchi-display text-3xl font-normal">DataBlock</h2>
				<p class="mt-2 font-sans text-sm text-base-content/60">
					Default, compact, elevated. Contenedor universal de cards.
				</p>
				<span class="mt-3 inline-block font-sans text-sm text-secondary">/dev/data-block →</span>
			</a>

			<a
				href={resolve('/(main)/dev/dropdown')}
				class="border border-base-300 bg-base-200 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-base-content"
			>
				<h2 class="vanchi-display text-3xl font-normal">Dropdown</h2>
				<p class="mt-2 font-sans text-sm text-base-content/60">
					Acordeon FAQ. Con/sin bordes completos.
				</p>
				<span class="mt-3 inline-block font-sans text-sm text-secondary">/dev/dropdown →</span>
			</a>
		</div>
	</div>
</div>

<script lang="ts">
	/**
	 * @component ServiceDetail.svelte
	 * @description Cuerpo común de las páginas de detalle de servicio:
	 * qué es → cómo trabajamos → (para quién) → casos.
	 */
	import { resolve } from '$app/paths';
	import { ArrowUpRight, Check, Minus } from '@lucide/svelte';

	export interface DetailPoint {
		title: string;
		text: string;
	}

	export interface DetailProject {
		slug: string;
		client: string;
		name: string;
		result: string;
	}

	interface Props {
		intro: {
			label: string;
			title: string;
			accent: string;
			text: string;
			points: readonly DetailPoint[];
		};
		steps: { title: string; accent: string; items: readonly DetailPoint[] };
		fit?: { yes: readonly string[]; no: readonly string[] };
		projects: readonly DetailProject[];
	}

	let { intro, steps, fit, projects }: Props = $props();
</script>

<!-- Qué es -->
<section class="w-full px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16">
		<div class="lg:col-span-5">
			<p class="vanchi-eyebrow">{intro.label}</p>
			<h2
				class="mt-4 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance lg:text-5xl"
			>
				{intro.title} <span class="text-accent">{intro.accent}</span>
			</h2>
			<p class="mt-5 max-w-md text-sm leading-relaxed text-base-content/70 lg:text-base">
				{intro.text}
			</p>
		</div>
		<ul class="flex flex-col gap-3 lg:col-span-7">
			{#each intro.points as point (point.title)}
				<li class="rounded-2xl border border-base-300 bg-base-200 p-6 lg:p-8">
					<h3 class="text-lg font-semibold text-base-content lg:text-xl">{point.title}</h3>
					<p class="mt-2 max-w-[60ch] text-sm leading-relaxed text-base-content/70 lg:text-base">
						{point.text}
					</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- Cómo trabajamos -->
<section class="w-full bg-base-200 px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16">
		<div class="lg:col-span-5">
			<p class="vanchi-eyebrow">Cómo trabajamos</p>
			<h2
				class="mt-4 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance lg:text-5xl"
			>
				{steps.title} <span class="text-accent">{steps.accent}</span>
			</h2>
		</div>
		<ol class="border-t border-base-300 lg:col-span-7">
			{#each steps.items as step, i (step.title)}
				<li class="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-base-300 py-6 lg:py-7">
					<span
						class="font-display text-2xl leading-none font-semibold text-base-content/30 tabular-nums"
						aria-hidden="true">{i + 1}</span
					>
					<div>
						<h3 class="text-lg font-semibold text-base-content lg:text-xl">{step.title}</h3>
						<p class="mt-2 max-w-[56ch] text-sm leading-relaxed text-base-content/70 lg:text-base">
							{step.text}
						</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

{#if fit}
	<!-- Para quién -->
	<section class="w-full px-5 py-20 lg:px-8 lg:py-28">
		<div class="mx-auto max-w-6xl">
			<p class="vanchi-eyebrow">¿Es para ti?</p>
			<div class="mt-8 grid gap-3 lg:grid-cols-12">
				<div class="rounded-2xl border border-base-300 bg-base-200 p-6 lg:col-span-7 lg:p-8">
					<h3 class="text-lg font-semibold text-base-content lg:text-xl">Te conviene si…</h3>
					<ul class="mt-5 flex flex-col gap-3">
						{#each fit.yes as item (item)}
							<li
								class="flex items-start gap-3 text-sm leading-relaxed text-base-content/80 lg:text-base"
							>
								<Check
									class="mt-0.5 h-5 w-5 shrink-0 text-secondary"
									strokeWidth={1.5}
									aria-hidden="true"
								/>
								{item}
							</li>
						{/each}
					</ul>
				</div>
				<div class="rounded-2xl border border-base-300 p-6 lg:col-span-5 lg:p-8">
					<h3 class="text-lg font-semibold text-base-content lg:text-xl">
						Mejor ve directo a implementar si…
					</h3>
					<ul class="mt-5 flex flex-col gap-3">
						{#each fit.no as item (item)}
							<li
								class="flex items-start gap-3 text-sm leading-relaxed text-base-content/70 lg:text-base"
							>
								<Minus
									class="mt-0.5 h-5 w-5 shrink-0 text-secondary"
									strokeWidth={1.5}
									aria-hidden="true"
								/>
								{item}
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>
	</section>
{/if}

<!-- Casos -->
<section class="w-full px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-6xl">
		<p class="vanchi-eyebrow">Proyectos relacionados</p>
		<ul class="mt-8 border-t border-base-300">
			{#each projects as project (project.slug)}
				<li class="border-b border-base-300">
					<a
						href={resolve('/(main)/proyectos/[projectId]', { projectId: project.slug })}
						class="group grid gap-3 py-7 lg:grid-cols-12 lg:gap-10"
					>
						<div class="lg:col-span-5">
							<p class="text-sm text-secondary">{project.client}</p>
							<h3
								class="mt-1 font-display text-xl leading-snug font-semibold tracking-[-0.01em] text-base-content lg:text-2xl"
							>
								{project.name}
							</h3>
						</div>
						<div class="flex items-start justify-between gap-6 lg:col-span-7">
							<p class="max-w-[60ch] text-sm leading-relaxed text-base-content/70 lg:text-base">
								{project.result}
							</p>
							<ArrowUpRight
								class="mt-1 h-5 w-5 shrink-0 text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-base-content"
								strokeWidth={1.5}
								aria-hidden="true"
							/>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

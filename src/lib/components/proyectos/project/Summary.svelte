<script lang="ts">
	/**
	 * @component Summary.svelte
	 * @description "En 30 segundos": reto, solución y resultado en una frase cada uno, para
	 * quien no va a leer el caso completo. Toma la primera oración de cada sección, así no
	 * hace falta escribir un resumen aparte en los datos.
	 */
	import type { CaseStudy } from '$lib/types/project';

	let { project }: { project: CaseStudy } = $props();

	/** Primera oración de un texto (hasta el primer punto seguido de espacio o fin). */
	function firstSentence(text: string): string {
		return text.match(/^.*?[.!?](?=\s|$)/s)?.[0] ?? text;
	}

	const metric = $derived(project.results.metrics[0]);
	const items = $derived([
		{ label: 'El reto', text: firstSentence(project.context.problem) },
		{ label: 'La solución', text: firstSentence(project.solution.concept) },
		{
			label: 'El resultado',
			text: metric ? `${metric.value} · ${metric.label}` : firstSentence(project.results.feedback)
		}
	]);
</script>

<section class="w-full px-5 pt-12 pb-4 lg:px-8 lg:pt-20 lg:pb-8" aria-labelledby="resumen-title">
	<div class="mx-auto max-w-6xl">
		<h2 id="resumen-title" class="text-sm font-medium text-secondary">En 30 segundos</h2>
		<dl class="mt-5 grid gap-3 lg:grid-cols-3">
			{#each items as item (item.label)}
				<div class="rounded-2xl bg-base-200 p-6 lg:p-7">
					<dt class="text-sm text-secondary">{item.label}</dt>
					<dd
						class="mt-3 font-display text-lg leading-snug font-medium tracking-[-0.01em] text-base-content lg:text-xl"
					>
						{item.text}
					</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>

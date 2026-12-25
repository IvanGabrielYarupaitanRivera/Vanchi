<script lang="ts">
	/**
	 * @component CaseFinder.svelte
	 * @description Tres preguntas que dicen si el proyecto es simple o a medida y arman el mensaje
	 * de WhatsApp. Nada se envía: la persona revisa el mensaje y lo manda.
	 * Regla (POSICIONAMIENTO): simple = un problema y, como mucho, una integración.
	 */
	import { ArrowRight } from '@lucide/svelte';
	import { whatsappUrlWith } from '$lib/constants/contact';
	import piece from '$lib/assets/images/site/precio-pieza.avif';
	import puzzle from '$lib/assets/images/site/precio-rompecabezas.avif';

	type QuestionId = 'tareas' | 'conexiones' | 'ia';

	interface Option {
		value: string;
		label: string;
		/** Cómo se dice en el mensaje. */
		message: string;
		/** La respuesta lo vuelve un proyecto a medida. */
		custom?: boolean;
	}

	const questions: { id: QuestionId; title: string; options: Option[] }[] = [
		{
			id: 'tareas',
			title: '¿Cuántas tareas?',
			options: [
				{ value: 'una', label: 'Una', message: 'Quiero resolver una tarea' },
				{ value: 'varias', label: 'Varias', message: 'Quiero resolver varias tareas', custom: true }
			]
		},
		{
			id: 'conexiones',
			title: '¿Se conecta con otras herramientas?',
			options: [
				{ value: 'ninguna', label: 'No', message: 'sin conexión con otras herramientas' },
				{ value: 'una', label: 'Con una', message: 'con conexión a una herramienta que ya uso' },
				{
					value: 'varias',
					label: 'Con varias',
					message: 'con conexión a varias herramientas que ya uso',
					custom: true
				}
			]
		},
		{
			id: 'ia',
			title: '¿Con asistente de IA?',
			options: [
				{ value: 'no', label: 'No', message: 'sin asistente de IA' },
				{ value: 'si', label: 'Sí', message: 'con un asistente de IA', custom: true },
				{ value: 'nose', label: 'No sé', message: 'todavía no sé si necesito IA' }
			]
		}
	];

	let answers = $state<Record<QuestionId, string>>({
		tareas: 'una',
		conexiones: 'ninguna',
		ia: 'no'
	});

	const chosen = $derived(
		questions.map((q) => q.options.find((o) => o.value === answers[q.id]) ?? q.options[0])
	);
	const simple = $derived(!chosen.some((o) => o.custom));

	const message = $derived(
		`Hola, Vanchi. ${chosen[0].message}, ${chosen[1].message} y ${chosen[2].message}. ¿Conversamos?`
	);
</script>

<section
	id="tu-caso"
	class="w-full scroll-mt-20 bg-base-200 px-5 py-20 lg:px-8 lg:py-28"
	aria-labelledby="tu-caso-titulo"
>
	<div class="mx-auto max-w-6xl">
		<h2
			id="tu-caso-titulo"
			class="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance text-base-content lg:text-5xl"
		>
			¿Cuál es <span class="text-accent">el tuyo?</span>
		</h2>

		<div class="mt-8 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-center lg:gap-12">
			<div class="space-y-8 lg:col-span-7 lg:space-y-10">
				{#each questions as question (question.id)}
					<fieldset>
						<legend class="text-base font-semibold text-base-content lg:text-xl">
							{question.title}
						</legend>
						<div class="mt-3 flex flex-wrap gap-2 lg:mt-4">
							{#each question.options as option (option.value)}
								<label
									class="inline-flex h-12 cursor-pointer items-center rounded-full border border-base-400 px-5 text-sm font-medium text-base-content transition-colors duration-200 hover:border-base-content has-checked:border-base-content has-checked:bg-base-content has-checked:text-base-100 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-base-content lg:px-6 lg:text-base"
								>
									<input
										type="radio"
										name={question.id}
										value={option.value}
										bind:group={answers[question.id]}
										class="sr-only"
									/>
									{option.label}
								</label>
							{/each}
						</div>
					</fieldset>
				{/each}
			</div>

			<div
				class="flex flex-col rounded-2xl border border-base-300 bg-base-100 p-6 lg:col-span-5 lg:p-8"
			>
				<img
					src={simple ? piece : puzzle}
					alt=""
					width="560"
					height="449"
					class="mx-auto h-32 w-auto lg:h-44"
				/>
				<div class="mt-6" aria-live="polite">
					<p class="text-sm text-secondary lg:text-base">
						{simple ? 'Proyecto simple' : 'Proyecto a medida'}
					</p>
					<p
						class="mt-2 font-display text-4xl leading-none font-semibold tracking-[-0.035em] whitespace-nowrap text-base-content tabular-nums lg:text-[2.75rem]"
					>
						{simple ? 'Desde S/ 1,000' : 'Se cotiza'}
					</p>
					<p class="mt-2 text-sm text-secondary lg:text-base">
						{simple ? 'IGV incluido' : 'Según tu caso'}
					</p>
				</div>
				<a
					href={whatsappUrlWith(message)}
					target="_blank"
					rel="external noopener noreferrer"
					class="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-base-content bg-base-content px-7 text-sm font-medium whitespace-nowrap text-base-100 transition-all duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content motion-reduce:transition-none"
				>
					Seguir por WhatsApp
					<ArrowRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
				</a>
				<p class="mt-3 text-center text-sm text-secondary">Tu mensaje ya va escrito.</p>
			</div>
		</div>
	</div>
</section>

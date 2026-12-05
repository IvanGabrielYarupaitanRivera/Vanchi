<script lang="ts">
	/**
	 * @component HowItWorks.svelte
	 * @description "Cómo trabajamos" con escena fija (escritorio): al bajar, el paso que cruza
	 * el centro de la pantalla se activa y la mini interfaz de la derecha cambia a ese paso.
	 * En móvil cada paso trae su propia mini interfaz, que se anima al llegar al centro.
	 */
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';
	import StepScene from './StepScene.svelte';

	const steps = [
		{
			title: 'Elegimos el puesto',
			text: 'Conversamos sobre tu operación y escogemos una tarea concreta que hoy le quita horas a tu equipo.'
		},
		{
			title: 'Le enseñamos tu empresa',
			text: 'Cargamos tus documentos, procesos y forma de hablar. Lo probamos con casos reales antes de abrirlo.'
		},
		{
			title: 'Empieza a trabajar, con supervisión',
			text: 'Atiende por WhatsApp, por tu web o dentro de tus sistemas. Tu equipo revisa, corrige y decide.'
		}
	] as const;

	let active = $state(0);
	let isDesktop = $state(false);
	let stepEls: HTMLLIElement[] = $state([]);

	$effect(() => {
		const media = window.matchMedia('(min-width: 1024px)');
		const sync = () => (isDesktop = media.matches);
		sync();
		media.addEventListener('change', sync);

		// Activo = el paso que cruza la línea central de la pantalla.
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) active = Number((entry.target as HTMLElement).dataset.index);
				}
			},
			{ rootMargin: '-50% 0px -50% 0px' }
		);
		stepEls.forEach((el) => el && observer.observe(el));

		return () => {
			media.removeEventListener('change', sync);
			observer.disconnect();
		};
	});
</script>

<section class="w-full px-5 py-24 lg:px-8 lg:py-32">
	<div class="mx-auto max-w-6xl">
		<div class="max-w-2xl">
			<p class="vanchi-eyebrow">Cómo trabajamos</p>
			<h2
				class="mt-4 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance lg:text-5xl"
			>
				De la primera charla a su <span class="text-accent">primer día</span> de trabajo
			</h2>
		</div>

		<div class="mt-12 grid gap-10 lg:mt-8 lg:grid-cols-12 lg:gap-16">
			<!-- Pasos -->
			<ol class="lg:col-span-5">
				{#each steps as step, i (step.title)}
					{@const isActive = i === active}
					<li
						bind:this={stepEls[i]}
						data-index={i}
						class="border-t border-base-300 py-8 last:border-b lg:flex lg:min-h-[60vh] lg:flex-col lg:justify-center lg:border-0 lg:py-0 lg:last:border-0"
					>
						<div
							class="grid grid-cols-[2.5rem_1fr] gap-4 transition-opacity duration-300 {isActive
								? 'lg:opacity-100'
								: 'lg:opacity-35'}"
						>
							<span
								class="font-display text-2xl leading-none font-semibold tabular-nums transition-colors duration-300 {isActive
									? 'text-accent'
									: 'text-base-content/30'}"
								aria-hidden="true">{i + 1}</span
							>
							<div>
								<h3 class="text-lg font-semibold text-base-content lg:text-2xl">{step.title}</h3>
								<p
									class="mt-2 max-w-[44ch] text-sm leading-relaxed text-base-content/70 lg:text-base"
								>
									{step.text}
								</p>
							</div>
						</div>

						<!-- Móvil: la mini interfaz de este paso -->
						<div class="mt-6 rounded-2xl bg-base-200 p-3 lg:hidden">
							<StepScene step={(i + 1) as 1 | 2 | 3} active={!isDesktop && isActive} />
						</div>
					</li>
				{/each}
			</ol>

			<!-- Escritorio: escena fija que cambia con el paso activo -->
			<div class="hidden lg:col-span-7 lg:block">
				<div class="sticky top-[calc(50vh-17rem)]">
					<div
						class="relative overflow-hidden rounded-2xl border border-base-300 bg-base-200 p-10"
					>
						<!-- Textura de puntos solo en los bordes del escenario -->
						<div
							class="pointer-events-none absolute inset-0 vanchi-dot-grid mask-[radial-gradient(closest-side,transparent_60%,black)]"
							aria-hidden="true"
						></div>

						<div class="relative flex items-center justify-between">
							<p class="text-sm text-secondary">Paso {active + 1} de {steps.length}</p>
							<div class="flex gap-1.5" aria-hidden="true">
								{#each steps as step, i (step.title)}
									<span
										class="h-1 w-8 rounded-full transition-colors duration-300 {i <= active
											? 'bg-base-content'
											: 'bg-base-300'}"
									></span>
								{/each}
							</div>
						</div>

						<div class="relative mx-auto mt-8 max-w-md">
							{#key active}
								<StepScene step={(active + 1) as 1 | 2 | 3} active={isDesktop} />
							{/key}
						</div>
					</div>
				</div>
			</div>
		</div>

		<a
			href={resolve('/(main)/metodologia')}
			class="mt-10 inline-flex items-center gap-2 text-sm font-medium text-base-content underline-offset-4 hover:underline lg:mt-4 lg:text-base"
		>
			Conoce el método completo
			<ArrowRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
		</a>
	</div>
</section>

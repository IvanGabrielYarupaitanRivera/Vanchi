<script lang="ts">
	/**
	 * @component EncapCase.svelte
	 * @description "Un caso a fondo" en banda oscura, pensado para verse de un vistazo (cabe en
	 * una pantalla): a la izquierda título, los dos puestos de ENCAP y el enlace al caso; a la
	 * derecha el teléfono con una tarjeta flotante sincronizada (tablero de ventas o lo que sabe
	 * el tutor). El detalle vive en el caso completo. Sin cifras: no están medidas.
	 */
	import { resolve } from '$app/paths';
	import { ArrowRight, GraduationCap, MessageCircle, Plus } from '@lucide/svelte';
	import { fade, fly } from 'svelte/transition';
	import EncapSalesScene from './EncapSalesScene.svelte';
	import TutorScene from './TutorScene.svelte';
	import encapLogo from '$lib/assets/icons/logos/encap.svg';
	import halftone from '$lib/assets/images/site/caso-halftone.avif';

	const roles = [
		{ id: 'ventas', icon: MessageCircle, name: 'Ventas por WhatsApp', short: 'Ventas' },
		{ id: 'tutor', icon: GraduationCap, name: 'Tutor virtual', short: 'Tutor' }
	] as const;

	const STAGES = ['Nuevo', 'Calificando', 'Interesado', 'Cotizando', 'Por cerrar', 'Venta cerrada'];

	/** Lo que sabe el tutor: los tipos son los reales del panel; los títulos, de ejemplo. */
	const knowledge = [
		{ title: 'Módulo 1 · Tipos de IA', kind: 'Académico', used: true },
		{ title: 'Módulo 2 · Prompt Engineering', kind: 'Académico' },
		{ title: 'Certificado con código QR', kind: 'Institucional' },
		{ title: 'Cómo entrar al aula virtual', kind: 'Soporte' }
	];

	let selected = $state(0);
	/** Arranca con la conversación empezada (igual que START en EncapSalesScene). */
	let phase = $state(6);
	let tutorPhase = $state(0);
	let inView = $state(false);
	let stageEl: HTMLDivElement | undefined = $state();
	let tabEls: HTMLButtonElement[] = $state([]);

	/** La etapa del tablero la decide el sistema según lo que pasa en el chat, no la IA. */
	const stage = $derived(
		phase >= 12 ? 5 : phase >= 7 ? 4 : phase >= 6 ? 3 : phase >= 4 ? 2 : phase >= 3 ? 1 : 0
	);

	$effect(() => {
		if (!stageEl) return;
		const observer = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), {
			threshold: 0.25
		});
		observer.observe(stageEl);
		return () => observer.disconnect();
	});

	function onTabKey(event: KeyboardEvent) {
		if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
		event.preventDefault();
		selected = (selected + 1) % roles.length;
		tabEls[selected]?.focus();
	}

	/** Tarjeta flotante sobre el borde del teléfono (solo desktop). */
	const floatCard = 'rounded-2xl bg-base-content/85 p-4 ring-1 ring-base-100/15 backdrop-blur-xl';
</script>

<section class="w-full px-3 py-3 lg:px-4 lg:py-4">
	<div
		data-header="dark"
		class="relative overflow-hidden rounded-4xl bg-base-content px-5 py-12 text-base-100 lg:px-12 lg:py-14"
	>
		<!-- Halftone: brota desde abajo, detrás de la escena. `screen` vuelve invisible el negro. -->
		<img
			src={halftone}
			alt=""
			aria-hidden="true"
			loading="lazy"
			class="pointer-events-none absolute bottom-0 left-1/2 w-[160%] max-w-none -translate-x-1/2 mask-t-from-40% opacity-10 mix-blend-screen lg:w-[110%]"
		/>

		<div class="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
			<!-- Izquierda: título, puestos y enlace al caso -->
			<div class="lg:col-span-5">
				<p class="flex items-center gap-3 text-sm text-base-100/60">
					<img src={encapLogo} alt="" class="h-6 w-auto" />
					Un caso a fondo · ENCAP
				</p>
				<h2
					class="mt-4 font-display text-3xl leading-[1.05] font-semibold tracking-[-0.025em] text-balance lg:text-5xl"
				>
					Una escuela, dos puestos: <span class="text-base-100/45">vender y enseñar.</span>
				</h2>

				<div
					role="tablist"
					aria-label="Puestos implementados en ENCAP"
					class="mt-8 grid grid-cols-2 gap-2 lg:mt-10 lg:grid-cols-1"
				>
					{#each roles as item, i (item.id)}
						{@const Icon = item.icon}
						{@const isOn = i === selected}
						<button
							bind:this={tabEls[i]}
							type="button"
							role="tab"
							id="encap-tab-{item.id}"
							aria-selected={isOn}
							aria-controls="encap-panel"
							tabindex={isOn ? 0 : -1}
							onclick={() => (selected = i)}
							onkeydown={onTabKey}
							class="flex items-center gap-3 rounded-2xl border p-2.5 text-left text-sm font-medium transition-colors duration-200 lg:p-3 lg:text-base {isOn
								? 'border-base-100/30 bg-base-100/10 text-base-100'
								: 'border-base-100/10 text-base-100/60 hover:border-base-100/20'}"
						>
							<span
								class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 {isOn
									? 'bg-base-100 text-base-content'
									: 'bg-base-100/10'}"
							>
								<Icon class="h-4.5 w-4.5" strokeWidth={1.75} />
							</span>
							<span class="lg:hidden">{item.short}</span>
							<span class="hidden lg:inline">{item.name}</span>
						</button>
					{/each}
				</div>

				<div class="mt-10 hidden items-center gap-4 lg:flex">
					<a
						href={resolve('/(main)/proyectos/[projectId]', { projectId: 'encap' })}
						class="inline-flex h-12 items-center gap-2 rounded-full bg-base-100 px-6 text-base font-medium text-base-content transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none"
					>
						Ver el caso completo
						<ArrowRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
					</a>
					<span class="text-xs text-base-100/40">
						{selected === 0 ? 'Recreación con precios reales' : 'Réplica del widget real'}
					</span>
				</div>
			</div>

			<!-- Derecha: teléfono + tarjeta flotante sincronizada -->
			<div
				bind:this={stageEl}
				id="encap-panel"
				role="tabpanel"
				aria-labelledby="encap-tab-{roles[selected].id}"
				class="lg:col-span-7"
			>
				{#key selected}
					<div class="relative flex items-center justify-center lg:justify-start lg:pl-6">
						<div
							class="w-full max-w-[20rem] shrink-0"
							in:fly={{ y: 24, duration: 450, opacity: 0 }}
						>
							{#if selected === 0}
								<EncapSalesScene active={inView} bind:phase />
							{:else}
								<TutorScene active={inView} bind:phase={tutorPhase} />
							{/if}
						</div>

						<div
							class="relative z-10 ml-8 hidden w-68 shrink-0 lg:block"
							in:fly={{ x: 16, duration: 450, delay: 150, opacity: 0 }}
							aria-hidden="true"
						>
							{#if selected === 0}
								<!-- Tablero de ventas: la tarjeta de Carla baja por las etapas -->
								<div class={floatCard}>
									<div class="flex items-center justify-between text-xs">
										<span class="font-medium text-base-100">Tablero de ventas</span>
										<span class="flex items-center gap-1.5 text-base-100/45">
											<span class="h-1.5 w-1.5 rounded-full bg-accent"></span>
											en vivo
										</span>
									</div>
									<div class="relative mt-3">
										{#each STAGES as name, i (name)}
											<div
												class="flex h-10 items-center border-t border-base-100/[0.07] text-xs first:border-0 {i ===
												stage
													? 'text-base-100'
													: 'text-base-100/40'}"
											>
												{name}
											</div>
										{/each}
										<div
											class="absolute top-0 right-0 flex h-10 items-center transition-transform duration-500 ease-out motion-reduce:transition-none"
											style:transform="translateY({stage * 2.5}rem)"
										>
											<span
												class="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors duration-300 {stage ===
												5
													? 'bg-accent text-base-100'
													: 'bg-base-100 text-base-content'}"
											>
												<span
													class="flex h-5 w-5 items-center justify-center rounded-full bg-base-content text-[10px] text-base-100"
													>C</span
												>
												Carla · IA
											</span>
										</div>
									</div>
								</div>
							{:else}
								<!-- Lo que sabe el tutor: se enciende el tema que consulta -->
								<div class={floatCard}>
									<div class="flex items-center justify-between text-xs">
										<span class="font-medium text-base-100">Lo que sabe el tutor</span>
										<span class="text-base-100/45">{knowledge.length} temas</span>
									</div>
									<ul class="mt-3 flex flex-col gap-1.5">
										{#each knowledge as item (item.title)}
											{@const lit = item.used && tutorPhase >= 3}
											<li
												class="rounded-lg border px-3 py-2 transition-colors duration-300 {lit
													? 'border-base-100/40 bg-base-100/10'
													: 'border-base-100/[0.07]'}"
											>
												<p class="text-xs {lit ? 'text-base-100' : 'text-base-100/60'}">
													{item.title}
												</p>
												<p class="mt-0.5 flex items-center gap-1.5 text-[10.5px] text-base-100/40">
													{item.kind}
													{#if lit}
														<span class="text-accent" in:fade>· consultado ahora</span>
													{/if}
												</p>
											</li>
										{/each}
									</ul>
									<p
										class="mt-3 flex items-center gap-2 rounded-lg border border-dashed border-base-100/15 px-3 py-2 text-xs text-base-100/50"
									>
										<Plus class="h-3.5 w-3.5" strokeWidth={2} />
										Agregar conocimiento
									</p>
								</div>
							{/if}
						</div>
					</div>
				{/key}
			</div>

			<!-- Móvil: enlace al caso debajo del teléfono -->
			<a
				href={resolve('/(main)/proyectos/[projectId]', { projectId: 'encap' })}
				class="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-base-100 px-6 text-sm font-medium text-base-content lg:hidden"
			>
				Ver el caso completo
				<ArrowRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
			</a>
		</div>
	</div>
</section>

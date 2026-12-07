<script lang="ts">
	/**
	 * @component StepScene.svelte
	 * @description Mini interfaz animada para cada paso de "Cómo trabajamos".
	 * Ilustrativa (no es la pantalla de un cliente): muestra qué pasa en cada paso.
	 * 1 · Ficha del puesto que se completa · 2 · Documentos que se cargan ·
	 * 3 · Chat con aprobación humana. Corre en bucle mientras `active` es true.
	 */
	import {
		Check,
		Clock,
		FileSpreadsheet,
		FileText,
		MessageCircle,
		ShieldCheck
	} from '@lucide/svelte';

	interface Props {
		step: 1 | 2 | 3;
		active?: boolean;
	}

	let { step, active = false }: Props = $props();

	/** Momento (ms) en que se alcanza cada fase; luego se mantiene y vuelve a empezar. */
	const TIMELINES: Record<1 | 2 | 3, number[]> = {
		1: [200, 1700, 2100, 2500, 2900, 3300, 3700, 4300],
		2: [300, 1200, 2100, 3000, 3900, 4600],
		3: [300, 1100, 2300, 3500, 4300, 5300, 6000, 7600]
	};
	const HOLD_MS = 3200;

	let phase = $state(0);
	let typed = $state(0);

	const role = 'Asistente de atención al cliente';

	$effect(() => {
		const timeline = TIMELINES[step];
		const timers: ReturnType<typeof setTimeout>[] = [];
		let typing: ReturnType<typeof setInterval> | undefined;

		if (!active) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			phase = timeline.length;
			typed = role.length;
			return;
		}

		const run = () => {
			phase = 0;
			typed = 0;
			timeline.forEach((at, i) => timers.push(setTimeout(() => (phase = i + 1), at)));
			if (step === 1) {
				timers.push(
					setTimeout(() => {
						clearInterval(typing);
						typing = setInterval(() => {
							typed = Math.min(role.length, typed + 1);
							if (typed === role.length) clearInterval(typing);
						}, 42);
					}, timeline[0])
				);
			}
			timers.push(setTimeout(run, timeline[timeline.length - 1] + HOLD_MS));
		};
		run();

		return () => {
			timers.forEach(clearTimeout);
			clearInterval(typing);
		};
	});

	/** Clases de aparición: visible desde la fase `n`. */
	const show = (n: number) =>
		phase >= n ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-1.5 opacity-0';

	const tasks = [
		'Responder consultas por WhatsApp',
		'Enviar precios, requisitos y horarios',
		'Pasar a tu equipo los casos delicados'
	];

	const files = [
		{ name: 'Lista de precios 2026.pdf', icon: FileText },
		{ name: 'Procesos de atención.docx', icon: FileText },
		{ name: 'Preguntas frecuentes.xlsx', icon: FileSpreadsheet },
		{ name: 'Chats de WhatsApp', icon: MessageCircle }
	];

	const reveal = 'transition-all duration-300 ease-out motion-reduce:transition-none';
</script>

<div
	class="relative w-full overflow-hidden rounded-2xl border border-base-300 bg-base-100 text-sm"
	aria-hidden="true"
>
	{#if step === 1}
		<!-- Paso 1 · Ficha del puesto -->
		<div class="flex items-center justify-between border-b border-base-300 px-5 py-3.5">
			<p class="font-medium text-base-content">Nuevo puesto</p>
			<span
				class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors duration-300 {phase >=
				8
					? 'bg-accent text-base-100'
					: 'bg-base-200 text-secondary'}"
			>
				{#if phase >= 8}
					<Check class="h-3 w-3" strokeWidth={2.5} />
					Puesto definido
				{:else}
					Borrador
				{/if}
			</span>
		</div>
		<div class="flex flex-col gap-5 p-5">
			<div>
				<p class="text-xs text-secondary">Puesto</p>
				<p
					class="mt-1.5 flex h-10 items-center rounded-lg border border-base-300 bg-base-200 px-3 font-medium text-base-content"
				>
					{role.slice(0, typed)}
					{#if typed < role.length}
						<span class="ml-px inline-block h-4 w-px animate-pulse bg-base-content"></span>
					{/if}
				</p>
			</div>
			<div>
				<p class="text-xs text-secondary">Tareas</p>
				<ul class="mt-2 flex flex-col gap-2">
					{#each tasks as task, i (task)}
						{@const checked = phase >= 3 + i * 2}
						<li
							class="flex items-center gap-3 rounded-lg border border-base-300 px-3 py-2.5 {reveal} {show(
								2 + i * 2
							)}"
						>
							<span
								class="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-200 {checked
									? 'border-accent bg-accent text-base-100'
									: 'border-base-300'}"
							>
								{#if checked}<Check class="h-3.5 w-3.5" strokeWidth={2.5} />{/if}
							</span>
							<span class="text-base-content/80">{task}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	{:else if step === 2}
		<!-- Paso 2 · Base de conocimiento -->
		<div class="flex items-center justify-between border-b border-base-300 px-5 py-3.5">
			<p class="font-medium text-base-content">Lo que sabe de tu empresa</p>
			<span class="text-xs text-secondary tabular-nums">
				{Math.max(0, Math.min(files.length, phase - 1))}/{files.length} documentos
			</span>
		</div>
		<ul class="flex flex-col gap-2 p-5">
			{#each files as file, i (file.name)}
				{@const done = phase >= i + 2}
				{@const Icon = file.icon}
				<li class="rounded-lg border border-base-300 px-3 py-2.5 {reveal} {show(i + 1)}">
					<div class="flex items-center gap-3">
						<Icon class="h-4 w-4 shrink-0 text-secondary" strokeWidth={1.75} />
						<span class="flex-1 truncate text-base-content/80">{file.name}</span>
						<span
							class="flex h-4 w-4 items-center justify-center rounded-full transition-colors duration-200 {done
								? 'bg-accent text-base-100'
								: 'bg-transparent'}"
						>
							{#if done}<Check class="h-2.5 w-2.5" strokeWidth={3} />{/if}
						</span>
					</div>
					<div class="mt-2 h-1 overflow-hidden rounded-full bg-base-200">
						<div
							class="h-full rounded-full bg-base-content transition-[width] duration-700 ease-out motion-reduce:transition-none"
							style:width={phase >= i + 1 ? '100%' : '0%'}
						></div>
					</div>
				</li>
			{/each}
			<li
				class="mt-1 flex items-center gap-2 rounded-lg bg-base-200 px-3 py-2.5 text-base-content {reveal} {show(
					6
				)}"
			>
				<ShieldCheck class="h-4 w-4 text-accent" strokeWidth={1.75} />
				Probado con casos reales de tu equipo
			</li>
		</ul>
	{:else}
		<!-- Paso 3 · Atiende, y tu equipo decide -->
		<div class="flex items-center gap-3 border-b border-base-300 px-5 py-3.5">
			<span
				class="flex h-8 w-8 items-center justify-center rounded-full bg-base-content text-base-100"
			>
				<MessageCircle class="h-4 w-4" strokeWidth={1.75} />
			</span>
			<div class="leading-tight">
				<p class="font-medium text-base-content">Asistente de tu empresa</p>
				<p class="mt-0.5 flex items-center gap-1.5 text-xs text-secondary">
					<span class="h-1.5 w-1.5 rounded-full bg-accent"></span>
					En línea · WhatsApp
				</p>
			</div>
		</div>
		<div class="flex min-h-76 flex-col gap-2.5 bg-base-200 p-4">
			<p
				class="max-w-[80%] self-end rounded-2xl rounded-br-md bg-base-content px-3.5 py-2 text-base-100 {reveal} {show(
					1
				)}"
			>
				Hola, ¿cuánto cuesta la matrícula y hasta cuándo puedo pagar?
			</p>

			{#if phase === 2 || phase === 5}
				<p class="flex w-14 gap-1 self-start rounded-2xl rounded-bl-md bg-base-100 px-3.5 py-3">
					{#each [0, 1, 2] as d (d)}
						<span
							class="h-1.5 w-1.5 animate-bounce rounded-full bg-secondary"
							style:animation-delay="{d * 120}ms"
						></span>
					{/each}
				</p>
			{/if}

			<p
				class="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-base-100 px-3.5 py-2 text-base-content {reveal} {show(
					3
				)} {phase < 3 ? 'hidden' : ''}"
			>
				La matrícula cuesta S/ 350 y puedes pagarla hasta el 15 de marzo. ¿Te envío el cronograma?
			</p>
			<p
				class="max-w-[80%] self-end rounded-2xl rounded-br-md bg-base-content px-3.5 py-2 text-base-100 {reveal} {show(
					4
				)} {phase < 4 ? 'hidden' : ''}"
			>
				¿Me pueden hacer un descuento por hermanos?
			</p>
			<p
				class="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-base-100 px-3.5 py-2 text-base-content {reveal} {show(
					6
				)} {phase < 6 ? 'hidden' : ''}"
			>
				Eso lo decide el equipo. Ya les pasé tu caso y te confirmo en breve.
			</p>
			<p
				class="mt-1 inline-flex items-center gap-1.5 self-center rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-300 {reveal} {show(
					7
				)} {phase < 7 ? 'hidden' : ''} {phase >= 8
					? 'border-accent bg-accent text-base-100'
					: 'border-base-300 bg-base-100 text-secondary'}"
			>
				{#if phase >= 8}
					<Check class="h-3 w-3" strokeWidth={2.5} />
					Aprobado por Ana · Administración
				{:else}
					<Clock class="h-3 w-3" strokeWidth={2} />
					Esperando aprobación de Ana
				{/if}
			</p>
		</div>
	{/if}
</div>

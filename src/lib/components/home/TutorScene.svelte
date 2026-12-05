<script lang="ts">
	/**
	 * @component TutorScene.svelte
	 * @description Réplica animada del widget "Tutor ENCAP" (encap-tutor-monorepo,
	 * apps/widget/chat): misma cabecera "Chat ENCAP", bienvenida con logo y preguntas
	 * sugeridas reales, burbujas con avatar, esqueleto "Tutor ENCAP está pensando..." y
	 * respuesta que llega palabra por palabra (el widget real hace streaming).
	 * La pregunta y la respuesta son ilustrativas. Expone `phase` (bindable).
	 *
	 * Excepción de paleta: los grises del tema "corporate" del widget van literales para que
	 * se vea igual que el producto real; solo viven dentro de esta ventana.
	 */
	import { ArrowRight, Copy, Menu } from '@lucide/svelte';
	import { fade, fly } from 'svelte/transition';
	import PhoneFrame from './PhoneFrame.svelte';
	import logo from '$lib/assets/images/projects/encap/tutor-logo-horizontal.webp';
	import avatar from '$lib/assets/images/projects/encap/tutor-avatar.webp';

	interface Props {
		active?: boolean;
		phase?: number;
	}

	let { active = false, phase = $bindable(0) }: Props = $props();

	const QUESTION = '¿Qué diferencia hay entre la IA débil y la IA fuerte?';
	const ANSWER =
		'Según el **Módulo 1** de tu curso:\n' +
		'• **IA débil:** resuelve una tarea concreta, como recomendar productos o reconocer tu voz. Es la que usamos hoy.\n' +
		'• **IA fuerte:** podría aprender cualquier tarea como una persona. Todavía es teórica.\n' +
		'¿Quieres un ejemplo de cada una?';
	const SUGGESTIONS = [
		'¿Qué cursos de Ofimática están disponibles?',
		'¿Qué cursos me recomiendas basados en mis cursos actuales?',
		'¿Cómo puedo aprovechar la Inteligencia Artificial en mi aprendizaje?'
	];

	type Token = { text: string; bold: boolean; line: number };

	/** Parte la respuesta en palabras, con negritas (**) y saltos de línea. */
	const tokens: Token[] = (() => {
		const out: Token[] = [];
		let bold = false;
		ANSWER.split('\n').forEach((line, lineIndex) => {
			for (const piece of line.split(/(\*\*)/)) {
				if (piece === '**') {
					bold = !bold;
					continue;
				}
				for (const word of piece.split(/(?<=\s)/)) {
					if (word) out.push({ text: word, bold, line: lineIndex });
				}
			}
		});
		return out;
	})();

	const TYPE_MS = 35;
	const STREAM_MS = 45;
	const SEND_AT = 400 + QUESTION.length * TYPE_MS + 500;
	const STREAM_AT = SEND_AT + 1800;
	const DONE_AT = STREAM_AT + tokens.length * STREAM_MS + 300;
	const HOLD_MS = 4000;

	let typed = $state(0);
	let streamed = $state(0);

	$effect(() => {
		const timers: ReturnType<typeof setTimeout>[] = [];
		let ticker: ReturnType<typeof setInterval> | undefined;
		if (!active) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			typed = QUESTION.length;
			streamed = tokens.length;
			phase = 5;
			return;
		}
		const tick = (field: 'typed' | 'streamed', max: number, every: number) => {
			clearInterval(ticker);
			ticker = setInterval(() => {
				if (field === 'typed') typed = Math.min(max, typed + 1);
				else streamed = Math.min(max, streamed + 1);
				if ((field === 'typed' ? typed : streamed) >= max) clearInterval(ticker);
			}, every);
		};
		const run = () => {
			phase = 0;
			typed = 0;
			streamed = 0;
			timers.push(
				setTimeout(() => {
					phase = 1;
					tick('typed', QUESTION.length, TYPE_MS);
				}, 400),
				setTimeout(() => (phase = 2), SEND_AT),
				setTimeout(() => (phase = 3), SEND_AT + 300),
				setTimeout(() => {
					phase = 4;
					tick('streamed', tokens.length, STREAM_MS);
				}, STREAM_AT),
				setTimeout(() => (phase = 5), DONE_AT),
				setTimeout(run, DONE_AT + HOLD_MS)
			);
		};
		run();
		return () => {
			timers.forEach(clearTimeout);
			clearInterval(ticker);
		};
	});

	const lines = $derived.by(() => {
		const visible = tokens.slice(0, streamed);
		const grouped: Token[][] = [];
		for (const token of visible) (grouped[token.line] ??= []).push(token);
		return grouped;
	});
</script>

<!-- Ventana del widget (tema "corporate": negro mate, texto blanco roto, acento blanco) -->
<PhoneFrame
	statusClass="bg-[oklch(10%_0_0)] text-[oklch(92%_0_0)]"
	screenClass="bg-[oklch(17%_0_0)] text-[oklch(92%_0_0)]"
>
	<!-- Cabecera real del widget -->
	<div
		class="flex shrink-0 items-center justify-between border-b border-[oklch(14%_0_0)] bg-[oklch(10%_0_0)] px-3 py-2.5"
	>
		<Menu class="h-4.5 w-4.5 opacity-70" strokeWidth={2} />
		<p class="text-xs font-semibold opacity-70">Chat ENCAP</p>
		<span class="rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-black"
			>Nueva conversación</span
		>
	</div>

	<div class="relative min-h-0 flex-1">
		{#if phase < 2}
			<!-- Bienvenida -->
			<div
				class="absolute inset-0 flex flex-col items-center justify-center gap-5 px-5"
				out:fade={{ duration: 150 }}
			>
				<img src={logo} alt="" class="h-12 w-auto" />
				<div class="text-center">
					<p class="text-sm font-medium opacity-70">Hola Carlos</p>
					<p class="mt-1 text-2xl font-bold tracking-tight">¿En qué puedo ayudarte?</p>
				</div>
				<div
					class="relative min-h-20 w-full rounded-lg border border-white/15 bg-[oklch(17%_0_0)] px-3 pt-2.5 pr-12 text-[12.5px]"
				>
					{#if typed > 0}
						<span>{QUESTION.slice(0, typed)}</span><span
							class="ml-px inline-block h-3.5 w-px animate-pulse bg-white align-middle"
						></span>
					{:else}
						<span class="opacity-40">Haz una pregunta sobre el curso...</span>
					{/if}
					<span
						class="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full transition-opacity duration-200 {typed >
						0
							? 'bg-white text-black'
							: 'bg-white/20 text-black/60'}"
					>
						<ArrowRight class="h-4 w-4" strokeWidth={2} />
					</span>
				</div>
				<div class="flex flex-wrap justify-center gap-1.5">
					{#each SUGGESTIONS as suggestion (suggestion)}
						<span class="rounded-md bg-white/8 px-2 py-1 text-[10.5px] font-medium"
							>{suggestion}</span
						>
					{/each}
				</div>
			</div>
		{:else}
			<!-- Conversación -->
			<div class="absolute inset-0 flex flex-col" in:fade={{ duration: 200 }}>
				<div
					class="flex min-h-0 flex-1 flex-col justify-end overflow-hidden px-3 max-lg:mask-t-from-85%"
				>
					<!-- Pregunta del estudiante -->
					<div class="flex gap-3 border-b border-[oklch(14%_0_0)] px-1 py-4" in:fly={{ y: 8 }}>
						<span
							class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0ea5e9] text-[11px] font-bold text-white"
							>CA</span
						>
						<div class="flex-1 space-y-1.5">
							<p class="text-[10px] font-bold uppercase opacity-50">Carlos</p>
							<p class="rounded-2xl bg-white px-3 py-2 font-medium text-black">{QUESTION}</p>
						</div>
					</div>

					<!-- Respuesta del tutor -->
					{#if phase >= 3}
						<div class="flex gap-3 px-1 py-4" in:fly={{ y: 8, duration: 260 }}>
							<img src={avatar} alt="" class="h-8 w-8 shrink-0 rounded-full" />
							<div class="flex-1 space-y-1.5">
								{#if phase === 3}
									<p
										class="w-fit animate-pulse rounded bg-white/10 text-[10px] font-bold uppercase"
									>
										Tutor ENCAP está pensando...
									</p>
									<div class="space-y-2">
										<div class="h-7 w-full animate-pulse rounded-md bg-white/10"></div>
										<div class="h-12 w-full animate-pulse rounded-md bg-white/10"></div>
									</div>
								{:else}
									<div class="flex items-center justify-between">
										<p class="text-[10px] font-bold uppercase opacity-50">Tutor ENCAP</p>
										<span
											class="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 opacity-80"
										>
											<Copy class="h-2.5 w-2.5" strokeWidth={2} />
										</span>
									</div>
									<div class="space-y-1.5 rounded-2xl bg-white/5 px-3 py-2 leading-relaxed">
										{#each lines as line, i (i)}
											<p>
												{#each line as token, j (j)}
													{#if token.bold}<b class="text-white">{token.text}</b
														>{:else}{token.text}{/if}
												{/each}
												{#if phase === 4 && i === lines.length - 1}
													<span
														class="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-white/70 align-middle"
													></span>
												{/if}
											</p>
										{/each}
									</div>
								{/if}
							</div>
						</div>
					{/if}
				</div>

				<!-- Input del chat -->
				<div class="border-t border-[oklch(14%_0_0)] p-3">
					<div
						class="relative flex h-11 items-center rounded-lg border border-white/15 px-3 pr-12 text-[12.5px] opacity-40"
					>
						Escribe tu pregunta...
						<span
							class="absolute right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-black/60"
						>
							<ArrowRight class="h-3.5 w-3.5" strokeWidth={2} />
						</span>
					</div>
				</div>
			</div>
		{/if}
	</div>
</PhoneFrame>

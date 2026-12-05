<script lang="ts">
	/**
	 * @component Expectativas.svelte
	 * @description Qué pasa después de escribir: tres pasos en una franja, unidos por una línea.
	 */
	import { MessageCircle, MessagesSquare, Video } from '@lucide/svelte';

	const steps = [
		{ icon: MessageCircle, title: 'Nos escribes', line: 'Qué quieres automatizar.' },
		{ icon: MessagesSquare, title: 'Te respondemos', line: 'En menos de 24 h, con preguntas.' },
		{ icon: Video, title: 'Videollamada', line: 'Validamos juntos, sin compromiso.' }
	];
</script>

<section class="w-full px-5 pb-16 lg:px-8 lg:pb-24">
	<div class="mx-auto max-w-6xl">
		<p class="vanchi-eyebrow">Qué pasa después</p>
		<ol class="relative mt-6 grid gap-6 lg:mt-8 lg:grid-cols-3 lg:gap-3">
			<!-- Línea que une los pasos (desktop) -->
			<span
				class="absolute top-5 right-[16.66%] left-[16.66%] hidden h-px bg-base-300 lg:block"
				aria-hidden="true"
			></span>
			{#each steps as step, i (step.title)}
				{@const Icon = step.icon}
				<li class="relative flex items-center gap-4 lg:flex-col lg:text-center">
					<span
						class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-base-300 bg-base-100 text-base-content"
					>
						<Icon class="h-4.5 w-4.5" strokeWidth={1.75} aria-hidden="true" />
					</span>
					<div>
						<p class="font-display text-lg font-semibold tracking-[-0.01em] text-base-content">
							<span class="mr-1.5 text-sm text-secondary tabular-nums">0{i + 1}</span>{step.title}
						</p>
						<p class="mt-0.5 text-sm text-base-content/60">{step.line}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

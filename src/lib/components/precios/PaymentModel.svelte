<script lang="ts">
	/**
	 * @component PaymentModel.svelte
	 * @description Pago por fases. En escritorio, cada columna mide lo que pesa su pago.
	 */
	import { CalendarCheck, Eye, MessageCircle, ShieldCheck } from '@lucide/svelte';

	const phases = [
		{ share: 30, icon: MessageCircle, title: 'Responde por WhatsApp' },
		{ share: 30, icon: CalendarCheck, title: 'Agenda las citas' },
		{ share: 20, icon: Eye, title: 'Tu equipo lo supervisa' },
		{ share: 20, icon: ShieldCheck, title: '30 días estable' }
	];
</script>

<section class="w-full px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-6xl">
		<h2
			class="max-w-2xl font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance text-base-content lg:text-5xl"
		>
			Pagas cada parte <span class="text-accent">cuando ya funciona</span>
		</h2>
		<p class="mt-8 text-sm text-secondary lg:mt-14 lg:text-base">Ejemplo: un asistente de citas</p>
		<ol class="mt-4 grid lg:grid-cols-[30fr_30fr_20fr_20fr] lg:gap-2">
			{#each phases as phase (phase.title)}
				{@const Icon = phase.icon}
				<li
					class="grid grid-cols-[6rem_1fr] items-center gap-x-4 border-t border-base-300 py-5 lg:block lg:border-t-8 lg:border-base-content lg:py-0 lg:pt-6 lg:pr-6"
				>
					<p
						class="font-display text-5xl leading-none font-semibold tracking-[-0.045em] text-base-content tabular-nums lg:text-7xl"
					>
						{phase.share}%
					</p>
					<h3
						class="flex items-center gap-2.5 text-base font-semibold text-base-content lg:mt-6 lg:items-start lg:text-lg lg:leading-snug"
					>
						<Icon
							class="h-5 w-5 shrink-0 text-secondary lg:mt-0.5"
							strokeWidth={1.75}
							aria-hidden="true"
						/>
						{phase.title}
					</h3>
				</li>
			{/each}
		</ol>
	</div>
</section>

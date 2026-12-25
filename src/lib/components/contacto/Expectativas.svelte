<script lang="ts">
	/**
	 * @component Expectativas.svelte
	 * @description Qué pasa después de escribir: tres pasos ilustrados. En escritorio, tres celdas
	 * iguales con todo centrado, para que dibujos de distinto ancho se vean equilibrados.
	 */
	import phone from '$lib/assets/images/site/contacto-telefono.avif';
	import watch from '$lib/assets/images/site/contacto-reloj.avif';
	import laptop from '$lib/assets/images/site/contacto-video.avif';

	const steps = [
		{
			art: phone,
			width: 371,
			height: 560,
			title: 'Nos escribes',
			line: 'Por WhatsApp o correo.'
		},
		{
			art: watch,
			width: 560,
			height: 489,
			title: 'Te respondemos',
			line: 'En menos de 24 horas.'
		},
		{
			art: laptop,
			width: 560,
			height: 445,
			title: 'Conversamos',
			line: 'En una videollamada.'
		}
	];
</script>

<section class="w-full px-5 py-10 lg:px-8 lg:py-20">
	<div class="mx-auto max-w-6xl">
		<h2
			class="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-base-content lg:text-5xl"
		>
			Así de <span class="text-accent">simple</span>
		</h2>
		<ol
			class="mt-4 grid lg:mt-10 lg:grid-cols-3 lg:divide-x lg:divide-base-300 lg:rounded-2xl lg:border lg:border-base-300"
		>
			{#each steps as step, i (step.title)}
				<li
					class="grid grid-cols-[7rem_1fr] items-center gap-5 border-b border-base-300 py-5 last:border-b-0 lg:flex lg:flex-col lg:gap-0 lg:border-b-0 lg:px-6 lg:py-12 lg:text-center"
				>
					<img
						src={step.art}
						alt=""
						width={step.width}
						height={step.height}
						loading="lazy"
						class="h-24 w-full object-contain lg:h-52"
					/>
					<div class="lg:mt-8">
						<span
							class="mx-auto hidden h-9 w-9 items-center justify-center rounded-full bg-base-content text-sm font-semibold text-base-100 tabular-nums lg:flex"
							aria-hidden="true">{i + 1}</span
						>
						<h3 class="text-lg leading-snug font-semibold text-base-content lg:mt-4 lg:text-2xl">
							<span class="text-secondary tabular-nums lg:hidden" aria-hidden="true">{i + 1}.</span>
							{step.title}
						</h3>
						<p class="mt-1 text-sm text-base-content/70 lg:text-base">{step.line}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<script lang="ts">
	/**
	 * @component AfterDelivery.svelte
	 * @description Qué queda después de la entrega: tres ilustraciones con una frase cada una.
	 * El detalle vive en las condiciones.
	 */
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import key from '$lib/assets/images/site/precio-llave.avif';
	import wrench from '$lib/assets/images/site/precio-ajuste.avif';
	import oilCan from '$lib/assets/images/site/precio-aceitera.avif';

	const items = [
		{
			art: key,
			width: 469,
			height: 560,
			title: 'El código es tuyo',
			line: 'Al terminar de pagar.'
		},
		{
			art: wrench,
			width: 464,
			height: 560,
			title: 'Correcciones incluidas',
			line: '15 días en proyectos simples.'
		},
		{
			art: oilCan,
			width: 560,
			height: 455,
			title: 'Mantenimiento opcional',
			line: 'Tú decides si lo quieres.'
		}
	];
</script>

<section class="w-full px-5 pb-20 lg:px-8 lg:pb-28">
	<div class="mx-auto max-w-6xl">
		<div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
			<h2
				class="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance text-base-content lg:text-5xl"
			>
				Después de <span class="text-accent">la entrega</span>
			</h2>
			<a
				href={resolve('/(main)/condiciones-del-servicio')}
				class="inline-flex h-11 items-center gap-1.5 text-sm font-medium text-base-content underline decoration-base-400 underline-offset-4 transition-colors duration-200 hover:decoration-base-content"
			>
				Ver condiciones
				<ArrowUpRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
			</a>
		</div>
		<ul
			class="mt-4 grid lg:mt-10 lg:grid-cols-3 lg:divide-x lg:divide-base-300 lg:rounded-2xl lg:border lg:border-base-300"
		>
			{#each items as item (item.title)}
				<li
					class="grid grid-cols-[7rem_1fr] items-center gap-5 border-b border-base-300 py-5 last:border-b-0 lg:flex lg:flex-col lg:gap-0 lg:border-b-0 lg:px-6 lg:py-12 lg:text-center"
				>
					<img
						src={item.art}
						alt=""
						width={item.width}
						height={item.height}
						loading="lazy"
						class="h-24 w-full object-contain lg:h-52"
					/>
					<div class="lg:mt-8">
						<h3 class="text-lg leading-snug font-semibold text-base-content lg:text-2xl">
							{item.title}
						</h3>
						<p class="mt-1 text-sm text-base-content/70 lg:text-base">{item.line}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

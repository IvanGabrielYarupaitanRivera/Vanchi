<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import CommandAction from '$lib/components/ui/CommandAction/CommandAction.svelte';
	import archImage from '$lib/assets/images/home/hero/cta-automation.avif';
</script>

<section class="w-full border-y border-base-300 bg-base-200">
	<div
		class="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-24"
	>
		<div class="lg:col-span-6">
			<p class="mb-4 vanchi-eyebrow">Proyectos</p>
			<h2
				class="max-w-lg font-display text-4xl leading-tight font-semibold tracking-[-0.03em] text-base-content lg:text-6xl"
			>
				Resultados que puedes revisar.
			</h2>
			<p class="mt-6 max-w-lg text-sm leading-relaxed text-base-content/70 lg:text-lg">
				Qué problema había, qué cambió y qué resultado dejó. Proyectos reales, explicados sin
				tecnicismos.
			</p>
			<div class="mt-8">
				<CommandAction
					level="primary"
					label="Ver proyectos"
					href={resolve('/(main)/proyectos')}
					icon={ArrowUpRight}
				/>
			</div>
		</div>

		<div class="lg:col-span-6">
			<div class="overflow-hidden rounded-[2rem] border border-base-300 bg-base-100">
				<img
					src={archImage}
					alt="Ilustración de puntos con fichas de dominó cayendo en secuencia"
					class="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
				/>
			</div>
		</div>
	</div>
</section>

<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';

	export interface Intervention {
		id: string;
		name: string;
		client: string;
	}

	export interface Sector {
		slug: string;
		id: string;
		label: string;
		title: string;
		pain: string;
		activeCount: string;
		interventions: readonly Intervention[];
	}

	let { sectors }: { sectors: readonly Sector[] } = $props();
</script>

<section class="w-full px-5 pb-24 lg:px-8 lg:pb-32">
	<ul class="mx-auto flex max-w-6xl flex-col gap-3">
		{#each sectors as sector (sector.slug)}
			<li
				class="grid gap-8 rounded-2xl border border-base-300 bg-base-200 p-6 lg:grid-cols-12 lg:gap-10 lg:p-10"
			>
				<div class="flex flex-col lg:col-span-5">
					<p class="text-sm text-secondary">{sector.label}</p>
					<h2
						class="mt-3 font-display text-3xl leading-tight font-semibold tracking-[-0.025em] text-base-content lg:text-5xl"
					>
						{sector.title}
					</h2>
					<p class="mt-4 max-w-md text-sm leading-relaxed text-base-content/75 lg:text-base">
						{sector.pain}
					</p>
					<a
						href={resolve('/(main)/sectores/[sector]', { sector: sector.slug })}
						class="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-base-content underline-offset-4 hover:underline lg:mt-auto lg:pt-8"
					>
						Ver {sector.title.toLowerCase()}
						<ArrowUpRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
					</a>
				</div>

				<div class="lg:col-span-7">
					<p class="text-sm font-medium text-base-content">
						Proyectos en este sector · {sector.interventions.length}
					</p>
					<ul class="mt-4 border-t border-base-300">
						{#each sector.interventions as item (item.id)}
							<li
								class="flex flex-col gap-1 border-b border-base-300 py-4 lg:flex-row lg:items-baseline lg:justify-between lg:gap-6"
							>
								<span class="text-sm text-base-content lg:text-base">{item.name}</span>
								<span class="text-sm text-secondary">{item.client}</span>
							</li>
						{/each}
					</ul>
				</div>
			</li>
		{/each}
	</ul>
</section>

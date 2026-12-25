<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';

	export interface Service {
		slug: 'agentes-ia' | 'automatizacion' | 'consultoria';
		id: string;
		title: string;
		pain: string;
		desc: string;
		proof: string;
	}

	let { services }: { services: readonly Service[] } = $props();
</script>

<section class="w-full px-5 pb-24 lg:px-8 lg:pb-32">
	<ul class="mx-auto flex max-w-6xl flex-col gap-3">
		{#each services as service, i (service.slug)}
			<li>
				<a
					href={resolve(`/servicios/${service.slug}`)}
					class="group grid gap-6 rounded-2xl border border-base-300 p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-base-content motion-reduce:transition-none lg:grid-cols-12 lg:gap-10 lg:p-10 {i ===
					0
						? 'bg-neutral'
						: 'bg-base-200'}"
				>
					<div class="lg:col-span-5">
						<p class="text-sm text-secondary">{service.pain}</p>
						<h2
							class="mt-3 font-display text-3xl leading-tight font-semibold tracking-[-0.025em] text-base-content lg:text-5xl"
						>
							{service.title}
						</h2>
					</div>
					<div class="flex flex-col lg:col-span-7">
						<p class="max-w-[58ch] text-sm leading-relaxed text-base-content/75 lg:text-lg">
							{service.desc}
						</p>
						<div
							class="mt-6 flex items-center justify-between gap-4 border-t border-base-300 pt-5 lg:mt-auto"
						>
							<span class="text-sm font-medium text-base-content">{service.proof}</span>
							<span
								class="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-base-content"
							>
								Ver servicio
								<ArrowUpRight
									class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
									strokeWidth={1.75}
									aria-hidden="true"
								/>
							</span>
						</div>
					</div>
				</a>
			</li>
		{/each}
	</ul>
</section>

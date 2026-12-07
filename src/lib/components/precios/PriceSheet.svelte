<script lang="ts">
	import type { Component } from '@lucide/svelte';

	interface Tier {
		num: string;
		name: string;
		price: string;
		desc: string;
		features: string[];
		icon?: Component;
		highlight?: boolean;
	}

	let { tiers, whatsappUrl }: { tiers: Tier[]; whatsappUrl: string } = $props();
</script>

<section class="w-full py-40">
	<div class="mx-auto max-w-6xl">
		<p class="mb-10 vanchi-eyebrow lg:mb-12">Precios</p>

		{#each tiers as tier, i (tier.num)}
			<article
				class="grid gap-10 vanchi-hairline py-16 {i === 0
					? 'border-t'
					: 'border-t'} lg:grid-cols-[280px_1fr] lg:gap-24"
			>
				<div>
					<p class="mb-3 font-sans text-sm font-medium tracking-normal text-secondary">
						{tier.num}
					</p>
					<h2
						class="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] lg:text-5xl"
					>
						{tier.name}
					</h2>
					<p
						class="mt-6 vanchi-display text-2xl font-normal text-base-content/80 tabular-nums lg:text-3xl"
					>
						{tier.price}
					</p>
				</div>

				<div>
					<p class="mb-10 max-w-prose text-sm leading-relaxed text-base-content/60">
						{tier.desc}
					</p>
					<ul class="space-y-4 font-sans text-sm leading-relaxed text-base-content/80">
						{#each tier.features as feature (feature)}
							<li class="flex items-start gap-3">
								<span class="mt-1.5 h-1.5 w-1.5 shrink-0 bg-base-content/30"></span>
								<span>{feature}</span>
							</li>
						{/each}
					</ul>
				</div>
			</article>
		{/each}

		<div class="mt-16 flex flex-wrap items-center gap-6">
			<a
				href={whatsappUrl}
				target="_blank"
				rel="external noopener noreferrer"
				class="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-base-content bg-base-content px-5 text-sm font-medium text-base-100 transition-all duration-200 hover:-translate-y-0.5"
			>
				Consultar por WhatsApp →
			</a>
			<p class="font-sans text-sm text-secondary">Respuesta en menos de 24 horas.</p>
		</div>
	</div>
</section>

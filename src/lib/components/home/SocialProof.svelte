<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import socialProofBg from '$lib/assets/images/home/clientes-mountain.avif';
	import goreJuninImg from '$lib/assets/images/home/evidencia-gore-junin.avif';
	import uRooseveltImg from '$lib/assets/images/home/evidencia-roosevelt.avif';
	import encapImg from '$lib/assets/images/home/evidencia-encap.avif';

	const clients = [
		{
			image: goreJuninImg,
			sector: 'Sector público',
			name: 'Gobierno Regional de Junín',
			description: 'Informes de control que se organizan y notifican solos.',
			url: 'https://www.regionjunin.gob.pe/index.php'
		},
		{
			image: uRooseveltImg,
			sector: 'Educación superior',
			name: 'Universidad Roosevelt',
			description: 'Tres plataformas para Medicina, Farmacia y Obstetricia.',
			url: 'https://www.uroosevelt.edu.pe/portal/'
		},
		{
			image: encapImg,
			sector: 'Educación',
			name: 'ENCAP',
			description: 'Un tutor disponible 24/7, con 95% de satisfacción.',
			url: 'https://www.encap.edu.pe/'
		}
	];
</script>

<section class="relative overflow-hidden">
	<div
		class="pointer-events-none absolute inset-x-0 bottom-0 h-72 overflow-hidden vanchi-mountain-fade"
		aria-hidden="true"
	>
		<img
			src={socialProofBg}
			alt=""
			class="h-full w-full object-cover object-[50%_62%] opacity-25 mix-blend-multiply"
		/>
	</div>

	<div class="relative mx-auto max-w-6xl px-5 pt-20 pb-44 lg:px-8">
		<header class="mx-auto flex max-w-3xl flex-col items-center text-center">
			<p class="mb-6 vanchi-eyebrow">Clientes</p>
			<h2 class="vanchi-display text-3xl lg:text-5xl">Problemas reales, resueltos y en uso</h2>
			<p class="mt-6 max-w-2xl text-sm leading-relaxed text-base-content/70 lg:text-base">
				Gobierno Regional de Junín, Universidad Roosevelt y ENCAP ya trabajan con estos sistemas.
				Siguen en uso y resuelven el día a día.
			</p>
		</header>

		<div class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each clients as client (client.name)}
				<article
					class="group flex flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 transition-colors duration-200 hover:border-base-content/40"
				>
					<div
						class="relative m-2 flex h-28 items-center justify-center rounded-xl bg-base-200 vanchi-dot-grid lg:h-36"
					>
						<div class="h-14 w-14 overflow-hidden rounded-xl bg-base-content lg:h-16 lg:w-16">
							<img
								src={client.image}
								alt=""
								class="h-full w-full object-cover opacity-85 grayscale transition-all duration-200 group-hover:opacity-100 group-hover:grayscale-0"
								loading="lazy"
							/>
						</div>
						<p class="absolute bottom-3 left-3 text-xs text-base-content/50">{client.sector}</p>
					</div>

					<div class="flex flex-1 flex-col gap-2 px-5 pt-2 pb-5">
						<h3
							class="font-display text-xl leading-snug font-semibold tracking-[-0.02em] text-base-content"
						>
							{client.name}
						</h3>
						<p class="text-sm leading-relaxed text-base-content/70">
							{client.description}
						</p>
						<button
							type="button"
							onclick={() => window.open(client.url, '_blank', 'noopener,noreferrer')}
							class="mt-auto inline-flex w-fit items-center gap-2 pt-2 text-sm font-medium text-base-content transition-colors duration-200 hover:text-accent"
							aria-label={'Ver sitio de ' + client.name}
						>
							Ver sitio
							<ArrowUpRight
								class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
								strokeWidth={1.5}
								aria-hidden="true"
							/>
						</button>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

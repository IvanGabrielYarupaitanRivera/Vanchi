<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import CommandAction from '$lib/components/ui/CommandAction/CommandAction.svelte';
	import socialProofBg from '$lib/assets/images/home/evidencia-bg.avif';
	import goreJuninImg from '$lib/assets/images/home/evidencia-gore-junin.avif';
	import uRooseveltImg from '$lib/assets/images/home/evidencia-roosevelt.avif';
	import encapImg from '$lib/assets/images/home/evidencia-encap.avif';

	const bgBook = socialProofBg;

	const clients = [
		{
			image: goreJuninImg,
			name: 'Gobierno Regional de Junín',
			description: 'Gestión de informes de control con notificaciones automáticas',
			url: 'https://www.regionjunin.gob.pe/index.php'
		},
		{
			image: uRooseveltImg,
			name: 'Universidad Roosevelt',
			description: '3 plataformas con IA para Medicina, Farmacia y Obstetricia',
			url: 'https://www.uroosevelt.edu.pe/portal/'
		},
		{
			image: encapImg,
			name: 'ENCAP',
			description: 'Tutor AI 24/7 con 95% de satisfacción estudiantil',
			url: 'https://www.encap.edu.pe/'
		}
	];
</script>

<section class="relative overflow-hidden">
	<!-- Background: ocupa todo el fondo del componente -->
	{#if bgBook}
		<div
			class="pointer-events-none absolute inset-0 mask-[linear-gradient(to_right,transparent_0%,black_15%,black_85%,transparent_100%)] opacity-50"
			aria-hidden="true"
		>
			<img src={bgBook} alt="" class="h-full w-full object-cover" />
		</div>
	{/if}

	<div class="relative mx-auto max-w-6xl px-4 py-20">
		<!-- Row 1: eyebrow -->
		<div class="mb-16 flex items-center gap-2.5">
			<span class="vanchi-agent-dot animate-pulse"></span>
			<span class="vanchi-eyebrow">01 // EVIDENCIA</span>
		</div>

		<!-- Row 2: 3 columnas — título | descripción | vacío (para la imagen de fondo) -->
		<div class="grid gap-8 lg:grid-cols-3">
			<div>
				<h2 class="vanchi-display text-3xl lg:text-5xl">
					Seis proyectos pagados por clientes reales
				</h2>
			</div>
			<p class="text-sm leading-relaxed text-base-content/70 lg:text-base">
				Gobierno Regional de Junín, Universidad Roosevelt, ENCAP, colegios y estudios jurídicos.
				Empresa de IA en Junín con resultados comprobables. No son ejercicios. Son sistemas que
				funcionan en producción.
			</p>
			<!-- vacío: deja ver la imagen de fondo -->
		</div>

		<!-- Row 3: tres cards -->
		<div class="mt-16 grid gap-4 lg:grid-cols-3">
			{#each clients as client (client.name)}
				<article
					class="flex flex-col items-start gap-4 overflow-hidden border-2 border-base-400 bg-base-200"
				>
					<!-- Imagen de la tarjeta: full width, 4:3 -->
					<img
						src={client.image}
						alt=""
						class="aspect-4/3 w-full object-cover"
						aria-hidden="true"
					/>

					<div class="flex flex-col items-start gap-4 px-6 pb-8">
						<!-- Fila 2: nombre de la institucion -->
						<span class="font-mono text-sm font-medium text-base-content">
							{client.name}
						</span>

						<!-- Fila 3: descripcion + boton -->
						<div class="flex flex-col gap-3">
							<p class="max-w-xs font-mono text-xs leading-relaxed text-base-content/60">
								{client.description}
							</p>
							<CommandAction
								level="outline-primary"
								label="Visitar"
								href={client.url}
								icon={ArrowUpRight}
							/>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

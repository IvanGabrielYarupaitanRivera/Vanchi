<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import CommandAction from '$lib/components/ui/CommandAction/CommandAction.svelte';
	import heroFeaturedBg from '$lib/assets/images/home/featuredProjects/hero-featured-projects.avif';
	import tutorEncapImg from '$lib/assets/images/home/featuredProjects/tutor-encap-ia.avif';
	import junin360Img from '$lib/assets/images/home/featuredProjects/junin360-gore-junin.avif';
	import molaricImg from '$lib/assets/images/home/featuredProjects/molaric-agente-inteligente.avif';

	const projects = [
		{
			slug: 'encap' as const,
			id: '01',
			client: 'ENCAP',
			name: 'Tutor AI 24/7 para plataforma educativa',
			result: '95% satisfacción. 80% menos tiempo de respuesta. En producción activa.',
			featured: true,
			image: tutorEncapImg
		},
		{
			slug: 'junin360' as const,
			id: '02',
			client: 'Gobierno Regional de Junín',
			name: 'Sistema de gestión de informes de control',
			result: '50% reducción en tiempo de gestión. Notificaciones WhatsApp y email.',
			featured: false,
			image: junin360Img
		},
		{
			slug: 'molaric' as const,
			id: '03',
			client: 'Molaric',
			name: 'Agente IA para clínicas dentales vía WhatsApp',
			result: 'El fracaso comercial que más me enseñó sobre agentes autónomos.',
			featured: false,
			image: molaricImg
		}
	] as const;
</script>

<section class="relative overflow-hidden">
	<!-- Background: ocupa todo el fondo del componente -->
	{#if heroFeaturedBg}
		<div
			class="pointer-events-none absolute inset-0 mask-[linear-gradient(to_right,transparent_0%,black_15%,black_85%,transparent_100%)] opacity-30"
			aria-hidden="true"
		>
			<img src={heroFeaturedBg} alt="" class="h-full w-full object-cover" />
		</div>
	{/if}

	<div class="relative mx-auto max-w-6xl px-4 py-20">
		<!-- Header: centrado en una sola columna (igual a SocialProof) -->
		<header class="mx-auto flex max-w-3xl flex-col items-center text-center">
			<div class="mb-6 flex items-center gap-2.5">
				<span class="vanchi-agent-dot animate-pulse"></span>
				<span class="vanchi-eyebrow">02 // PROYECTOS</span>
			</div>
			<h2 class="vanchi-display text-3xl lg:text-5xl">Tres expedientes de clientes reales</h2>
			<p class="mt-6 max-w-2xl text-sm leading-relaxed text-base-content/70 lg:text-base">
				Cada proyecto es un sistema que funciona en producción. Ninguno es un demo ni un ejercicio
				académico.
			</p>
		</header>

		<!-- Cards: mismo estilo que SocialProof -->
		<div class="mt-16 grid gap-4 lg:grid-cols-3">
			{#each projects as project (project.slug)}
				<article
					class="flex flex-col items-start gap-4 overflow-hidden border-2 border-base-400 bg-base-200"
				>
					<!-- Imagen de la tarjeta: full width, 4:3 -->
					<img
						src={project.image}
						alt=""
						class="aspect-4/3 w-full object-cover"
						aria-hidden="true"
					/>

					<div class="flex flex-col items-start gap-4 px-6 pb-8">
						<!-- Título -->
						<h3 class="font-mono text-sm font-medium text-base-content">
							{project.name}
						</h3>

						<!-- Descripción + botón -->
						<div class="flex flex-col gap-3">
							<p class="max-w-xs font-mono text-xs leading-relaxed text-base-content/60">
								{project.result}
							</p>
							<CommandAction
								level="outline-primary"
								label="Ver caso"
								href={resolve('/(main)/proyectos/[projectId]', {
									projectId: project.slug
								})}
								icon={ArrowUpRight}
							/>
						</div>
					</div>
				</article>
			{/each}
		</div>

		<div class="mt-10">
			<CommandAction
				level="outline-primary"
				label="Explorar todos los proyectos"
				href={resolve('/(main)/proyectos')}
				icon={ArrowUpRight}
			/>
		</div>
	</div>
</section>

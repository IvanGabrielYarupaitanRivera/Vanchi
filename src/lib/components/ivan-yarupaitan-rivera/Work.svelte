<script lang="ts">
	/**
	 * @component Work.svelte
	 * @description Tres trabajos hechos para clientes, con lo que se construyó en cada uno.
	 */
	import { resolve } from '$app/paths';
	import encap from '$lib/assets/images/projects/encap/pantalla-principal-chat-encap.webp?w=480;800&format=avif&quality=55&as=srcset&imagetools';
	import junin from '$lib/assets/images/projects/junin360/junin360-dashboard-principal.webp?w=480;800&format=avif&quality=55&as=srcset&imagetools';
	import educere from '$lib/assets/images/projects/colegioEducere/pagina-principal-colegio-educere.webp?w=480;800&format=avif&quality=55&as=srcset&imagetools';

	const projects = [
		{
			id: 'encap',
			name: 'ENCAP',
			kind: 'Tutor de IA · 2026',
			image: encap,
			alt: 'Tutor de IA de ENCAP',
			built: ['Chat dentro de su plataforma', 'Respuestas según el curso', 'Panel para su equipo'],
			stack: 'SvelteKit · Lit · Convex'
		},
		{
			id: 'junin360',
			name: 'Junin360',
			kind: 'Gobierno Regional de Junín · 2025',
			image: junin,
			alt: 'Panel principal de Junin360',
			built: ['Informes en un solo lugar', 'Avisos por WhatsApp y correo', 'Documentos en PDF'],
			stack: 'SvelteKit · Supabase · n8n'
		},
		{
			id: 'colegio-educere',
			name: 'Colegio Educere',
			kind: 'Sitio web · 2025',
			image: educere,
			alt: 'Sitio web del Colegio Educere',
			built: [
				'Pensado primero para celular',
				'Admisión y niveles a la vista',
				'Formulario de contacto'
			],
			stack: 'Astro · Tailwind CSS'
		}
	];
</script>

<section class="px-5 pt-20 lg:px-8 lg:pt-28">
	<div class="mx-auto max-w-6xl text-center">
		<h2 class="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] lg:text-5xl">
			Lo que <span class="text-accent">construí</span>
		</h2>
		<ul class="mt-8 grid gap-5 lg:mt-12 lg:grid-cols-3">
			{#each projects as project (project.id)}
				<li class="flex">
					<a
						href={resolve('/(main)/proyectos/[projectId]', { projectId: project.id })}
						class="group flex w-full flex-col overflow-hidden rounded-2xl border border-base-300 transition-colors duration-200 hover:border-base-content"
					>
						<div class="overflow-hidden border-b border-base-300 bg-base-200">
							<img
								srcset={project.image}
								sizes="(min-width: 1024px) 370px, 92vw"
								alt={project.alt}
								width="800"
								height="500"
								loading="lazy"
								class="aspect-16/10 w-full object-cover object-top transition-transform duration-200 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
							/>
						</div>
						<div class="flex flex-1 flex-col items-center px-5 pt-6 pb-5">
							<h3 class="font-display text-xl font-semibold tracking-[-0.02em]">{project.name}</h3>
							<p class="text-sm text-secondary">{project.kind}</p>
							<ul
								class="my-5 w-full divide-y divide-base-300 border-y border-base-300 text-sm lg:text-base"
							>
								{#each project.built as item (item)}
									<li class="py-2.5">{item}</li>
								{/each}
							</ul>
							<p class="text-sm text-secondary">{project.stack}</p>
							<span
								class="mt-3 text-sm font-medium underline decoration-secondary underline-offset-4 group-hover:decoration-base-content"
								>Ver caso</span
							>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

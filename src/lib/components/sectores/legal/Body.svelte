<script lang="ts">
	import { resolve } from '$app/paths';

	export interface LegalProject {
		slug: string;
		id: string;
		name: string;
		client: string;
		result: string;
	}

	let { projects }: { projects: readonly LegalProject[] } = $props();
</script>

<section class="w-full px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-6xl">
		<p class="mb-10 vanchi-eyebrow lg:mb-12">Dolor del sector</p>

		<div class="grid gap-16 lg:grid-cols-12 lg:gap-24">
			<div class="lg:col-span-5">
				<h2
					class="mb-8 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] lg:text-5xl"
				>
					Miles de folios,<br />
					<span class="text-accent">cero</span> indexación
				</h2>
				<p class="font-sans text-sm leading-relaxed text-base-content/60">
					Tus abogados saben de leyes. Pero pasan más tiempo buscando papeles que construyendo
					estrategia. El software tradicional te da un repositorio. Un agente te da <span
						class="text-base-content/80">un asistente que lee por ti</span
					>.
				</p>
			</div>
			<div class="lg:col-span-7">
				<div class="flex flex-col gap-6">
					<div class="rounded-2xl border border-base-300 bg-base-200 p-6 lg:p-8">
						<p class="font-sans text-sm leading-relaxed text-base-content/80">
							<span class="text-base-content">Búsqueda manual de información.</span> Encontrar un dato
							específico entre miles de folios digitales y físicos consume horas que tus abogados no
							tienen.
						</p>
					</div>
					<div class="rounded-2xl border border-base-300 bg-base-200 p-6 lg:p-8">
						<p class="font-sans text-sm leading-relaxed text-base-content/80">
							<span class="text-base-content">Plazos que vencen sin alerta.</span> Sin un sistema que
							monitoree automáticamente cada fecha límite, un plazo procesal vencido es un caso perdido.
						</p>
					</div>
					<div class="rounded-2xl border border-base-300 bg-base-200 p-6 lg:p-8">
						<p class="font-sans text-sm leading-relaxed text-base-content/80">
							<span class="text-base-content">Notificaciones desconectadas.</span> Los responsables de
							cada informe no reciben alertas a tiempo. El seguimiento depende de que alguien recuerde
							revisar el sistema.
						</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<section class="w-full px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-6xl">
		<p class="mb-10 vanchi-eyebrow lg:mb-12">Cómo gaas lo resuelve</p>

		<div class="grid gap-16 lg:grid-cols-12 lg:gap-24">
			<div class="lg:col-span-5">
				<h2
					class="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] lg:text-5xl"
				>
					Un asistente que<br />
					<span class="text-accent">no olvida</span> un plazo
				</h2>
				<p class="mt-8 font-sans text-sm leading-relaxed text-base-content/60">
					Ordena los expedientes, avisa de cada vencimiento por WhatsApp y correo, y prepara los
					reportes de seguimiento. Tus abogados revisan, deciden y se concentran en lo que importa:
					la estrategia legal.
				</p>
			</div>

			<div class="lg:col-span-7">
				<div class="flex flex-col gap-3">
					{#each projects as project (project.slug)}
						<a
							href={resolve('/(main)/proyectos/[projectId]', { projectId: project.slug })}
							class="group block rounded-2xl border border-base-300 bg-base-200 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-base-content lg:p-8"
						>
							<div class="flex items-start justify-between gap-6">
								<div>
									<span
										class="mb-3 block font-sans text-sm font-medium tracking-normal text-secondary"
									>
										{project.client}
									</span>
									<p class="font-sans text-sm font-medium text-base-content">{project.name}</p>
									<p class="mt-1 max-w-md font-sans text-sm leading-relaxed text-base-content/60">
										{project.result}
									</p>
								</div>
								<span
									class="hidden shrink-0 font-sans text-sm text-base-content transition-transform duration-200 group-hover:translate-x-1 lg:inline"
								>
									Ver caso →
								</span>
							</div>
						</a>
					{/each}
				</div>

				<div class="mt-8 flex flex-wrap items-center gap-6">
					<a
						href="https://api.whatsapp.com/send/?phone=51985942670&text=Hola%20Ivan,%20quiero%20automatizar%20la%20gestion%20de%20expedientes%20de%20mi%20estudio."
						target="_blank"
						rel="external noopener noreferrer"
						class="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-base-content bg-base-content px-5 text-sm font-medium text-base-100 transition-all duration-200 hover:-translate-y-0.5"
					>
						Consultar por WhatsApp →
					</a>
					<p class="font-sans text-sm text-secondary">Respuesta en menos de 24 horas.</p>
				</div>
			</div>
		</div>
	</div>
</section>

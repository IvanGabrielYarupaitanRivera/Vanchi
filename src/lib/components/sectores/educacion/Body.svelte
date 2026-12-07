<script lang="ts">
	import { resolve } from '$app/paths';

	export interface EducationProject {
		slug: string;
		id: string;
		name: string;
		client: string;
		result: string;
	}

	let { projects }: { projects: readonly EducationProject[] } = $props();
</script>

<section class="w-full px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-6xl">
		<p class="mb-10 vanchi-eyebrow lg:mb-12">Dolor del sector</p>

		<div class="grid gap-16 lg:grid-cols-12 lg:gap-24">
			<div class="lg:col-span-5">
				<h2
					class="mb-8 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] lg:text-5xl"
				>
					Docentes saturados,<br />
					<span class="text-accent">alumnos</span> esperando
				</h2>
				<p class="font-sans text-sm leading-relaxed text-base-content/60">
					Tus docentes quieren enseñar. Pero repiten la misma respuesta 50 veces al día. Un agente
					no reemplaza al docente. Lo libera de lo repetitivo para que haga
					<span class="text-base-content/80">lo que solo un humano puede hacer</span>.
				</p>
			</div>
			<div class="lg:col-span-7">
				<div class="flex flex-col gap-6">
					<div class="rounded-2xl border border-base-300 bg-base-200 p-6 lg:p-8">
						<p class="font-sans text-sm leading-relaxed text-base-content/80">
							<span class="text-base-content">Consultas repetitivas sin respuesta.</span> Alumnos con
							dudas fuera de horario, docentes repitiendo la misma explicación decenas de veces. Un agente
							disponible 24/7 absorbe esa carga.
						</p>
					</div>
					<div class="rounded-2xl border border-base-300 bg-base-200 p-6 lg:p-8">
						<p class="font-sans text-sm leading-relaxed text-base-content/80">
							<span class="text-base-content">Carga administrativa que entierra la pedagogía.</span>
							Llenar planillas, actualizar registros, enviar comunicados. Tareas que un agente puede
							ejecutar mientras el equipo se concentra en los alumnos.
						</p>
					</div>
					<div class="rounded-2xl border border-base-300 bg-base-200 p-6 lg:p-8">
						<p class="font-sans text-sm leading-relaxed text-base-content/80">
							<span class="text-base-content">Falta de feedback inmediato.</span> Sin datos en tiempo
							real sobre la comprensión de los alumnos, el docente ajusta a ciegas. Un agente genera
							y corrige preguntas automáticamente, mostrando quién necesita ayuda.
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
					Asistentes que<br />
					<span class="text-accent">acompañan</span> a cada estudiante
				</h2>
				<p class="mt-8 font-sans text-sm leading-relaxed text-base-content/60">
					Un tutor IA que responde dudas académicas con conocimiento específico de cada curso. Una
					plataforma que genera preguntas automáticamente desde el contenido de la clase. Un sitio
					web que ordena las consultas de admisión. Mientras tanto, tus docentes hacen lo que mejor
					saben: enseñar. Y siempre pueden revisar y corregir lo que responde el asistente.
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
						href="https://api.whatsapp.com/send/?phone=51985942670&text=Hola%20Ivan,%20quiero%20automatizar%20procesos%20en%20mi%20institucion%20educativa."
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

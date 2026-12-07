<script lang="ts">
	import { resolve } from '$app/paths';

	export interface HealthProject {
		slug: string;
		id: string;
		name: string;
		client: string;
		result: string;
	}

	let { projects }: { projects: readonly HealthProject[] } = $props();
</script>

<section class="w-full px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-6xl">
		<p class="mb-10 vanchi-eyebrow lg:mb-12">Dolor del sector</p>

		<!-- Asimétrico: texto 5 cols + vacío 7 cols -->
		<div class="grid gap-16 lg:grid-cols-12 lg:gap-24">
			<div class="lg:col-span-5">
				<h2
					class="mb-8 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] lg:text-5xl"
				>
					El problema no es<br />
					<span class="text-accent">la tecnología</span>
				</h2>
				<p class="font-sans text-sm leading-relaxed text-base-content/60">
					Tus sistemas funcionan. Tu personal está capacitado. Pero cuando un paciente no confirma,
					cuando un administrativo pasa 4 horas al día llamando por teléfono, cuando el inventario
					farmacéutico se actualiza a mano... no es un problema de esfuerzo. Es un problema de
					<span class="text-base-content/80">diseño del proceso</span>.
				</p>
			</div>
			<div class="lg:col-span-7">
				<div class="flex flex-col gap-6">
					<div class="rounded-2xl border border-base-300 bg-base-200 p-6 lg:p-8">
						<p class="font-sans text-sm leading-relaxed text-base-content/80">
							<span class="text-base-content">Ausentismo de pacientes.</span> Muchas citas programadas
							terminan en inasistencia. Cada cita perdida es una hora facturable que no se recupera.
						</p>
					</div>
					<div class="rounded-2xl border border-base-300 bg-base-200 p-6 lg:p-8">
						<p class="font-sans text-sm leading-relaxed text-base-content/80">
							<span class="text-base-content">Sobrecarga administrativa.</span> El personal dedica horas
							a confirmar citas, actualizar calendarios y responder consultas repetitivas por teléfono.
							Tiempo que debería estar en atención al paciente.
						</p>
					</div>
					<div class="rounded-2xl border border-base-300 bg-base-200 p-6 lg:p-8">
						<p class="font-sans text-sm leading-relaxed text-base-content/80">
							<span class="text-base-content">Pacientes sin respuesta fuera de horario.</span> Tu clínica
							cierra a las 6pm. Tus pacientes buscan agendar a las 9pm. Sin un canal 24/7, pierdes cada
							consulta que llega después del horario laboral.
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
					Una recepción que<br />
					<span class="text-accent">nunca cierra</span>
				</h2>
				<p class="mt-8 font-sans text-sm leading-relaxed text-base-content/60">
					Un empleado digital no es otro sistema que tu personal tenga que operar. Confirma citas,
					revisa la disponibilidad en Google Calendar y responde dudas frecuentes mientras tu equipo
					atiende pacientes. La agenda y las decisiones médicas siguen en manos de la clínica.
				</p>
			</div>

			<div class="lg:col-span-7">
				<div class="flex flex-col gap-3">
					<!-- Proyectos indexados -->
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
						href="https://api.whatsapp.com/send/?phone=51985942670&text=Hola%20Ivan,%20quiero%20automatizar%20la%20gestion%20de%20citas%20de%20mi%20clinica."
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

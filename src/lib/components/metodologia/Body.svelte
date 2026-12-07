<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import encapShot from '$lib/assets/images/projects/encap/tutor-curso-encap.avif';
	import molaricShot from '$lib/assets/images/projects/molaric/conversacionWhatsapp.webp';

	const steps = [
		{
			title: 'Elegimos el puesto',
			text: 'Conversamos sobre tu operación y escogemos una tarea concreta y repetitiva. Un buen primer puesto se mide fácil: horas ahorradas, consultas atendidas o pendientes resueltos.'
		},
		{
			title: 'Le enseñamos tu empresa',
			text: 'Reunimos tus documentos, precios, procesos y forma de hablar. Definimos con tu equipo qué puede hacer solo, qué debe consultar y cuándo pasar el caso a una persona.'
		},
		{
			title: 'Lo probamos con quienes conocen el trabajo',
			text: 'Antes de abrirlo al público, tu equipo lo pone a prueba con casos reales. Corregimos hasta que responde como lo haría alguien de tu empresa.'
		},
		{
			title: 'Empieza a trabajar, con supervisión',
			text: 'Atiende por WhatsApp, por tu web o dentro de tus sistemas. Tu equipo ve lo que hace, puede intervenir en cualquier momento y aprueba las decisiones importantes.'
		},
		{
			title: 'Lo mejoramos con el uso',
			text: 'Revisamos contigo sus conversaciones y resultados. Ajustamos lo que falla y, cuando el primer puesto funciona, vemos si conviene sumar otro.'
		}
	] as const;

	const principles = [
		{
			title: 'Una tarea clara',
			text: 'Cada empleado digital tiene un objetivo concreto. Nada de asistentes que prometen hacerlo todo.'
		},
		{
			title: 'Tus documentos como base',
			text: 'Responde con la información de tu empresa. Si no sabe algo, lo dice y deriva el caso.'
		},
		{
			title: 'Las personas deciden',
			text: 'Pagos, diagnósticos, plazos o decisiones sensibles siempre pasan por alguien de tu equipo.'
		},
		{
			title: 'Todo queda registrado',
			text: 'Puedes revisar qué hizo, cuándo y por qué. Así es fácil corregirlo y confiar en él.'
		},
		{
			title: 'Tus datos, protegidos',
			text: 'Acceso solo a lo que necesita para su tarea, con controles del lado del servidor.'
		},
		{
			title: 'Pagas por resultados',
			text: 'Los proyectos avanzan por hitos que se pueden comprobar, no por horas de trabajo.'
		}
	] as const;
</script>

<!-- La diferencia -->
<section class="w-full px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16">
		<div class="lg:col-span-5">
			<p class="vanchi-eyebrow">La diferencia</p>
			<h2
				class="mt-4 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance lg:text-5xl"
			>
				Menos sistema que operar. <span class="text-accent">Más trabajo hecho.</span>
			</h2>
			<p class="mt-5 max-w-md text-sm leading-relaxed text-base-content/70 lg:text-base">
				Por dentro, a este método lo llamamos GaaS: Generative Agent as a Service. Por fuera, la
				idea es simple: recibir trabajo hecho, no otro sistema que operar.
			</p>
		</div>
		<div class="grid gap-3 lg:col-span-7">
			<div class="rounded-2xl border border-base-300 p-6 lg:p-8">
				<p class="text-sm text-secondary">Software tradicional</p>
				<p class="mt-3 text-base leading-relaxed text-base-content/75 lg:text-lg">
					Pagas una licencia y tu equipo tiene que aprender a usarlo, configurarlo y revisarlo todos
					los días. El valor depende de cuánto tiempo le dedique alguien.
				</p>
			</div>
			<div class="rounded-2xl border border-base-300 bg-neutral p-6 lg:p-8">
				<p class="text-sm text-secondary">Empleado digital</p>
				<p class="mt-3 text-base leading-relaxed text-base-content lg:text-lg">
					Recibe una tarea, la hace con tus documentos y tus herramientas, y le reporta a tu equipo.
					Las personas dejan de operar el sistema y pasan a supervisar el resultado.
				</p>
			</div>
		</div>
	</div>
</section>

<!-- Pasos -->
<section class="w-full bg-base-200 px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16">
		<div class="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
			<p class="vanchi-eyebrow">Paso a paso</p>
			<h2
				class="mt-4 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance lg:text-5xl"
			>
				Cinco pasos, <span class="text-accent">sin sorpresas</span>
			</h2>
			<p class="mt-5 max-w-md text-sm leading-relaxed text-base-content/70 lg:text-base">
				Empezamos pequeño, con un solo puesto, y crecemos solo cuando el primero demuestra que
				funciona.
			</p>
		</div>
		<ol class="border-t border-base-300 lg:col-span-7">
			{#each steps as step, i (step.title)}
				<li class="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-base-300 py-6 lg:py-7">
					<span
						class="font-display text-2xl leading-none font-semibold text-base-content/30 tabular-nums"
						aria-hidden="true">{i + 1}</span
					>
					<div>
						<h3 class="text-lg font-semibold text-base-content lg:text-xl">{step.title}</h3>
						<p class="mt-2 max-w-[56ch] text-sm leading-relaxed text-base-content/70 lg:text-base">
							{step.text}
						</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- Principios -->
<section class="w-full px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-6xl">
		<div class="max-w-2xl">
			<p class="vanchi-eyebrow">Nuestras reglas</p>
			<h2
				class="mt-4 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance lg:text-5xl"
			>
				Lo que cumple <span class="text-accent">cada empleado digital</span>
			</h2>
		</div>
		<ul class="mt-10 grid gap-x-12 border-t border-base-300 lg:mt-12 lg:grid-cols-2">
			{#each principles as principle, i (principle.title)}
				<li class="border-b border-base-300 py-6">
					<p
						class="text-xs font-medium tracking-wide text-secondary tabular-nums"
						aria-hidden="true"
					>
						{String(i + 1).padStart(2, '0')}
					</p>
					<h3 class="mt-2 text-lg font-semibold text-base-content">{principle.title}</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-base-content/70 lg:text-base">
						{principle.text}
					</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- Evidencia -->
<section class="w-full px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16">
		<div class="lg:col-span-5">
			<p class="vanchi-eyebrow">Lo que aprendimos</p>
			<h2
				class="mt-4 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance lg:text-5xl"
			>
				Un caso en uso y <span class="text-accent">uno que nos enseñó</span>
			</h2>
			<p class="mt-5 max-w-md text-sm leading-relaxed text-base-content/70 lg:text-base">
				Este método no salió de un libro. Salió de proyectos reales, de lo que funcionó y de lo que
				no.
			</p>
		</div>
		<div class="grid gap-3 lg:col-span-7">
			<a
				href={resolve('/(main)/proyectos/[projectId]', { projectId: 'encap' })}
				class="group block overflow-hidden rounded-2xl border border-base-300 bg-base-200 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-base-content motion-reduce:transition-none"
			>
				<img
					src={encapShot}
					alt=""
					loading="lazy"
					class="aspect-[16/9] w-full border-b border-base-300 object-cover"
				/>
				<div class="p-6 lg:p-8">
					<p class="text-sm text-secondary">En uso · ENCAP</p>
					<h3 class="mt-2 text-lg font-semibold text-base-content lg:text-xl">
						Un tutor de IA dentro de la plataforma educativa
					</h3>
					<p class="mt-2 text-sm leading-relaxed text-base-content/70 lg:text-base">
						Resuelve las dudas de los estudiantes con el contenido de cada curso, a cualquier hora.
						Un cliente real que lo usa en su día a día.
					</p>
					<span class="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-base-content">
						Ver caso
						<ArrowUpRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
					</span>
				</div>
			</a>
			<a
				href={resolve('/(main)/proyectos/[projectId]', { projectId: 'molaric' })}
				class="group block overflow-hidden rounded-2xl border border-base-300 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-base-content motion-reduce:transition-none"
			>
				<img
					src={molaricShot}
					alt=""
					loading="lazy"
					class="aspect-[16/9] w-full border-b border-base-300 object-cover"
				/>
				<div class="p-6 lg:p-8">
					<p class="text-sm text-secondary">Prototipo propio · Molaric</p>
					<h3 class="mt-2 text-lg font-semibold text-base-content lg:text-xl">
						Una recepcionista por WhatsApp que no consiguió clientes
					</h3>
					<p class="mt-2 text-sm leading-relaxed text-base-content/70 lg:text-base">
						Técnicamente funcionaba, pero nos enseñó lo más importante: la tecnología sola no basta.
						Un empleado digital tiene que encajar en cómo ya trabaja el equipo, no al revés.
					</p>
					<span class="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-base-content">
						Ver caso
						<ArrowUpRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
					</span>
				</div>
			</a>
		</div>
	</div>
</section>

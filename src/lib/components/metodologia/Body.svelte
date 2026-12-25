<script lang="ts">
	/**
	 * @component Body.svelte
	 * @description Método de Vanchi contado con ilustraciones: comparación, cinco pasos, cuatro
	 * reglas y dos casos. Una idea por bloque.
	 */
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import typewriter from '$lib/assets/images/site/metodo-maquina.avif';
	import robot from '$lib/assets/images/site/metodo-robot.avif';
	import badge from '$lib/assets/images/site/metodo-credencial.avif';
	import books from '$lib/assets/images/site/metodo-libros.avif';
	import checklist from '$lib/assets/images/site/metodo-prueba.avif';
	import headset from '$lib/assets/images/site/metodo-auriculares.avif';
	import plant from '$lib/assets/images/site/metodo-planta.avif';
	import stamp from '$lib/assets/images/site/metodo-sello.avif';
	import hand from '$lib/assets/images/site/metodo-pregunta.avif';
	import logbook from '$lib/assets/images/site/metodo-registro.avif';
	import padlock from '$lib/assets/images/site/metodo-candado.avif';
	import encapShot from '$lib/assets/images/projects/encap/tutor-curso-encap.avif';
	import molaricShot from '$lib/assets/images/projects/molaric/conversacionWhatsapp.webp';

	interface Item {
		art: string;
		width: number;
		height: number;
		title: string;
		line: string;
	}

	const steps: Item[] = [
		{
			art: badge,
			width: 327,
			height: 560,
			title: 'Elegimos el puesto',
			line: 'Una sola tarea.'
		},
		{
			art: books,
			width: 560,
			height: 480,
			title: 'Lo capacitamos',
			line: 'Con tus documentos.'
		},
		{
			art: checklist,
			width: 560,
			height: 470,
			title: 'Lo probamos',
			line: 'Con casos reales.'
		},
		{
			art: headset,
			width: 388,
			height: 560,
			title: 'Empieza a trabajar',
			line: 'Tu equipo supervisa.'
		},
		{
			art: plant,
			width: 343,
			height: 560,
			title: 'Mejora con el uso',
			line: 'Ajustamos lo que falla.'
		}
	];

	const rules: Item[] = [
		{
			art: stamp,
			width: 560,
			height: 510,
			title: 'Las personas deciden',
			line: 'Pagos, diagnósticos y plazos.'
		},
		{
			art: hand,
			width: 295,
			height: 560,
			title: 'Si\u00a0no\u00a0sabe, pregunta',
			line: 'Pasa el caso a tu equipo.'
		},
		{
			art: logbook,
			width: 560,
			height: 478,
			title: 'Todo queda registrado',
			line: 'Qué hizo y cuándo.'
		},
		{
			art: padlock,
			width: 363,
			height: 560,
			title: 'Tus datos, protegidos',
			line: 'Solo ve lo que necesita.'
		}
	];

	const cases = [
		{
			projectId: 'encap',
			shot: encapShot,
			width: 1495,
			height: 808,
			label: 'ENCAP · Hecho para un cliente',
			title: 'Un tutor que responde a los estudiantes',
			span: 'lg:col-span-7'
		},
		{
			projectId: 'molaric',
			shot: molaricShot,
			width: 1440,
			height: 1080,
			label: 'Molaric · Prototipo propio',
			title: 'Funcionaba, pero no consiguió clientes',
			span: 'lg:col-span-5'
		}
	];

	const heading =
		'font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance text-base-content lg:text-5xl';
</script>

<!-- La diferencia -->
<section class="w-full px-5 pb-20 lg:px-8 lg:pb-28" aria-label="La diferencia">
	<div class="mx-auto grid max-w-6xl gap-3 lg:grid-cols-12">
		<div
			class="grid grid-cols-[1fr_8rem] items-center gap-4 rounded-2xl border border-base-300 p-6 lg:col-span-5 lg:flex lg:flex-col lg:items-start lg:justify-between lg:gap-10 lg:p-10"
		>
			<img
				src={typewriter}
				alt=""
				width="560"
				height="550"
				class="order-last h-28 w-full object-contain lg:order-first lg:h-64 lg:w-auto"
			/>
			<div>
				<p class="text-sm text-secondary lg:text-base">Una herramienta</p>
				<h2
					class="mt-2 font-display text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-base-content lg:text-4xl"
				>
					La operas tú
				</h2>
			</div>
		</div>
		<div
			class="grid grid-cols-[1fr_8rem] items-center gap-4 rounded-2xl border border-base-300 bg-neutral p-6 lg:col-span-7 lg:flex lg:flex-row-reverse lg:items-end lg:justify-between lg:gap-6 lg:p-10"
		>
			<img
				src={robot}
				alt=""
				width="384"
				height="560"
				class="order-last h-48 w-full object-contain lg:order-first lg:h-80 lg:w-auto"
			/>
			<div>
				<p class="text-sm text-secondary lg:text-base">Un empleado digital</p>
				<h2
					class="mt-2 font-display text-3xl leading-[1.05] font-semibold tracking-[-0.03em] text-base-content lg:text-[2.75rem]"
				>
					Trabaja y <span class="block whitespace-nowrap text-accent">te reporta</span>
				</h2>
			</div>
		</div>
	</div>
</section>

<!-- Pasos -->
<section class="w-full bg-base-200 px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-6xl">
		<h2 class={heading}>
			Cinco pasos, <span class="text-accent">sin sorpresas</span>
		</h2>
		<!-- Escritorio: cinco columnas iguales, todo centrado y en una línea. -->
		<ol class="mt-4 lg:mt-14 lg:grid lg:grid-cols-5">
			{#each steps as step, i (step.title)}
				<li
					class="group grid grid-cols-[6.5rem_1fr] items-center gap-5 border-b border-base-300 py-5 last:border-b-0 lg:block lg:border-b-0 lg:py-0 lg:text-center"
				>
					<img
						src={step.art}
						alt=""
						width={step.width}
						height={step.height}
						loading="lazy"
						class="h-28 w-full object-contain lg:mx-auto lg:h-40 lg:w-40"
					/>
					<div class="lg:mt-8">
						<div class="hidden items-center lg:flex" aria-hidden="true">
							<span class="h-px flex-1 bg-base-400 group-first:invisible"></span>
							<span
								class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-base-content text-sm font-semibold text-base-100 tabular-nums"
								>{i + 1}</span
							>
							<span class="h-px flex-1 bg-base-400 group-last:invisible"></span>
						</div>
						<h3
							class="text-lg leading-snug font-semibold text-base-content lg:mt-5 lg:whitespace-nowrap"
						>
							<span class="text-secondary tabular-nums lg:hidden" aria-hidden="true">{i + 1}.</span>
							{step.title}
						</h3>
						<p class="mt-1 text-sm text-base-content/70 lg:text-base lg:whitespace-nowrap">
							{step.line}
						</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- Reglas -->
<section class="w-full px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-6xl">
		<h2 class={heading}>
			Tú tienes <span class="text-accent">el control</span>
		</h2>
		<ul class="mt-4 grid lg:mt-10 lg:grid-cols-2 lg:gap-x-16">
			{#each rules as rule (rule.title)}
				<li
					class="grid grid-cols-[6.5rem_1fr] items-center gap-5 border-b border-base-300 py-5 last:border-b-0 lg:grid-cols-[11rem_1fr] lg:gap-8 lg:py-10 lg:nth-3:border-b-0"
				>
					<img
						src={rule.art}
						alt=""
						width={rule.width}
						height={rule.height}
						loading="lazy"
						class="h-28 w-full object-contain lg:h-44"
					/>
					<div>
						<h3
							class="text-lg leading-snug font-semibold text-balance text-base-content lg:text-2xl"
						>
							{rule.title}
						</h3>
						<p class="mt-1 text-sm text-base-content/70 lg:mt-2 lg:text-base">{rule.line}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<!-- Casos -->
<section class="w-full px-5 pb-20 lg:px-8 lg:pb-28">
	<div class="mx-auto max-w-6xl">
		<h2 class={heading}>
			Lo aprendimos <span class="text-accent">haciéndolo</span>
		</h2>
		<div class="mt-8 grid gap-3 lg:mt-12 lg:grid-cols-12">
			{#each cases as item (item.projectId)}
				<a
					href={resolve('/(main)/proyectos/[projectId]', { projectId: item.projectId })}
					class="flex flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-200 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-base-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content motion-reduce:transition-none {item.span}"
				>
					<img
						src={item.shot}
						alt=""
						width={item.width}
						height={item.height}
						loading="lazy"
						class="h-52 w-full border-b border-base-300 object-cover object-top lg:h-80"
					/>
					<div class="flex flex-1 items-end justify-between gap-4 p-6 lg:p-8">
						<div>
							<p class="text-sm text-secondary">{item.label}</p>
							<h3
								class="mt-2 text-lg leading-snug font-semibold text-balance text-base-content lg:text-xl"
							>
								{item.title}
							</h3>
						</div>
						<ArrowUpRight
							class="h-5 w-5 shrink-0 text-base-content"
							strokeWidth={1.75}
							aria-hidden="true"
						/>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

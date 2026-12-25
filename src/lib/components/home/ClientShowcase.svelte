<script lang="ts">
	/**
	 * @component ClientShowcase.svelte
	 * @description Muro de logos con visor: al pasar el mouse (o tocar / usar flechas) sobre un
	 * cliente, el visor muestra una captura real del sistema y una línea de lo que hace.
	 */
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import { fade } from 'svelte/transition';

	import goreJunin from '$lib/assets/icons/logos/gore-junin.svg';
	import roosevelt from '$lib/assets/icons/logos/universidad-roosevelt.svg';
	import encap from '$lib/assets/icons/logos/encap.svg';
	import educere from '$lib/assets/icons/logos/colegio-educere.svg';
	import peralta from '$lib/assets/icons/logos/peralta-asociados.svg';
	import arcocasas from '$lib/assets/icons/logos/arcocasas.svg';

	import shotEncap from '$lib/assets/images/projects/encap/pantalla-principal-chat-encap.webp?w=1000&format=avif&quality=55&imagetools';
	import shotArcocasas from '$lib/assets/images/projects/arcocasas/pagina-principal-arcocasas.webp?w=1000&format=avif&quality=55&imagetools';
	import shotJunin360 from '$lib/assets/images/projects/junin360/junin360-dashboard-principal.webp?w=1000&format=avif&quality=55&imagetools';
	import shotFarmape from '$lib/assets/images/projects/farmape/pantalla-principal-farmape.webp?w=1000&format=avif&quality=55&imagetools';
	import shotEducere from '$lib/assets/images/projects/colegioEducere/pagina-principal-colegio-educere.webp?w=1000&format=avif&quality=55&imagetools';
	import texture from '$lib/assets/images/site/clientes-textura.avif';
	import shotPeralta from '$lib/assets/images/projects/peraltaAsociados/pagina-principal-peralta-asociados.webp?w=1000&format=avif&quality=55&imagetools';

	type ProjectSlug = 'encap' | 'junin360' | 'farmape' | 'colegio-educere' | 'peralta-asociados';

	interface Client {
		id: string;
		name: string;
		/** Nombre corto bajo el logo, para que quepa en móvil. */
		short: string;
		sector: string;
		product: string;
		text: string;
		logo: string;
		/** Filtro del logo en reposo (gris). */
		idle: string;
		/** Filtro del logo activo: color original, salvo logos blancos que se invierten. */
		active: string;
		shot: string;
		shotAlt: string;
		link: { project: ProjectSlug } | { external: string; label: string };
	}

	const clients: Client[] = [
		{
			id: 'encap',
			name: 'ENCAP',
			short: 'ENCAP',
			sector: 'Educación',
			product: 'Tutor de IA',
			text: 'Un tutor de IA dentro de su plataforma de cursos. Responde las dudas de los estudiantes con el contenido de cada curso, a cualquier hora.',
			logo: encap,
			idle: 'invert opacity-60',
			active: 'invert',
			shot: shotEncap,
			shotAlt: 'Pantalla del tutor de IA de ENCAP',
			link: { project: 'encap' }
		},
		{
			id: 'arcocasas',
			name: 'ArcoCasas',
			short: 'ArcoCasas',
			sector: 'Inmobiliaria',
			product: 'Web y ERP a medida',
			text: 'Su sitio web de lotes y un ERP que reúne ventas, cobranzas, personal y expedientes en un solo lugar. Incluye MarIA, una asistente que registra operaciones por chat con la aprobación del equipo.',
			logo: arcocasas,
			idle: 'grayscale opacity-60',
			active: '',
			shot: shotArcocasas,
			shotAlt: 'Página principal del sitio web de ArcoCasas',
			link: { external: 'https://www.arcocasas.com', label: 'Ver sitio web' }
		},
		{
			id: 'gore-junin',
			name: 'Gobierno Regional de Junín',
			short: 'GORE Junín',
			sector: 'Sector público',
			product: 'Junin360',
			text: 'Una plataforma para seguir los informes de control: quién es responsable, qué está pendiente y avisos a tiempo para que nada se venza.',
			logo: goreJunin,
			idle: 'grayscale contrast-125 opacity-60',
			active: '',
			shot: shotJunin360,
			shotAlt: 'Panel principal de Junin360',
			link: { project: 'junin360' }
		},
		{
			id: 'roosevelt',
			name: 'Universidad Roosevelt',
			short: 'U. Roosevelt',
			sector: 'Educación · Salud',
			product: 'Farmape, MediRoosevelt y ObstetraConecta',
			text: 'Tres apps con IA para sus escuelas de Farmacia, Medicina y Obstetricia. Farmape ganó el primer puesto en la Expociencia 2025-II.',
			logo: roosevelt,
			idle: 'grayscale opacity-60',
			active: '',
			shot: shotFarmape,
			shotAlt: 'Pantalla principal de Farmape',
			link: { project: 'farmape' }
		},
		{
			id: 'educere',
			name: 'Colegio Educere',
			short: 'Educere',
			sector: 'Educación',
			product: 'Sitio web institucional',
			text: 'Un sitio web que presenta sus niveles educativos y ordena el proceso de admisión para las familias.',
			logo: educere,
			idle: 'grayscale opacity-60',
			active: '',
			shot: shotEducere,
			shotAlt: 'Página principal del sitio web del Colegio Educere',
			link: { project: 'colegio-educere' }
		},
		{
			id: 'peralta',
			name: 'Peralta Asociados',
			short: 'Peralta',
			sector: 'Legal',
			product: 'Sitio web profesional',
			text: 'El sitio web del estudio de abogados en Huancavelica, pensado para mostrar su experiencia y facilitar que nuevos clientes los contacten.',
			logo: peralta,
			idle: 'invert opacity-60',
			active: 'invert',
			shot: shotPeralta,
			shotAlt: 'Página principal del sitio web de Peralta Asociados',
			link: { project: 'peralta-asociados' }
		}
	];

	let active = $state(0);
	const current = $derived(clients[active]);
	let tabEls: HTMLButtonElement[] = $state([]);

	function linkOf(client: Client) {
		return 'project' in client.link
			? {
					href: resolve('/(main)/proyectos/[projectId]', { projectId: client.link.project }),
					label: 'Ver caso',
					external: false
				}
			: { href: client.link.external, label: client.link.label, external: true };
	}
	const link = $derived(linkOf(current));

	/*
	 * Avance automático: la barra bajo el logo activo se llena en AUTOPLAY_MS y, al terminar
	 * su animación CSS, pasa al siguiente cliente. Se pausa con el mouse encima o el foco
	 * dentro, y fuera de pantalla. Si la persona elige un logo (clic, toque o teclado), el
	 * avance se detiene: toma el control.
	 */
	const AUTOPLAY_MS = 6000;
	let rootEl: HTMLDivElement | undefined = $state();
	let autoplay = $state(true);
	let hovering = $state(false);
	let focused = $state(false);
	let inView = $state(false);
	const paused = $derived(hovering || focused || !inView);

	$effect(() => {
		if (!rootEl) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) autoplay = false;
		const observer = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), {
			threshold: 0.35
		});
		observer.observe(rootEl);
		return () => observer.disconnect();
	});

	function choose(i: number) {
		active = i;
		autoplay = false;
	}

	function onKeydown(event: KeyboardEvent, i: number) {
		const keys: Record<string, number> = {
			ArrowRight: i + 1,
			ArrowLeft: i - 1,
			Home: 0,
			End: clients.length - 1
		};
		if (!(event.key in keys)) return;
		event.preventDefault();
		choose((keys[event.key] + clients.length) % clients.length);
		tabEls[active]?.focus();
	}

	/* Cursor "Ver caso": sigue al puntero dentro de la captura (solo con mouse). */
	let cursor = $state({ x: 0, y: 0, visible: false });

	function moveCursor(event: PointerEvent) {
		if (event.pointerType !== 'mouse') return;
		const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
		cursor = { x: event.clientX - box.left, y: event.clientY - box.top, visible: true };
	}
</script>

<div
	bind:this={rootEl}
	role="presentation"
	class="relative mx-auto max-w-6xl pt-10 pb-20 lg:pt-12 lg:pb-28"
	onmouseenter={() => (hovering = true)}
	onmouseleave={() => (hovering = false)}
	onfocusin={() => (focused = true)}
	onfocusout={() => (focused = false)}
>
	<p class="text-center text-sm text-secondary">
		Organizaciones que ya usan sistemas hechos por Vanchi
	</p>

	<!-- Logos (pestañas) -->
	<div
		role="tablist"
		aria-label="Clientes"
		class="mt-6 grid grid-cols-3 gap-2 lg:grid-cols-6 lg:gap-3"
	>
		{#each clients as client, i (client.id)}
			{@const selected = i === active}
			<button
				bind:this={tabEls[i]}
				type="button"
				role="tab"
				id="cliente-{client.id}"
				aria-selected={selected}
				aria-controls="visor-clientes"
				tabindex={selected ? 0 : -1}
				class="group relative flex h-24 flex-col items-center justify-center gap-2.5 rounded-2xl border px-2 transition-colors duration-200 lg:h-28 {selected
					? 'border-base-content bg-base-200'
					: 'border-base-300 bg-base-100 hover:border-base-content/40'}"
				onmouseenter={() => (active = i)}
				onclick={() => choose(i)}
				onkeydown={(e) => onKeydown(e, i)}
			>
				{#if selected && autoplay}
					<!-- Progreso del avance automático: al llenarse, pasa al siguiente. -->
					<span
						class="absolute inset-x-4 bottom-2 h-px overflow-hidden rounded-full bg-base-300"
						aria-hidden="true"
					>
						<span
							class="vanchi-progress block h-full origin-left bg-base-content"
							style:animation-duration="{AUTOPLAY_MS}ms"
							style:animation-play-state={paused ? 'paused' : 'running'}
							onanimationend={() => (active = (active + 1) % clients.length)}
						></span>
					</span>
				{/if}
				<img
					src={client.logo}
					alt=""
					width="88"
					height="32"
					class="h-8 w-auto max-w-22 object-contain transition-[filter,opacity] duration-300 lg:h-9 {selected
						? client.active
						: client.idle}"
					loading="lazy"
				/>
				<span
					class="text-center text-xs leading-tight transition-colors duration-200 {selected
						? 'text-base-content'
						: 'text-secondary'}"
				>
					<span class="lg:hidden">{client.short}</span>
					<span class="hidden lg:inline">{client.name}</span>
				</span>
			</button>
		{/each}
	</div>

	<!-- Visor -->
	<div class="relative">
		<!--
		Textura punteada solo en los márgenes (escritorio). Es más ancha que el contenido y su
		centro es transparente; el visor opaco tapa el resto, así que nunca queda detrás del texto.
	-->
		<img
			src={texture}
			alt=""
			aria-hidden="true"
			class="pointer-events-none absolute top-1/2 left-1/2 hidden h-[150%] w-[min(100vw,100rem)] max-w-none -translate-x-1/2 -translate-y-1/2 mask-y-from-60% object-cover opacity-10 lg:block"
			loading="lazy"
			decoding="async"
		/>
		<div
			id="visor-clientes"
			role="tabpanel"
			aria-labelledby="cliente-{current.id}"
			class="relative mt-3 grid gap-5 rounded-2xl border border-base-300 bg-base-200 p-3 lg:mt-4 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-4"
		>
			<!-- Captura en marco de navegador -->
			<div class="overflow-hidden rounded-xl border border-base-300 bg-base-100 lg:col-span-7">
				<div class="flex h-8 items-center gap-1.5 border-b border-base-300 px-3" aria-hidden="true">
					<span class="h-2 w-2 rounded-full bg-base-300"></span>
					<span class="h-2 w-2 rounded-full bg-base-300"></span>
					<span class="h-2 w-2 rounded-full bg-base-300"></span>
					<span class="ml-2 truncate text-[11px] text-secondary">{current.product}</span>
				</div>
				<!-- eslint-disable svelte/no-navigation-without-resolve -- linkOf() ya aplica resolve(); los externos son URL absolutas -->
				<a
					href={link.href}
					target={link.external ? '_blank' : undefined}
					rel={link.external ? 'external noopener noreferrer' : undefined}
					aria-label="{link.label}: {current.name}"
					tabindex="-1"
					class="relative block aspect-16/10 overflow-hidden pointer-fine:cursor-none"
					onpointermove={moveCursor}
					onpointerleave={() => (cursor.visible = false)}
				>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
					<!-- Cursor minimalista: una píldora pequeña que reemplaza al puntero. -->
					<span
						class="pointer-events-none absolute top-0 left-0 z-10 inline-flex items-center gap-1 rounded-full bg-base-content px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-base-100 transition-[opacity,scale] duration-200 pointer-coarse:hidden {cursor.visible
							? 'scale-100 opacity-100'
							: 'scale-75 opacity-0'}"
						style:transform="translate({cursor.x}px, {cursor.y}px) translate(-50%, -50%)"
						aria-hidden="true"
					>
						{link.label}
						<ArrowUpRight class="h-3 w-3" strokeWidth={2} />
					</span>
					{#each clients as client, i (client.id)}
						<img
							src={client.shot}
							alt={i === active ? client.shotAlt : ''}
							aria-hidden={i !== active}
							class="absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ease-out motion-reduce:transition-none {i ===
							active
								? 'opacity-100'
								: 'opacity-0'}"
							loading="lazy"
							decoding="async"
						/>
					{/each}
				</a>
			</div>

			<!-- Descripción -->
			<div class="px-2 pb-3 lg:col-span-5 lg:px-0 lg:pr-6 lg:pb-0">
				{#key current.id}
					<div in:fade={{ duration: 250 }}>
						<p class="text-sm text-secondary">{current.sector}</p>
						<h2
							class="mt-2 font-display text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance text-base-content lg:text-3xl"
						>
							{current.name}
						</h2>
						<p
							class="mt-3 inline-flex rounded-full border border-base-300 bg-base-100 px-3 py-1 text-xs font-medium text-base-content"
						>
							{current.product}
						</p>
						<p class="mt-4 text-sm leading-relaxed text-base-content/70 lg:text-base">
							{current.text}
						</p>
						<!-- eslint-disable svelte/no-navigation-without-resolve -- linkOf() ya aplica resolve(); los externos son URL absolutas -->
						<a
							href={link.href}
							target={link.external ? '_blank' : undefined}
							rel={link.external ? 'external noopener noreferrer' : undefined}
							class="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-base-content underline-offset-4 hover:underline"
						>
							<!-- eslint-enable svelte/no-navigation-without-resolve -->
							{link.label}
							<ArrowUpRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
						</a>
					</div>
				{/key}
			</div>
		</div>
	</div>
</div>

<style>
	.vanchi-progress {
		animation-name: vanchi-progress;
		animation-timing-function: linear;
		animation-fill-mode: forwards;
	}

	@keyframes vanchi-progress {
		from {
			transform: scaleX(0);
		}
		to {
			transform: scaleX(1);
		}
	}
</style>

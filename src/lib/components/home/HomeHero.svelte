<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';
	import floatChat from '$lib/assets/images/site/hero-flotante-chat.avif';
	import floatTile from '$lib/assets/images/site/hero-flotante-ficha.avif';
	import floatSheet from '$lib/assets/images/site/hero-flotante-hoja.avif';
	import floatPlane from '$lib/assets/images/site/hero-flotante-avion.avif';
	import heroClouds from '$lib/assets/images/site/hero-nubes.avif';
	import heroMountains from '$lib/assets/images/site/hero-cordillera.avif';
	import heroMountainsMobile from '$lib/assets/images/site/hero-cordillera.avif?w=960&format=avif&quality=50&imagetools';
	import { BLANK_IMAGE } from '$lib/constants/images';
	import ClientShowcase from './ClientShowcase.svelte';

	type FloatId = 'chat' | 'plane' | 'sheet' | 'tile';

	/**
	 * Elementos flotantes del cielo. Dos por lado: uno alto y en el borde, otro bajo y algo
	 * más adentro (a la altura del párrafo, más angosto que el titular). Nunca detrás del texto.
	 */
	const floats: {
		id: FloatId;
		src: string;
		depth: number;
		pos: string;
		size: string;
		tilt: string;
		drift: string;
	}[] = [
		{
			id: 'chat',
			src: floatChat,
			depth: 0.8,
			pos: 'top-28 left-[max(2.5rem,calc(50%-40rem))]',
			size: 'w-[clamp(4.5rem,6.5vw,6.25rem)]',
			tilt: '-rotate-6',
			drift: 'vanchi-float-b'
		},
		{
			id: 'plane',
			src: floatPlane,
			depth: 1.4,
			pos: 'top-120 left-[max(3rem,calc(50%-32rem))]',
			size: 'w-[clamp(5rem,7vw,7rem)]',
			tilt: '',
			drift: 'vanchi-float-a'
		},
		{
			id: 'sheet',
			src: floatSheet,
			depth: 1,
			pos: 'top-32 right-[max(2.5rem,calc(50%-40rem))]',
			size: 'w-[clamp(3.5rem,5vw,5rem)]',
			tilt: 'rotate-6',
			drift: 'vanchi-float-a'
		},
		{
			id: 'tile',
			src: floatTile,
			depth: 1.6,
			pos: 'top-116 right-[max(3.5rem,calc(50%-31rem))]',
			size: 'w-[clamp(3.5rem,4.5vw,4.5rem)]',
			tilt: '',
			drift: 'vanchi-float-b'
		}
	];

	let heroEl: HTMLElement | undefined = $state();
	let reacting = $state<Partial<Record<FloatId, boolean>>>({});

	const MAGNET_RADIUS = 170;
	const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	function onPointerMove(event: MouseEvent) {
		if (!heroEl || reducedMotion()) return;
		const rect = heroEl.getBoundingClientRect();
		if (event.clientY > rect.bottom) return;

		// Parallax: cada capa se desplaza en sentido contrario al cursor, según su profundidad.
		const dx = (event.clientX - rect.left) / rect.width - 0.5;
		const dy = (event.clientY - rect.top) / rect.height - 0.5;
		for (const layer of heroEl.querySelectorAll<HTMLElement>('[data-depth]')) {
			const depth = Number(layer.dataset.depth ?? 1);
			layer.style.translate = `${(-dx * 14 * depth).toFixed(1)}px ${(-dy * 14 * depth).toFixed(1)}px`;
		}

		// Imán: si el cursor está cerca, el ícono se deja atraer hacia él y se inclina un poco.
		for (const el of heroEl.querySelectorAll<HTMLElement>('[data-magnet]')) {
			const box = (el.parentElement ?? el).getBoundingClientRect();
			const mx = event.clientX - (box.left + box.width / 2);
			const my = event.clientY - (box.top + box.height / 2);
			const pull = Math.max(0, 1 - Math.hypot(mx, my) / MAGNET_RADIUS);
			el.style.translate = `${(mx * 0.35 * pull).toFixed(1)}px ${(my * 0.35 * pull).toFixed(1)}px`;
			el.style.rotate = `${(mx * 0.08 * pull).toFixed(1)}deg`;
		}
	}

	function react(id: FloatId) {
		if (reducedMotion() || reacting[id]) return;
		reacting[id] = true;
	}
</script>

<svelte:window onmousemove={onPointerMove} />

<!--
	El header es sticky y ocupa su alto en el flujo (4.75rem / 5.5rem en lg). El margen negativo
	mete el hero debajo, para que el paisaje empiece en el tope de la ventana.
-->
<section
	bind:this={heroEl}
	class="relative -mt-19 overflow-hidden bg-base-100 px-5 lg:-mt-22 lg:px-8"
>
	<!--
		Escritorio: el paisaje va en dos capas del mismo dibujo (el centro es papel vacío).
		· Nubes: ancladas arriba, se funden hacia abajo y hacia el header.
		· Cordillera: anclada abajo, a todo el ancho. Su pico más alto está a 298/1376 del ancho
		  sobre el borde inferior, así que el padding inferior del texto (21.7vw + 3rem) la deja
		  siempre debajo de los botones, nunca detrás del texto.
	-->
	<div class="relative -mx-5 px-5 lg:-mx-8 lg:px-8">
		<div class="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
			<picture>
				<source media="(min-width: 1024px)" srcset={heroClouds} />
				<img
					src={BLANK_IMAGE}
					alt=""
					class="absolute top-0 left-0 h-auto w-full mask-t-from-75% mask-b-from-40% mix-blend-multiply"
					fetchpriority="high"
				/>
			</picture>
			<picture>
				<source media="(min-width: 1024px)" srcset={heroMountains} />
				<img
					src={BLANK_IMAGE}
					alt=""
					class="absolute bottom-0 left-0 h-auto w-full mask-t-from-70% mask-b-from-85% mix-blend-multiply"
					fetchpriority="high"
				/>
			</picture>
		</div>

		<!--
		Los íconos van en su propia capa, por encima del bloque de texto para poder recibir el
		cursor. El paisaje queda aparte, detrás: si compartiera esta capa (z-10 crea un contexto
		aislado), su mix-blend-multiply dejaría de mezclarse y su papel taparía el titular.
	-->
		<div class="pointer-events-none absolute inset-0 z-10 hidden lg:block" aria-hidden="true">
			<!--
			Elementos flotantes (AVIF con alfa real). Tres capas por ícono:
			parallax (data-depth) → imán + reacción al clic (button) → flotación lenta (img).
			Cada una usa su propia propiedad, así los movimientos se suman sin pisarse.
		-->
			{#each floats as float (float.id)}
				<div data-depth={float.depth} class="absolute {float.pos}">
					<button
						type="button"
						tabindex="-1"
						data-magnet
						class="pointer-events-auto block cursor-pointer transition-[translate,rotate] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] {reacting[
							float.id
						]
							? `vanchi-react vanchi-react-${float.id}`
							: ''}"
						onclick={() => react(float.id)}
						onanimationend={(e) => {
							if (e.target === e.currentTarget) reacting[float.id] = false;
						}}
					>
						<picture>
							<source media="(min-width: 1024px)" srcset={float.src} />
							<img
								src={BLANK_IMAGE}
								alt=""
								class="{float.size} {float.tilt} {float.drift}"
								draggable="false"
							/>
						</picture>
					</button>
				</div>
			{/each}
		</div>

		<div
			class="relative mx-auto max-w-5xl pt-31 pb-10 text-center lg:pt-46 lg:pb-[calc(21.7vw+3rem)]"
		>
			<h1
				class="font-display text-5xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance lg:text-[clamp(3.5rem,6.5vw,6rem)]"
			>
				<span class="text-base-content">Empleados digitales</span>
				<br />
				<span class="text-accent">para tu empresa.</span>
			</h1>

			<p
				class="mx-auto mt-6 max-w-md text-base leading-relaxed text-pretty text-base-content/70 lg:mt-8 lg:max-w-xl lg:text-xl"
			>
				Asistentes de IA que conocen tus documentos y hacen tareas concretas. Tu equipo supervisa y
				decide.
			</p>

			<div
				class="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:mt-10"
			>
				<a
					href={resolve('/(main)/contacto')}
					class="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-base-content bg-base-content px-7 text-sm font-medium text-base-100 transition-all duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content motion-reduce:transition-none lg:h-14 lg:text-base"
				>
					Agenda una conversación
					<ArrowRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
				</a>
				<a
					href={resolve('/(main)/proyectos')}
					class="inline-flex h-12 items-center justify-center rounded-full border border-base-300 bg-base-100 px-7 text-sm font-medium text-base-content transition-colors duration-200 hover:border-base-content lg:h-14 lg:text-base"
				>
					Ver casos reales
				</a>
			</div>
		</div>
	</div>

	<!-- Móvil: la cordillera como banda bajo los botones, nunca detrás del titular. -->
	<div class="relative -mx-5 aspect-11/5 overflow-hidden lg:hidden" aria-hidden="true">
		<picture>
			<source media="(min-width: 1024px)" srcset={BLANK_IMAGE} />
			<img
				src={heroMountainsMobile}
				width="1376"
				height="368"
				alt=""
				fetchpriority="high"
				class="absolute bottom-0 left-1/2 w-[170%] max-w-none -translate-x-1/2 mask-t-from-60% mask-b-from-85% mix-blend-multiply"
			/>
		</picture>
	</div>

	<!-- Prueba: muro de logos con visor de cada sistema -->
	<ClientShowcase />
</section>

<style>
	/*
	 * Reacciones al clic. Animan `transform`, que se compone con `translate` / `rotate` del imán,
	 * así el ícono reacciona desde donde esté. Globales porque la clase se arma en tiempo de ejecución.
	 */
	:global(.vanchi-react-chat) {
		animation: vanchi-react-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
	}
	:global(.vanchi-react-plane) {
		animation: vanchi-react-fly 1.8s cubic-bezier(0.45, 0, 0.25, 1);
	}
	:global(.vanchi-react-sheet) {
		animation: vanchi-react-flip 0.9s cubic-bezier(0.45, 0, 0.25, 1);
	}
	:global(.vanchi-react-tile) {
		transform-origin: 85% 95%;
		animation: vanchi-react-fall 1.4s cubic-bezier(0.45, 0, 0.25, 1);
	}

	/* Burbuja: "pop" de mensaje recién llegado. */
	@keyframes -global-vanchi-react-pop {
		0% {
			transform: scale(1);
		}
		30% {
			transform: scale(1.22);
		}
		55% {
			transform: scale(0.92);
		}
		75% {
			transform: scale(1.06);
		}
		100% {
			transform: scale(1);
		}
	}

	/* Avión: sale volando en su dirección y vuelve a entrar despacio ("tarea enviada"). */
	@keyframes -global-vanchi-react-fly {
		0% {
			transform: translate(0, 0) rotate(0);
			opacity: 1;
		}
		8% {
			transform: translate(-12px, 8px) rotate(4deg);
			opacity: 1;
		}
		40% {
			transform: translate(70vw, -45vh) rotate(-8deg) scale(0.7);
			opacity: 0;
		}
		41% {
			transform: translate(-18vw, 14vh) rotate(0) scale(0.8);
			opacity: 0;
		}
		100% {
			transform: translate(0, 0) rotate(0) scale(1);
			opacity: 1;
		}
	}

	/* Hoja: se voltea como una página. */
	@keyframes -global-vanchi-react-flip {
		0% {
			transform: perspective(600px) rotateY(0);
		}
		100% {
			transform: perspective(600px) rotateY(360deg);
		}
	}

	/* Ficha: cae como un dominó, rebota y se vuelve a parar. */
	@keyframes -global-vanchi-react-fall {
		0% {
			transform: rotate(0);
		}
		30% {
			transform: rotate(84deg);
		}
		40% {
			transform: rotate(72deg);
		}
		48% {
			transform: rotate(84deg);
		}
		70% {
			transform: rotate(84deg);
		}
		100% {
			transform: rotate(0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		:global(.vanchi-react) {
			animation: none !important;
		}
	}
</style>

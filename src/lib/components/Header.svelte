<script lang="ts">
	/**
	 * @component Header.svelte
	 * @description Header que cambia de forma al desplazar.
	 * - Arriba: barra ancha y transparente, integrada con el hero.
	 * - Al bajar: se compacta en una píldora flotante con fondo sólido.
	 * - Sobre secciones oscuras (`data-header="dark"`) la píldora se invierte a clara para
	 *   no perderse; sobre fondo claro es oscura.
	 * - Móvil: menú a pantalla completa con enlaces grandes que entran escalonados.
	 * La transición no anima el ancho: el fondo se recorta (clip-path) y la marca y el botón se
	 * deslizan (translate). Así nada se recalcula en cada cuadro y el menú queda siempre al centro.
	 * La altura exterior no cambia nunca (el hero usa -mt-19 / lg:-mt-22 para subir debajo).
	 */
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { afterNavigate } from '$app/navigation';
	import { ArrowRight, ArrowUpRight } from '@lucide/svelte';
	import { untrack } from 'svelte';
	import { fade, fly } from 'svelte/transition';
	import icon from '$lib/assets/icons/icon.svg';

	const links = [
		{ route: '/(main)/proyectos', path: '/proyectos', label: 'Casos' },
		{ route: '/(main)/metodologia', path: '/metodologia', label: 'Método' },
		{ route: '/(main)/precios', path: '/precios', label: 'Precios' },
		{ route: '/(chat)/chat', path: '/chat', label: 'Chat' }
	] as const;

	let mobileOpen = $state(false);
	let scrolled = $state(false);
	let overDark = $state(false);
	let menuButton: HTMLButtonElement | undefined = $state();
	let menuPanel: HTMLDivElement | undefined = $state();

	/** Con fondo (píldora) solo al bajar y con el menú cerrado. */
	const filled = $derived(scrolled && !mobileOpen);
	/** Texto claro: menú abierto, píldora oscura sobre fondo claro, o barra sobre fondo oscuro. */
	const inverse = $derived(mobileOpen || (filled ? !overDark : overDark));

	/** Curva compartida por el fondo, la marca y el botón: deben moverse como una sola pieza. */
	const glide = 'duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none';

	function isActive(path: string) {
		return page.url.pathname === path || page.url.pathname.startsWith(`${path}/`);
	}

	function closeMenu(restoreFocus = true) {
		mobileOpen = false;
		if (restoreFocus) menuButton?.focus();
	}

	/** Lee el scroll y qué hay debajo del header (una vez por frame). */
	function measure() {
		// Umbral distinto al bajar y al subir, para que no parpadee cerca del tope.
		scrolled = window.scrollY > (scrolled ? 8 : 24);
		const probe = 44; // centro vertical aproximado de la píldora
		overDark = [...document.querySelectorAll<HTMLElement>('[data-header="dark"]')].some((el) => {
			const rect = el.getBoundingClientRect();
			return rect.top <= probe && rect.bottom >= probe;
		});
	}

	$effect(() => {
		let frame = 0;
		const onScroll = () => {
			if (frame) return;
			frame = requestAnimationFrame(() => {
				frame = 0;
				measure();
			});
		};
		untrack(measure);
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	});

	// Menú abierto: bloquea el scroll del fondo y lleva el foco al panel.
	$effect(() => {
		if (!mobileOpen) return;
		const root = document.documentElement;
		const previous = root.style.overflow;
		root.style.overflow = 'hidden';
		menuPanel?.focus();
		return () => {
			root.style.overflow = previous;
		};
	});

	afterNavigate(() => {
		mobileOpen = false;
		requestAnimationFrame(measure);
	});
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && mobileOpen && closeMenu()} />

<header class="sticky top-0 z-50 h-19 w-full px-3 pt-3 font-sans lg:h-22 lg:px-6 lg:pt-4">
	<!-- --inset: lo que se recoge cada lado para pasar de la barra ancha a la píldora de 42rem. -->
	<div
		class="@container relative z-50 mx-auto h-14 max-w-6xl transition-colors duration-200 [--inset:max(0px,(100cqw-42rem)/2)] motion-reduce:transition-none lg:h-16 {inverse
			? 'text-base-100'
			: 'text-base-content'}"
	>
		<!-- Fondo de la píldora -->
		<div
			class="absolute inset-0 transition-[clip-path,opacity,background-color] [transition-duration:500ms,200ms,200ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none {overDark
				? 'bg-base-100'
				: 'bg-base-content'} {filled
				? 'opacity-100 [clip-path:inset(0_var(--inset)_round_4rem)]'
				: 'opacity-0 [clip-path:inset(0_0px_round_4rem)]'}"
			aria-hidden="true"
		></div>

		<div class="relative flex h-full items-center justify-between">
			<!-- Marca: el logo se pinta con el color del texto (máscara) -->
			<a
				href={resolve('/')}
				onclick={() => (mobileOpen = false)}
				class="flex shrink-0 items-center gap-2.5 rounded-full transition-[translate] will-change-[translate] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current {glide} {filled
					? 'translate-x-[calc(var(--inset)+1.25rem)] lg:translate-x-[calc(var(--inset)+1.5rem)]'
					: 'translate-x-2'}"
				aria-label="Vanchi — Inicio"
			>
				<span
					class="h-7 w-7 bg-current lg:h-8 lg:w-8"
					style:mask={`url("${icon}") center / contain no-repeat`}
					style:-webkit-mask={`url("${icon}") center / contain no-repeat`}
					aria-hidden="true"
				></span>
				<span class="font-display text-base font-bold tracking-[-0.01em]">Vanchi</span>
			</a>

			<!-- Navegación desktop -->
			<nav
				class="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex"
				aria-label="Navegación principal"
			>
				{#each links as link (link.path)}
					{@const active = isActive(link.path)}
					<a
						href={resolve(link.route)}
						aria-current={active ? 'page' : undefined}
						class="group relative rounded-full px-3.5 py-2 text-sm font-medium transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-current {active
							? 'opacity-100'
							: 'opacity-65 hover:opacity-100'}"
					>
						{link.label}
						<span
							class="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-current transition-all duration-200 {active
								? 'scale-100 opacity-100'
								: 'scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-40'}"
							aria-hidden="true"
						></span>
					</a>
				{/each}
			</nav>

			<!-- Acciones desktop -->
			<div
				class="hidden items-center transition-[translate] will-change-[translate] lg:flex {glide} {filled
					? 'translate-x-[calc(-1*var(--inset)-0.5rem)]'
					: 'translate-x-0'}"
			>
				<a
					href={resolve('/(main)/contacto')}
					class="group inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current motion-reduce:transition-none {inverse
						? 'bg-base-100 text-base-content'
						: 'bg-base-content text-base-100'}"
				>
					Hablemos
					<ArrowRight
						class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
						strokeWidth={1.75}
						aria-hidden="true"
					/>
				</a>
			</div>

			<!-- Botón de menú móvil: dos líneas que se cruzan -->
			<button
				bind:this={menuButton}
				type="button"
				class="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-[translate,color,background-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current motion-reduce:transition-none lg:hidden {filled
					? 'translate-x-[calc(-1*var(--inset)-0.375rem)]'
					: 'translate-x-0'} {inverse
					? 'bg-base-100 text-base-content'
					: 'bg-base-content text-base-100'}"
				aria-expanded={mobileOpen}
				aria-controls="mobile-menu"
				aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
				onclick={() => (mobileOpen = !mobileOpen)}
			>
				<span
					class="absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 {mobileOpen
						? 'rotate-45'
						: '-translate-y-[3.5px]'}"
				></span>
				<span
					class="absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 {mobileOpen
						? '-rotate-45'
						: 'translate-y-[3.5px]'}"
				></span>
			</button>
		</div>
	</div>

	<!-- Menú móvil a pantalla completa -->
	{#if mobileOpen}
		<div
			id="mobile-menu"
			bind:this={menuPanel}
			tabindex="-1"
			transition:fade={{ duration: 220 }}
			class="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-base-content px-5 pt-28 pb-8 text-base-100 outline-none lg:hidden"
		>
			<nav aria-label="Navegación móvil" class="flex-1">
				<ul class="flex flex-col">
					{#each [{ route: '/', path: '/', label: 'Inicio' } as const, ...links] as link, i (link.path)}
						{@const active = link.path === '/' ? page.url.pathname === '/' : isActive(link.path)}
						<li in:fly={{ y: 18, duration: 420, delay: 60 + i * 45 }}>
							<a
								href={resolve(link.route)}
								aria-current={active ? 'page' : undefined}
								onclick={() => (mobileOpen = false)}
								class="flex items-center justify-between border-b border-base-100/10 py-4 font-display text-3xl font-semibold tracking-[-0.02em] transition-opacity duration-200 {active
									? 'opacity-100'
									: 'opacity-60 hover:opacity-100'}"
							>
								{link.label}
								{#if active}
									<span class="h-2 w-2 rounded-full bg-accent" aria-hidden="true"></span>
								{:else}
									<ArrowUpRight class="h-5 w-5 opacity-50" strokeWidth={1.5} aria-hidden="true" />
								{/if}
							</a>
						</li>
					{/each}
				</ul>
			</nav>

			<div class="mt-10 grid gap-2" in:fly={{ y: 18, duration: 420, delay: 380 }}>
				<a
					href={resolve('/(main)/contacto')}
					onclick={() => (mobileOpen = false)}
					class="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-base-100 px-5 font-medium text-base-content"
				>
					Hablemos
					<ArrowRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
				</a>
			</div>
		</div>
	{/if}
</header>

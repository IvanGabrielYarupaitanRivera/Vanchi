<script lang="ts">
	/**
	 * @component Header.svelte
	 * @description Header que cambia de forma al desplazar.
	 * - Arriba: barra ancha y transparente, integrada con el hero.
	 * - Al bajar: se compacta en una píldora flotante con fondo y blur.
	 * - Sobre secciones oscuras (`data-header="dark"`) la píldora se invierte a clara para
	 *   no perderse; sobre fondo claro es oscura.
	 * - Móvil: menú a pantalla completa con enlaces grandes que entran escalonados.
	 * La altura exterior no cambia nunca (el hero usa -mt-19 / lg:-mt-22 para subir debajo).
	 */
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { afterNavigate } from '$app/navigation';
	import { ArrowRight, ArrowUpRight } from '@lucide/svelte';
	import { fade, fly } from 'svelte/transition';
	import icon from '$lib/assets/icons/icon.svg';

	const links = [
		{ route: '/(main)/proyectos', path: '/proyectos', label: 'Casos' },
		{ route: '/(main)/metodologia', path: '/metodologia', label: 'Método' },
		{ route: '/(main)/precios', path: '/precios', label: 'Precios' }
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

	function isActive(path: string) {
		return page.url.pathname === path || page.url.pathname.startsWith(`${path}/`);
	}

	function closeMenu(restoreFocus = true) {
		mobileOpen = false;
		if (restoreFocus) menuButton?.focus();
	}

	/** Lee el scroll y qué hay debajo del header (una vez por frame). */
	function measure() {
		scrolled = window.scrollY > 16;
		const probe = 44; // centro vertical aproximado de la píldora
		overDark = [...document.querySelectorAll<HTMLElement>('[data-header="dark"]')].some((el) => {
			const rect = el.getBoundingClientRect();
			return rect.top <= probe && rect.bottom >= probe;
		});
	}

	$effect(() => {
		let frame = 0;
		const onScroll = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(measure);
		};
		measure();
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
	<div
		class="relative z-50 mx-auto flex h-14 items-center justify-between gap-4 rounded-full transition-[max-width,background-color,color,padding,box-shadow] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none lg:h-16 {filled
			? 'max-w-2xl pr-2 pl-5 backdrop-blur-xl lg:pr-2 lg:pl-6'
			: 'max-w-6xl pr-0 pl-2 lg:pr-0 lg:pl-2'} {filled && inverse
			? 'bg-base-content/90 ring-1 ring-base-100/10'
			: ''} {filled && !inverse ? 'bg-base-100/90 ring-1 ring-base-content/10' : ''} {inverse
			? 'text-base-100'
			: 'text-base-content'}"
	>
		<!-- Marca: el logo se pinta con el color del texto (máscara) -->
		<a
			href={resolve('/')}
			onclick={() => (mobileOpen = false)}
			class="flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
			aria-label="Vanchi — Inicio"
		>
			<span
				class="h-5 w-7 bg-current lg:h-6 lg:w-8"
				style:mask={`url("${icon}") center / contain no-repeat`}
				style:-webkit-mask={`url("${icon}") center / contain no-repeat`}
				aria-hidden="true"
			></span>
			<span class="font-display text-base font-bold tracking-[-0.01em]">Vanchi</span>
		</a>

		<!-- Navegación desktop -->
		<nav
			class="hidden flex-1 items-center justify-center gap-0.5 lg:flex"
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
		<div class="hidden items-center gap-1 lg:flex">
			<a
				href={resolve('/(main)/contacto')}
				class="group inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current motion-reduce:transition-none {inverse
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
			class="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current lg:hidden {inverse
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

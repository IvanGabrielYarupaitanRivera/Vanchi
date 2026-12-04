<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { ArrowUpRight, Menu, Sparkles, X } from '@lucide/svelte';
	import { fly } from 'svelte/transition';
	import icon from '$lib/assets/icons/icon.svg';

	let mobileOpen = $state(false);
	let menuButton: HTMLButtonElement | undefined = $state();
	let menuPanel: HTMLDivElement | undefined = $state();
	let headerElement: HTMLElement | undefined = $state();

	function isActive(path: string) {
		if (path === '/') return page.url.pathname === '/';
		return page.url.pathname === path || page.url.pathname.startsWith(`${path}/`);
	}

	function closeMenu(restoreFocus = true) {
		mobileOpen = false;
		if (restoreFocus) menuButton?.focus();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && mobileOpen) closeMenu();
	}

	function handleWindowClick(event: MouseEvent) {
		if (!mobileOpen) return;
		const target = event.target;
		if (target instanceof Node && headerElement && !headerElement.contains(target)) {
			closeMenu(false);
		}
	}

	$effect(() => {
		if (mobileOpen) menuPanel?.focus();
	});
</script>

<svelte:window onkeydown={handleKeydown} onclick={handleWindowClick} />

<header
	bind:this={headerElement}
	class="sticky top-0 z-50 w-full bg-transparent px-3 pt-3 pb-2 font-sans text-base-100 lg:px-4 lg:pt-4"
>
	<div
		class="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full border border-base-content bg-base-content px-3 text-base-100 lg:h-16 lg:gap-8 lg:px-5"
	>
		<!-- Marca -->
		<a
			href={resolve('/')}
			onclick={() => (mobileOpen = false)}
			class="group flex shrink-0 items-center gap-3 text-base-100"
			aria-label="Vanchi — Inicio"
		>
			<enhanced:img src={icon} alt="" class="h-6 w-auto" />
			<span class="font-display text-sm font-bold tracking-normal">VANCHI</span>
		</a>

		<!-- Navegación desktop -->
		<nav
			class="hidden flex-1 items-center justify-center gap-7 lg:flex"
			aria-label="Navegación principal"
		>
			<a
				href={resolve('/')}
				aria-current={isActive('/') ? 'page' : undefined}
				class="relative py-2 text-sm font-medium transition-colors duration-200 {isActive('/')
					? 'text-base-100'
					: 'text-base-100/65 hover:text-base-100'}"
			>
				Inicio
				{#if isActive('/')}
					<span class="absolute inset-x-0 -bottom-px h-px bg-base-100" aria-hidden="true"></span>
				{/if}
			</a>
			<a
				href={resolve('/(main)/servicios')}
				aria-current={isActive('/servicios') ? 'page' : undefined}
				class="relative py-2 text-sm font-medium transition-colors duration-200 {isActive(
					'/servicios'
				)
					? 'text-base-100'
					: 'text-base-100/65 hover:text-base-100'}"
			>
				Servicios
				{#if isActive('/servicios')}
					<span class="absolute inset-x-0 -bottom-px h-px bg-base-100" aria-hidden="true"></span>
				{/if}
			</a>
			<a
				href={resolve('/(main)/proyectos')}
				aria-current={isActive('/proyectos') ? 'page' : undefined}
				class="relative py-2 text-sm font-medium transition-colors duration-200 {isActive(
					'/proyectos'
				)
					? 'text-base-100'
					: 'text-base-100/65 hover:text-base-100'}"
			>
				Proyectos
				{#if isActive('/proyectos')}
					<span class="absolute inset-x-0 -bottom-px h-px bg-base-100" aria-hidden="true"></span>
				{/if}
			</a>
			<a
				href={resolve('/(main)/sectores')}
				aria-current={isActive('/sectores') ? 'page' : undefined}
				class="relative py-2 text-sm font-medium transition-colors duration-200 {isActive(
					'/sectores'
				)
					? 'text-base-100'
					: 'text-base-100/65 hover:text-base-100'}"
			>
				Sectores
				{#if isActive('/sectores')}
					<span class="absolute inset-x-0 -bottom-px h-px bg-base-100" aria-hidden="true"></span>
				{/if}
			</a>
			<a
				href={resolve('/(main)/precios')}
				aria-current={isActive('/precios') ? 'page' : undefined}
				class="relative py-2 text-sm font-medium transition-colors duration-200 {isActive(
					'/precios'
				)
					? 'text-base-100'
					: 'text-base-100/65 hover:text-base-100'}"
			>
				Precios
				{#if isActive('/precios')}
					<span class="absolute inset-x-0 -bottom-px h-px bg-base-100" aria-hidden="true"></span>
				{/if}
			</a>
		</nav>

		<!-- Acciones desktop -->
		<div class="hidden items-center gap-2 lg:flex">
			<a
				href={resolve('/(chat)/chat')}
				class="inline-flex h-9 items-center gap-2 rounded-full border border-base-100/30 px-4 text-sm font-medium text-base-100 transition-colors duration-200 hover:border-base-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-100"
			>
				<Sparkles class="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
				Chat
			</a>
			<a
				href={resolve('/(main)/contacto')}
				class="inline-flex h-9 items-center gap-2 rounded-full border border-base-100 bg-base-100 px-4 text-sm font-medium text-base-content transition-colors duration-200 hover:bg-base-100/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-100"
			>
				Hablemos
				<ArrowUpRight class="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
			</a>
		</div>

		<!-- Menú mobile -->
		<button
			bind:this={menuButton}
			type="button"
			class="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-base-100/30 px-4 text-sm font-medium text-base-100 transition-colors duration-200 hover:border-base-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-100 lg:hidden"
			aria-expanded={mobileOpen}
			aria-controls="mobile-menu"
			onclick={() => (mobileOpen = !mobileOpen)}
		>
			<span>{mobileOpen ? 'Cerrar' : 'Menú'}</span>
			{#if mobileOpen}
				<X class="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
			{:else}
				<Menu class="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
			{/if}
		</button>
	</div>

	<!-- Panel mobile: overlay, sin layout shift -->
	{#if mobileOpen}
		<div
			id="mobile-menu"
			bind:this={menuPanel}
			tabindex="-1"
			transition:fly={{ y: -6, duration: 160 }}
			class="absolute inset-x-3 top-full z-40 mt-2 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-base-content bg-base-content text-base-100 lg:hidden"
		>
			<nav class="mx-auto max-w-6xl px-5" aria-label="Navegación mobile">
				<a
					href={resolve('/')}
					aria-current={isActive('/') ? 'page' : undefined}
					onclick={() => (mobileOpen = false)}
					class="flex items-center justify-between border-b border-base-100/15 py-4 text-sm font-medium transition-colors duration-200 {isActive(
						'/'
					)
						? 'text-base-100'
						: 'text-base-100/70 hover:text-base-100'}"
				>
					Inicio
					<ArrowUpRight class="h-4 w-4 text-base-100/45" strokeWidth={1.5} aria-hidden="true" />
				</a>
				<a
					href={resolve('/(main)/servicios')}
					aria-current={isActive('/servicios') ? 'page' : undefined}
					onclick={() => (mobileOpen = false)}
					class="flex items-center justify-between border-b border-base-100/15 py-4 text-sm font-medium transition-colors duration-200 {isActive(
						'/servicios'
					)
						? 'text-base-100'
						: 'text-base-100/70 hover:text-base-100'}"
				>
					Servicios
					<ArrowUpRight class="h-4 w-4 text-base-100/45" strokeWidth={1.5} aria-hidden="true" />
				</a>
				<a
					href={resolve('/(main)/proyectos')}
					aria-current={isActive('/proyectos') ? 'page' : undefined}
					onclick={() => (mobileOpen = false)}
					class="flex items-center justify-between border-b border-base-100/15 py-4 text-sm font-medium transition-colors duration-200 {isActive(
						'/proyectos'
					)
						? 'text-base-100'
						: 'text-base-100/70 hover:text-base-100'}"
				>
					Proyectos
					<ArrowUpRight class="h-4 w-4 text-base-100/45" strokeWidth={1.5} aria-hidden="true" />
				</a>
				<a
					href={resolve('/(main)/sectores')}
					aria-current={isActive('/sectores') ? 'page' : undefined}
					onclick={() => (mobileOpen = false)}
					class="flex items-center justify-between border-b border-base-100/15 py-4 text-sm font-medium transition-colors duration-200 {isActive(
						'/sectores'
					)
						? 'text-base-100'
						: 'text-base-100/70 hover:text-base-100'}"
				>
					Sectores
					<ArrowUpRight class="h-4 w-4 text-base-100/45" strokeWidth={1.5} aria-hidden="true" />
				</a>
				<a
					href={resolve('/(main)/precios')}
					aria-current={isActive('/precios') ? 'page' : undefined}
					onclick={() => (mobileOpen = false)}
					class="flex items-center justify-between border-b border-base-100/15 py-4 text-sm font-medium transition-colors duration-200 {isActive(
						'/precios'
					)
						? 'text-base-100'
						: 'text-base-100/70 hover:text-base-100'}"
				>
					Precios
					<ArrowUpRight class="h-4 w-4 text-base-100/45" strokeWidth={1.5} aria-hidden="true" />
				</a>
				<a
					href={resolve('/(main)/contacto')}
					aria-current={isActive('/contacto') ? 'page' : undefined}
					onclick={() => (mobileOpen = false)}
					class="flex items-center justify-between border-b border-base-100/15 py-4 text-sm font-medium transition-colors duration-200 {isActive(
						'/contacto'
					)
						? 'text-base-100'
						: 'text-base-100/70 hover:text-base-100'}"
				>
					Contacto
					<ArrowUpRight class="h-4 w-4 text-base-100/45" strokeWidth={1.5} aria-hidden="true" />
				</a>
			</nav>

			<div class="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5">
				<a
					href={resolve('/(main)/contacto')}
					onclick={() => (mobileOpen = false)}
					class="inline-flex h-11 w-full items-center justify-between rounded-full border border-base-100 bg-base-100 px-5 text-sm font-medium text-base-content transition-colors duration-200 hover:bg-base-100/90"
				>
					Hablemos
					<ArrowUpRight class="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
				</a>
				<a
					href={resolve('/(chat)/chat')}
					onclick={() => (mobileOpen = false)}
					class="inline-flex h-11 w-full items-center justify-between rounded-full border border-base-100/30 px-5 text-sm font-medium text-base-100 transition-colors duration-200 hover:border-base-100"
				>
					Abrir chat
					<Sparkles class="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
				</a>
			</div>
		</div>
	{/if}
</header>

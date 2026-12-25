<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowUpRight } from '@lucide/svelte';
	import icon from '$lib/assets/icons/icon.svg';
	import { CONTACT_EMAIL, SOCIAL_LINKS, WHATSAPP_URL } from '$lib/constants/contact';

	const year = new Date().getFullYear();

	const explore = [
		{ route: '/(main)/servicios', label: 'Servicios' },
		{ route: '/(main)/sectores', label: 'Sectores' },
		{ route: '/(main)/proyectos', label: 'Casos' },
		{ route: '/(main)/metodologia', label: 'Método' },
		{ route: '/(main)/precios', label: 'Precios' }
	] as const;

	const company = [
		{ route: '/(main)/ivan-yarupaitan-rivera', label: 'Fundador' },
		{ route: '/(main)/contacto', label: 'Contacto' },
		{ route: '/(chat)/chat', label: 'Probar el chat' }
	] as const;

	const legal = [
		{ route: '/(main)/politica-de-privacidad', label: 'Privacidad' },
		{ route: '/(main)/condiciones-del-servicio', label: 'Condiciones' },
		{ route: '/(main)/eliminacion-de-datos-de-usuario', label: 'Eliminación de datos' },
		{ route: '/(main)/transparencia', label: 'Transparencia' }
	] as const;

	type FooterLink = (typeof explore | typeof company | typeof legal)[number];
</script>

{#snippet column(title: string, items: readonly FooterLink[])}
	<nav aria-label={title}>
		<p class="text-sm font-medium text-base-content">{title}</p>
		<ul class="mt-4 flex flex-col gap-2.5">
			{#each items as item (item.route)}
				<li>
					<a
						href={resolve(item.route)}
						class="text-sm text-secondary transition-colors duration-200 hover:text-base-content"
					>
						{item.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
{/snippet}

<footer class="w-full border-t border-base-300 bg-base-200 px-5 font-sans lg:px-8">
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
			<!-- Marca -->
			<div class="lg:col-span-5">
				<a
					href={resolve('/')}
					class="inline-flex items-center gap-2.5"
					aria-label="Vanchi — Inicio"
				>
					<img src={icon} alt="" width="32" height="32" class="h-8 w-8" />
					<span class="font-display text-lg font-bold tracking-[-0.01em] text-base-content"
						>Vanchi</span
					>
				</a>
				<p class="mt-4 max-w-xs text-sm leading-relaxed text-secondary">
					Empleados digitales con IA para empresas del Perú. Tu equipo supervisa y decide.
				</p>
				<div class="mt-6 flex flex-col gap-2 text-sm">
					<a
						href={WHATSAPP_URL}
						target="_blank"
						rel="external noopener noreferrer"
						class="inline-flex w-fit items-center gap-1.5 font-medium text-base-content underline-offset-4 hover:underline"
					>
						Escríbenos por WhatsApp
						<ArrowUpRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
					</a>
					<a
						href={`mailto:${CONTACT_EMAIL}`}
						class="w-fit text-secondary transition-colors duration-200 hover:text-base-content"
					>
						{CONTACT_EMAIL}
					</a>
				</div>
			</div>

			<div class="grid grid-cols-2 gap-10 lg:col-span-7 lg:grid-cols-3 lg:gap-8">
				{@render column('Explorar', explore)}
				{@render column('Vanchi', company)}
				{@render column('Legal', legal)}
			</div>
		</div>

		<div
			class="flex flex-col gap-4 border-t border-base-300 py-8 text-sm text-secondary lg:flex-row lg:items-center lg:justify-between"
		>
			<p>&copy; {year} Vanchi · Huancayo, Perú</p>
			<ul class="flex flex-wrap gap-x-5 gap-y-2">
				{#each SOCIAL_LINKS as social (social.href)}
					<li>
						<a
							href={social.href}
							target="_blank"
							rel="external noopener noreferrer"
							class="transition-colors duration-200 hover:text-base-content"
						>
							{social.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</footer>

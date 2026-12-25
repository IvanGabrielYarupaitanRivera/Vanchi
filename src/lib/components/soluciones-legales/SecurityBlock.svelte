<script lang="ts">
	import { resolve } from '$app/paths';
	import { ShieldCheck, Lock, FileText, Ban } from '@lucide/svelte';

	// Solo compromisos que ya constan en las condiciones del servicio y la política de privacidad.
	const features = [
		{
			id: 'confidencial',
			icon: Lock,
			label: 'Uso confidencial',
			desc: 'Usamos tu información solo para el servicio que contratas.'
		},
		{
			id: 'sin-venta',
			icon: Ban,
			label: 'Sin venta de datos',
			desc: 'No vendemos bases de datos a terceros.'
		},
		{
			id: 'derechos',
			icon: FileText,
			label: 'Tus derechos',
			desc: 'Puedes pedir acceder a tus datos, corregirlos o eliminarlos.'
		}
	] as const;
</script>

<div class="relative overflow-hidden rounded-2xl border border-base-300 bg-base-200 p-8 lg:p-12">
	<!-- Background glow -->
	<div
		class="pointer-events-none absolute -top-16 -right-16 h-72 w-72 rounded-full bg-base-100"
	></div>

	<div class="relative flex flex-col gap-10 lg:flex-row lg:items-center">
		<!-- Content -->
		<div class="flex-1">
			<div class="mb-8">
				<span class="mb-2 block text-sm font-bold tracking-normal text-secondary"
					>Confidencialidad</span
				>
				<h3 class="mb-4 text-3xl leading-tight font-bold lg:text-4xl">
					Tu información es confidencial. <br />
					<span class="font-display text-base-content/50">Y consta por escrito.</span>
				</h3>
				<p class="max-w-xl leading-loose text-base-content/70">
					Lo encuentras en nuestras
					<a href={resolve('/(main)/condiciones-del-servicio')} class="underline underline-offset-4"
						>condiciones del servicio</a
					>
					y en la
					<a href={resolve('/(main)/politica-de-privacidad')} class="underline underline-offset-4"
						>política de privacidad</a
					>.
				</p>
			</div>

			<div class="grid grid-cols-1 gap-3 lg:grid-cols-3">
				{#each features as feature (feature.id)}
					{@const Icon = feature.icon}
					<div
						class="rounded-xl border border-base-300 bg-base-200 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-base-300"
					>
						<Icon class="mb-3 text-secondary" size={20} />
						<p class="text-sm font-semibold text-base-content">{feature.label}</p>
						<p class="mt-1 text-sm leading-relaxed text-base-content/70">{feature.desc}</p>
					</div>
				{/each}
			</div>
		</div>

		<!-- Decorative shield -->
		<div class="hidden shrink-0 lg:flex lg:items-center lg:justify-center">
			<div class="relative flex h-44 w-44 items-center justify-center rounded-full bg-base-100">
				<div class="absolute inset-0 animate-pulse rounded-full bg-base-100"></div>
				<ShieldCheck class="relative text-secondary/25" size={88} strokeWidth={0.8} />
			</div>
		</div>
	</div>
</div>

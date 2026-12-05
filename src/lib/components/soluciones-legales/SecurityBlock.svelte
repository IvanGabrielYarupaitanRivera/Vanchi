<script lang="ts">
	import { ShieldCheck, Lock, FileText, Database } from '@lucide/svelte';

	const features = [
		{
			id: 'encrypt',
			icon: Lock,
			label: 'Cifrado bancario',
			desc: 'Datos protegidos con AES-256 en tránsito y en reposo.'
		},
		{
			id: 'lpdp',
			icon: FileText,
			label: 'Cumplimiento LPDP',
			desc: 'Alineado con la Ley de Protección de Datos Personales del Perú.'
		},
		{
			id: 'backup',
			icon: Database,
			label: 'Backups automáticos',
			desc: 'Copias de seguridad diarias, sin intervención manual.'
		}
	] as const;
</script>

<div
	class="relative overflow-hidden rounded-2xl border border-base-300 bg-base-200 p-8 lg:p-12"
>
	<!-- Background glow -->
	<div
		class="pointer-events-none absolute -top-16 -right-16 h-72 w-72 rounded-full bg-base-100"
	></div>

	<div class="relative flex flex-col gap-10 lg:flex-row lg:items-center">
		<!-- Content -->
		<div class="flex-1">
			<div class="mb-8">
				<span class="mb-2 block text-sm font-bold tracking-normal text-secondary"
					>Seguridad</span
				>
				<h3 class="mb-4 text-3xl leading-tight font-bold lg:text-4xl">
					Tus datos, blindados. <br />
					<span class="font-display text-base-content/50 ">desde el primer día.</span>
				</h3>
				<p class="max-w-xl leading-loose text-base-content/70">
					Arquitectura diseñada para cumplir con los estándares más exigentes del sector legal
					peruano. Encriptación de nivel bancario y cumplimiento con la <strong
						>Ley de Protección de Datos Personales</strong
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
						<p class="mt-1 text-sm leading-relaxed text-base-content/55">{feature.desc}</p>
					</div>
				{/each}
			</div>
		</div>

		<!-- Decorative shield -->
		<div class="hidden shrink-0 lg:flex lg:items-center lg:justify-center">
			<div
				class="relative flex h-44 w-44 items-center justify-center rounded-full bg-base-100"
			>
				<div class="absolute inset-0 animate-pulse rounded-full bg-base-100"></div>
				<ShieldCheck class="relative text-secondary/25" size={88} strokeWidth={0.8} />
			</div>
		</div>
	</div>
</div>

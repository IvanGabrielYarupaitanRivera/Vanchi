<script lang="ts">
	import CommandAction from '$lib/components/ui/CommandAction/CommandAction.svelte';
	import { ArrowUpRight, Send } from '@lucide/svelte';
</script>

<svelte:head>
	<title>Dev — CommandAction | Vanchi</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="min-h-screen bg-base-100">
	<div class="mx-auto max-w-5xl px-4 py-8">
		<div class="mb-4 flex items-center gap-2.5">
			<span class="vanchi-agent-dot animate-pulse"></span>
			<span class="vanchi-eyebrow">DEV · COMMAND ACTION</span>
		</div>
		<p class="mb-12 font-sans text-sm text-base-content/40">
			Componente CommandAction.svelte importado. 4 niveles x 2 tamaños.
		</p>
	</div>

	<!-- NIVELES — size md -->
	<section class="border-t border-base-300">
		<div class="mx-auto max-w-5xl px-4 py-8">
			<span class="vanchi-eyebrow">size md (default)</span>
			<div class="mt-6 flex flex-col gap-4">
				<div class="flex flex-wrap items-center gap-4">
					<span class="w-28 font-sans text-sm text-base-content/40">Primary</span>
					<CommandAction level="primary" label="ACCION" onclick={() => {}} />
					<CommandAction level="primary" label="ACCION" icon={ArrowUpRight} onclick={() => {}} />
				</div>
				<div class="flex flex-wrap items-center gap-4">
					<span class="w-28 font-sans text-sm text-base-content/40">Outline</span>
					<CommandAction level="outline-primary" label="ACCION" onclick={() => {}} />
					<CommandAction
						level="outline-primary"
						label="ACCION"
						icon={ArrowUpRight}
						onclick={() => {}}
					/>
				</div>
				<div class="flex flex-wrap items-center gap-4">
					<span class="w-28 font-sans text-sm text-base-content/40">Ghost</span>
					<CommandAction level="ghost" label="ACCION" onclick={() => {}} />
					<CommandAction level="ghost" label="ACCION" icon={ArrowUpRight} onclick={() => {}} />
				</div>
				<div class="flex flex-wrap items-center gap-4">
					<span class="w-28 font-sans text-sm text-base-content/40">Secondary</span>
					<CommandAction level="secondary" label="ACCION" onclick={() => {}} />
					<CommandAction level="secondary" label="ACCION" icon={Send} onclick={() => {}} />
				</div>
			</div>
		</div>
	</section>

	<!-- NIVELES — size sm -->
	<section class="border-t border-base-300">
		<div class="mx-auto max-w-5xl px-4 py-8">
			<span class="vanchi-eyebrow">size sm (header toolbar)</span>
			<div class="mt-6 flex flex-col gap-4">
				<div class="flex flex-wrap items-center gap-4">
					<span class="w-28 font-sans text-sm text-base-content/40">Primary sm</span>
					<CommandAction size="sm" level="primary" label="ACCION" onclick={() => {}} />
					<CommandAction
						size="sm"
						level="primary"
						label="ACCION"
						icon={ArrowUpRight}
						onclick={() => {}}
					/>
				</div>
				<div class="flex flex-wrap items-center gap-4">
					<span class="w-28 font-sans text-sm text-base-content/40">Ghost sm</span>
					<CommandAction size="sm" level="ghost" label="ACCION" onclick={() => {}} />
					<CommandAction
						size="sm"
						level="ghost"
						label="ACCION"
						icon={ArrowUpRight}
						onclick={() => {}}
					/>
				</div>
			</div>
		</div>
	</section>

	<!-- LINK externo -->
	<section class="border-t border-base-300">
		<div class="mx-auto max-w-5xl px-4 py-8">
			<span class="vanchi-eyebrow">link externo (auto-detecta target=_blank)</span>
			<div class="mt-6 flex flex-wrap gap-4">
				<CommandAction
					level="primary"
					label="WhatsApp"
					icon={Send}
					href="https://api.whatsapp.com/send/?phone=51985942670"
				/>
				<CommandAction
					level="ghost"
					label="WhatsApp"
					icon={Send}
					href="https://api.whatsapp.com/send/?phone=51985942670"
				/>
			</div>
		</div>
	</section>
</div>

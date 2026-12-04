<script lang="ts">
	import SystemStatus from '$lib/components/ui/SystemStatus/SystemStatus.svelte';
</script>

<svelte:head>
	<title>Dev — SystemStatus | Vanchi</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="min-h-screen bg-base-100">
	<div class="mx-auto max-w-5xl px-4 py-8">
		<div class="mb-4 flex items-center gap-2.5">
			<span class="vanchi-agent-dot animate-pulse"></span>
			<span class="vanchi-eyebrow">DEV · SYSTEM STATUS</span>
		</div>
		<p class="mb-12 font-sans text-sm text-base-content/40">
			Componente SystemStatus.svelte importado. 3 estados.
		</p>
	</div>

	<section class="border-t border-base-300">
		<div class="mx-auto max-w-5xl px-4 py-8">
			<div class="flex flex-col gap-4">
				<SystemStatus status="active" label="SYSTEM // ONLINE" />
				<SystemStatus status="idle" label="SYSTEM // IDLE" />
				<SystemStatus status="error" label="SYSTEM // ERROR" />
				<span class="mt-4 vanchi-eyebrow">Solo dot (sin label)</span>
				<div class="mt-2 flex gap-4">
					<SystemStatus status="active" />
					<SystemStatus status="idle" />
					<SystemStatus status="error" />
				</div>
			</div>
		</div>
	</section>
</div>

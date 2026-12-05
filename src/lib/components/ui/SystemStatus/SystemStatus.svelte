<script lang="ts">
	/**
	 * @component SystemStatus.svelte
	 * @description Agent dot de 6px + etiqueta opcional.
	 * Matcha = activo (pulso de opacidad), gris = inactivo, beni = error.
	 *
	 * ANTI-PATRONES:
	 * - NO agregar shadow, blur, glow o ring al dot.
	 * - NO usar para decorar elementos que no sean indicadores de estado.
	 */

	export type SystemStatusValue = 'active' | 'idle' | 'error';

	export interface SystemStatusProps {
		status?: SystemStatusValue;
		label?: string;
	}

	let { status = 'active' as SystemStatusValue, label }: SystemStatusProps = $props();

	const dotClass = $derived(
		status === 'active'
			? 'bg-accent animate-pulse motion-reduce:animate-none'
			: status === 'error'
				? 'bg-error'
				: 'bg-secondary'
	);

	const textClass = $derived(status === 'idle' ? 'text-secondary' : 'text-base-content');
</script>

{#if label}
	<span class="inline-flex items-center gap-2 font-sans text-sm {textClass}">
		<span class="inline-block h-1.5 w-1.5 shrink-0 rounded-full {dotClass}" aria-hidden="true"
		></span>
		{label}
	</span>
{:else}
	<span class="inline-block h-1.5 w-1.5 rounded-full {dotClass}" aria-hidden="true"></span>
{/if}

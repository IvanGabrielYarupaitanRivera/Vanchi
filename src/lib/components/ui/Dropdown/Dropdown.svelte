<script lang="ts">
	/**
	 * @component Dropdown.svelte
	 * @description Lista colapsable (acordeón) con <details> nativo. Sin DaisyUI.
	 *
	 * ANTI-PATRONES:
	 * - NO anidar Dropdown dentro de Dropdown.
	 * - NO usar para contenido extenso (párrafos de 3+ líneas máx).
	 */

	import { Plus } from '@lucide/svelte';

	interface DropdownItem {
		title: string;
		content: string;
	}

	let {
		items,
		with_borders = true,
		class: className = ''
	}: {
		items: readonly DropdownItem[];
		with_borders?: boolean;
		class?: string;
	} = $props();
</script>

<div
	class="divide-y divide-base-300 {with_borders
		? 'rounded-2xl border border-base-300 bg-base-200'
		: 'border-y border-base-300'} {className}"
>
	{#each items as item (item.title)}
		<details class="group">
			<summary
				class="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-sm font-medium text-base-content transition-colors duration-200 hover:text-base-content/70 lg:text-base [&::-webkit-details-marker]:hidden {with_borders
					? 'px-5 lg:px-7'
					: ''}"
			>
				{item.title}
				<Plus
					class="h-5 w-5 shrink-0 text-secondary transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
					strokeWidth={1.5}
					aria-hidden="true"
				/>
			</summary>
			<p
				class="max-w-[62ch] pb-6 text-sm leading-relaxed text-base-content/70 lg:text-base {with_borders
					? 'px-5 lg:px-7'
					: ''}"
			>
				{item.content}
			</p>
		</details>
	{/each}
</div>

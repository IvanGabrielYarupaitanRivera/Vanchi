<script lang="ts">
	import type { Snippet } from 'svelte';
	import PageEnd from '$lib/components/PageEnd.svelte';

	let { children }: { children: Snippet } = $props();
</script>

<PageEnd
	{children}
	title="Primera consulta"
	accent="sin costo."
	text="Treinta minutos, sin presentaciones ni presión. Conversamos sobre tu operación y te decimos si tiene sentido automatizar."
/>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import PageEnd from '$lib/components/PageEnd.svelte';

	let { children }: { children: Snippet } = $props();
</script>

<PageEnd
	{children}
	title="¿Qué necesitas"
	accent="resolver?"
	text="La primera conversación es gratis."
/>

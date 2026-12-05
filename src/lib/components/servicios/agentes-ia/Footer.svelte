<script lang="ts">
	import type { Snippet } from 'svelte';
	import PageEnd from '$lib/components/PageEnd.svelte';

	let { children }: { children: Snippet } = $props();
</script>

<PageEnd
	{children}
	title="¿Listo para tu"
	accent="primer agente?"
	text="La primera conversación no tiene costo. Analizamos tu caso y definimos el primer empleado digital que podrías implementar."
/>

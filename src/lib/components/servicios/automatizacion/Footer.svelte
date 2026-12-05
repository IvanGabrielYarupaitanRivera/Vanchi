<script lang="ts">
	import type { Snippet } from 'svelte';
	import PageEnd from '$lib/components/PageEnd.svelte';

	let { children }: { children: Snippet } = $props();
</script>

<PageEnd
	{children}
	title="¿Qué proceso quieres"
	accent="dejar de hacer a mano?"
	text="Cuéntanos qué tarea se repite en tu equipo y te proponemos el primer flujo para automatizarla."
/>

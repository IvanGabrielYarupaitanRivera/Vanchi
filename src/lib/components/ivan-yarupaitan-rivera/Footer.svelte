<script lang="ts">
	import { resolve } from '$app/paths';
	import PageEnd from '$lib/components/PageEnd.svelte';
</script>

<PageEnd>
	<a href={resolve('/(main)/metodologia')}>Método</a>
	<a href={resolve('/(main)/servicios')}>Servicios</a>
	<a href={resolve('/(main)/proyectos')}>Casos</a>
	<a href={resolve('/(main)/contacto')}>Contacto</a>
</PageEnd>

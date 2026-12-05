<script lang="ts">
	import { resolve } from '$app/paths';
	import PageEnd from '$lib/components/PageEnd.svelte';
</script>

<PageEnd
	title="¿Tienes un proyecto"
	accent="en mente?"
	text="Cuéntanos qué necesitas y te diremos con honestidad si tiene sentido abordarlo. Sin compromiso."
>
	<a href={resolve('/(main)/servicios')}>Servicios</a>
	<a href={resolve('/(main)/sectores')}>Sectores</a>
	<a href={resolve('/(main)/precios')}>Precios</a>
	<a href={resolve('/(main)/contacto')}>Contacto</a>
</PageEnd>

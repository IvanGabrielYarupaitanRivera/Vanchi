<script lang="ts">
	import { resolve } from '$app/paths';
	import SEO from '$lib/components/SEO.svelte';
	import Canales from '$lib/components/contacto/Canales.svelte';
	import Expectativas from '$lib/components/contacto/Expectativas.svelte';
	import Redes from '$lib/components/contacto/Redes.svelte';
	import PageFooter from '$lib/components/contacto/Footer.svelte';

	const whatsappUrl =
		'https://api.whatsapp.com/send/?phone=51985942670&text=Hola%20Vanchi,%20me%20gustar%C3%ADa%20conversar%20sobre%20un%20proyecto.';
	const email = 'ivangyr321@gmail.com';
</script>

<SEO
	title="Contacto por WhatsApp o correo | Vanchi"
	description="Escríbenos por WhatsApp o correo. Respondemos en menos de 24 horas y la primera conversación es gratis."
	url="https://www.vanchi.pro/contacto"
	pageType="ContactPage"
	breadcrumbs={[{ name: 'Contacto', item: '/contacto' }]}
/>

<Canales {whatsappUrl} {email} />

<Expectativas />

<Redes />

<PageFooter>
	<a
		href={resolve('/(main)/precios')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content">Precios</a
	>
	<a
		href={resolve('/(main)/proyectos')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content">Proyectos</a
	>
	<a
		href={resolve('/(main)/proyectos/[projectId]', { projectId: 'encap' })}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content"
		>Caso ENCAP</a
	>
	<a
		href={resolve('/(main)/ivan-yarupaitan-rivera')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content"
		>Quién está detrás</a
	>
</PageFooter>

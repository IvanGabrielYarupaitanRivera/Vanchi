<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import HomeHero from '$lib/components/home/HomeHero.svelte';
	import HowItWorks from '$lib/components/home/HowItWorks.svelte';
	import EncapCase from '$lib/components/home/EncapCase.svelte';
	import Sectors from '$lib/components/home/Sectors.svelte';
	import AboutMe from '$lib/components/home/AboutMe.svelte';
	import FinalCta from '$lib/components/home/FinalCta.svelte';
</script>

<SEO
	title="Vanchi | Empleados digitales con IA para tu empresa"
	description="Implementamos asistentes de IA que conocen tus documentos y hacen tareas concretas, con la supervisión de tu equipo. Desde Junín para todo el Perú."
	url="https://www.vanchi.pro/"
/>

<HomeHero />
<HowItWorks />
<EncapCase />
<Sectors />
<AboutMe />
<FinalCta />

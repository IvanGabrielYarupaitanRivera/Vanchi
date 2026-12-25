<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SEO from '$lib/components/SEO.svelte';
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
	import ivan from '$lib/assets/images/ivan.webp';
	import Story from '$lib/components/ivan-yarupaitan-rivera/Story.svelte';
	import Stack from '$lib/components/ivan-yarupaitan-rivera/Stack.svelte';
	import PageFooter from '$lib/components/ivan-yarupaitan-rivera/Footer.svelte';
</script>

<SEO
	title="Ivan Yarupaitan Rivera, fundador de Vanchi"
	description="Ingeniero de sistemas en Huancayo, Perú, y fundador de Vanchi. Construye asistentes de IA y software a medida para empresas."
	type="profile"
	pageType="ProfilePage"
	url="https://www.vanchi.pro/ivan-yarupaitan-rivera"
/>

<Hero
	level="profile"
	eyebrow="Fundador de Vanchi"
	title="Ivan Gabriel Yarupaitan Rivera"
	italic_word="Yarupaitan Rivera"
	subtitle="Ingeniero de Sistemas y Computación, desde Huancayo. Construye empleados digitales con IA que trabajan junto a los equipos de las empresas, con ingeniería sólida y diseño cuidado."
	action_label="LinkedIn"
	action_onclick={() =>
		window.open('https://www.linkedin.com/in/ivan-yarupaitan-rivera/', '_blank')}
	action_secondary_label="Proyectos"
	action_secondary_onclick={() => goto(resolve('/(main)/proyectos'))}
	image={ivan}
	image_alt="Ivan Gabriel Yarupaitan Rivera"
	image_caption="Ivan Yarupaitan, Huancayo, Perú"
/>
<Story />
<Stack />
<PageFooter />

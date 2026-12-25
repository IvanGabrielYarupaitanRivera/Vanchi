<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import SEO from '$lib/components/SEO.svelte';
	import Hero from '$lib/components/ui/Hero/Hero.svelte';
	import Body from '$lib/components/metodologia/Body.svelte';
	import PageFooter from '$lib/components/metodologia/Footer.svelte';
</script>

<SEO
	title="Cómo implementamos empleados digitales con IA | Vanchi"
	description="Cinco pasos para sumar un empleado digital: elegimos el puesto, lo capacitamos, lo probamos, empieza a trabajar y mejora con el uso. Tu equipo supervisa."
	url="https://www.vanchi.pro/metodologia"
	breadcrumbs={[{ name: 'Método', item: '/metodologia' }]}
/>

<Hero
	level="secondary"
	eyebrow="Método"
	title="Una herramienta espera, un empleado trabaja"
	italic_word="un empleado trabaja"
	subtitle="Así sumamos uno a tu equipo, paso a paso."
	action_label="Agenda una conversación"
	action_onclick={() => goto(resolve('/(main)/contacto'))}
	action_secondary_label="Verlo en ENCAP"
	action_secondary_onclick={() =>
		goto(resolve('/(main)/proyectos/[projectId]', { projectId: 'encap' }))}
/>

<Body />

<PageFooter>
	<a
		href={resolve('/(main)/sectores')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content">Sectores</a
	>
	<a
		href={resolve('/(main)/precios')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content">Precios</a
	>
	<a
		href={resolve('/(main)/proyectos')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content">Proyectos</a
	>
	<a
		href={resolve('/(main)/contacto')}
		class="text-base-content/60 transition-colors duration-150 hover:text-base-content">Contacto</a
	>
</PageFooter>

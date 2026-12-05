<script lang="ts">
	import ServiceDetail from '$lib/components/servicios/ServiceDetail.svelte';
	import type { DetailProject } from '$lib/components/servicios/ServiceDetail.svelte';

	export type ConsultingProject = DetailProject;

	let { projects }: { projects: readonly ConsultingProject[] } = $props();

	const intro = {
		label: 'Qué recibes',
		title: 'Claridad antes de',
		accent: 'invertir',
		text: 'No todo se debe automatizar, y no todo a la vez. Te ayudamos a elegir por dónde empezar para que la primera inversión en IA tenga sentido para tu negocio.',
		points: [
			{
				title: 'Un diagnóstico honesto',
				text: 'Qué tareas conviene automatizar, cuáles no, y por qué. Si la IA no es la respuesta, te lo decimos.'
			},
			{
				title: 'Prioridades claras',
				text: 'Ordenamos las oportunidades por impacto y esfuerzo para empezar por la que antes se nota.'
			},
			{
				title: 'Una hoja de ruta de una página',
				text: 'Qué hacer, con qué herramientas, en qué orden y cuánto cuesta aproximadamente. Sin tecnicismos.'
			}
		]
	} as const;

	const steps = {
		title: 'Tres pasos,',
		accent: 'sin presentaciones largas',
		items: [
			{
				title: 'Conversación inicial sin costo',
				text: 'Nos cuentas cómo trabaja tu equipo y qué te quita tiempo. Te decimos con franqueza si tiene sentido seguir.'
			},
			{
				title: 'Análisis de tu operación',
				text: 'Revisamos tus procesos, detectamos tareas repetitivas y herramientas que no se comunican entre sí.'
			},
			{
				title: 'Hoja de ruta',
				text: 'Te entregamos el plan por escrito. Puedes ejecutarlo con nosotros, con tu equipo o con quien prefieras.'
			}
		]
	} as const;

	const fit = {
		yes: [
			'No sabes qué procesos se pueden automatizar',
			'Probaste herramientas y no resolvieron el problema',
			'Tu equipo pasa más tiempo operando sistemas que haciendo su trabajo',
			'Necesitas un presupuesto real antes de decidir'
		],
		no: [
			'Ya sabes exactamente qué tarea quieres automatizar',
			'Tu proceso está claro y solo necesitas que lo construyamos'
		]
	} as const;
</script>

<ServiceDetail {intro} {steps} {fit} {projects} />

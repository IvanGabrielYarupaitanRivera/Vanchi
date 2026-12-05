<script lang="ts">
	import ServiceDetail from '$lib/components/servicios/ServiceDetail.svelte';
	import type { DetailProject } from '$lib/components/servicios/ServiceDetail.svelte';

	export type AgentProject = DetailProject;

	let { projects }: { projects: readonly AgentProject[] } = $props();

	const intro = {
		label: 'Qué es',
		title: 'Más que un chatbot:',
		accent: 'un puesto de trabajo',
		text: 'Un empleado digital es un asistente de IA preparado para una tarea concreta de tu empresa. Conoce tus documentos, sigue tus reglas y sabe cuándo pasarle el caso a una persona.',
		points: [
			{
				title: 'Conoce tu empresa',
				text: 'Responde con tus documentos, tus precios y tus procesos, no con respuestas genéricas de internet.'
			},
			{
				title: 'Hace una tarea, no solo conversa',
				text: 'Agenda una cita, registra un pedido, ordena un informe o envía un recordatorio dentro de las herramientas que ya usas.'
			},
			{
				title: 'Tu equipo supervisa y decide',
				text: 'Las decisiones importantes pasan por una persona. Todo queda registrado para que puedas revisar qué hizo y corregirlo.'
			}
		]
	} as const;

	const steps = {
		title: 'Del primer diagnóstico',
		accent: 'al primer día de trabajo',
		items: [
			{
				title: 'Elegimos el puesto',
				text: 'Revisamos tu operación y escogemos una tarea repetitiva que hoy le quita horas a tu equipo.'
			},
			{
				title: 'Le enseñamos tu empresa',
				text: 'Cargamos tus documentos y definimos qué puede hacer solo, qué debe consultar y cuándo derivar a una persona.'
			},
			{
				title: 'Lo probamos con tu equipo',
				text: 'Antes de abrirlo, lo ponemos a prueba con casos reales y ajustamos sus respuestas con quienes conocen el trabajo.'
			},
			{
				title: 'Empieza a trabajar y mejora',
				text: 'Atiende por WhatsApp, tu web o tus sistemas. Revisamos sus resultados contigo y lo afinamos con el uso.'
			}
		]
	} as const;
</script>

<ServiceDetail {intro} {steps} {projects} />

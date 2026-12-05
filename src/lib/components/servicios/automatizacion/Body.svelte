<script lang="ts">
	import ServiceDetail from '$lib/components/servicios/ServiceDetail.svelte';
	import type { DetailProject } from '$lib/components/servicios/ServiceDetail.svelte';

	export type AutomationProject = DetailProject;

	let { projects }: { projects: readonly AutomationProject[] } = $props();

	const intro = {
		label: 'Qué automatizamos',
		title: 'Menos copiar y pegar,',
		accent: 'más trabajo útil',
		text: 'Conectamos las herramientas que tu equipo ya usa para que la información pase de una a otra sin tareas manuales. No reemplazamos tus sistemas: los hacemos trabajar juntos.',
		points: [
			{
				title: 'Atención y citas',
				text: 'Un cliente escribe por WhatsApp, se revisa la disponibilidad, la cita queda en Google Calendar y llega un recordatorio el día anterior.'
			},
			{
				title: 'Documentos e informes',
				text: 'Un informe entra al sistema, se asigna a su responsable, se avisa por WhatsApp o correo y queda registrado con su seguimiento.'
			},
			{
				title: 'Avisos y pendientes',
				text: 'Alertas cuando algo vence, se atrasa o necesita una firma, para que tu equipo actúe a tiempo y no de memoria.'
			}
		]
	} as const;

	const steps = {
		title: 'Primero entendemos,',
		accent: 'después conectamos',
		items: [
			{
				title: 'Mapeamos el proceso',
				text: 'Vemos cada paso tal como ocurre hoy: qué herramientas se usan, quién interviene y dónde se atasca.'
			},
			{
				title: 'Conectamos las herramientas',
				text: 'Unimos tus sistemas para que cada paso dispare el siguiente, con reglas claras que tu equipo entiende.'
			},
			{
				title: 'Tu equipo mantiene el control',
				text: 'Los flujos corren solos, pero cada error queda registrado y avisado. Tú decides cuándo cambiar las reglas.'
			}
		]
	} as const;
</script>

<ServiceDetail {intro} {steps} {projects} />

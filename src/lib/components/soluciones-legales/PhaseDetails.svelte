<script lang="ts">
	import { Plus } from '@lucide/svelte';

	let activeTab = $state(0);

	const phaseDetails = [
		{
			id: '01',
			title: 'Fase 1: El Despertar',
			shortTitle: 'Fase 1',
			description:
				'Una página web profesional que refleja el nivel real de tu firma. Primera impresión que genera confianza y hace que los clientes quieran contactarte antes incluso de leer tu bio.',
			core: 'Página web rápida y elegante, optimizada para aparecer en Google, que se ve perfecta desde el celular.',
			entryPrice: 'Comienza hoy por solo S/ 30/mes.',
			addons: [
				'Sección de artículos donde puedes publicar contenido de tu área',
				'Sección de testimonios para mostrar casos de éxito y generar más confianza',
				'Botón flotante de WhatsApp para que te escriban directamente desde la web'
			]
		},
		{
			id: '02',
			title: 'Fase 2: La Transformación',
			shortTitle: 'Fase 2',
			description:
				'Tu firma empieza a trabajar sola para conseguir y agendar cliente. Un prospecto llega, completa un formulario, recibe confirmación y queda agendado — todo sin que tú muevas un dedo.',
			core: 'Formulario de contacto inteligente, calendario de citas online y notificaciones automáticas por correo cuando alguien agenda.',
			addons: [
				'Zona privada donde el prospecto puede subir documentos antes de la reunión',
				'Calculadora de honorarios como herramienta de captación: el cliente la usa, te deja sus datos y tú recibes un lead calificado',
				'Notificaciones automáticas por WhatsApp para confirmar, recordar o reprogramar citas'
			]
		},
		{
			id: '03',
			title: 'Fase 3: Sincronía Total',
			shortTitle: 'Fase 3',
			description:
				'Todo tu estudio en un solo lugar. Expedientes, comunicaciones y documentos centralizados para que tú y tu equipo siempre estén en la misma página, sin perder nada.',
			core: 'Sistema de gestión de clientes y expedientes hecho a medida, con historial completo, área privada para que cada cliente vea el avance de su caso.',
			addons: [
				'Panel de reportes para ver casos activos, carga de trabajo y avances del estudio',
				'Notificaciones por WhatsApp cuando haya avances importantes en el expediente',
				'Aplicación en el celular para que tus clientes consulten su expediente cuando quieran'
			]
		},
		{
			id: '04',
			title: 'Fase 4: Bienvenido a la IA',
			shortTitle: 'Fase 4',
			description:
				'Las tareas repetitivas desaparecen. Documentos que antes tomaban horas ahora se generan en segundos, y tu bandeja de entrada se organiza sola por tipo de caso.',
			core: 'Generación automática de contratos y escritos estándar, organización automática del correo por materia y urgencia, recordatorios de vencimientos sin intervención manual.',
			addons: [
				'Herramienta que extrae los datos clave de cualquier PDF de sentencia en segundos',
				'Redacción automática del primer borrador de escritos según el tipo de caso',
				'Alertas automáticas antes de que venza un plazo procesal importante'
			]
		},
		{
			id: '05',
			title: 'Fase 5: Mente Maestra',
			shortTitle: 'Fase 5',
			description:
				'Tu firma nunca duerme. Un asistente inteligente atiende consultas de tus clientes a cualquier hora, busca jurisprudencia en segundos y te ayuda a preparar estrategias de caso.',
			core: 'Asistente virtual entrenado con el conocimiento de tu área legal, disponible 24/7 para responder preguntas frecuentes y orientar a tus clientes.',
			addons: [
				'Asistente que escribe exactamente como tú, con tu estilo y tono profesional',
				'Buscador inteligente que encuentra jurisprudencia y normativa relevante en segundos',
				'Análisis de casos similares para ayudarte a definir la mejor estrategia legal'
			]
		}
	];
</script>

<section class="relative z-10 w-full py-24">
	<div class="mx-auto w-full max-w-6xl px-4">
		<!-- Introducción a la flexibilidad -->
		<div class="mb-16 lg:w-2/3">
			<span class="mb-2 block text-sm font-bold tracking-normal text-secondary"
				>Tu Evolución a Medida</span
			>
			<h2 class="mb-6 text-4xl leading-tight font-bold lg:text-5xl">
				Construye tu ecosistema, <br />
				<span class="font-display text-base-content/50 ">a tu propio ritmo.</span>
			</h2>
			<p class="text-base leading-loose text-base-content/70">
				Este framework <strong>no es un camino estricto ni un paquete rígido</strong>. Es un entorno
				totalmente flexible. Visualízalo como niveles de evolución donde cada fase desbloquea un
				nuevo "superpoder" para tu estudio. Puedes empezar en la fase que necesites y sumar
				<span
					class="inline-flex items-center rounded-full border border-base-300 bg-base-100 px-2.5 py-0.5 text-xs text-secondary gap-1 font-bold"
					>Add-ons</span
				> a la carta.
			</p>
		</div>

		<!-- Tabs DaisyUI -->
		<div role="tablist" class="tabs-box mb-8 tabs">
			{#each phaseDetails as phase, i (phase.id)}
				<button
					role="tab"
					class="tab font-bold transition-all {activeTab === i ? 'tab-active  text-secondary' : ' '}"
					onclick={() => (activeTab = i)}
				>
					{phase.shortTitle}
				</button>
			{/each}
		</div>

		<!-- Content Area -->
		<div
			class="relative overflow-hidden rounded-2xl border border-base-300 bg-base-200 p-8 lg:p-12"
		>
			<!-- Efecto de brillo -->
			<div
				class="absolute top-0 -right-32 h-96 w-96 -translate-y-1/2 rounded-full bg-base-100 blur-[80px]"
			></div>

			{#key activeTab}
				<div
					class="relative z-10 grid w-full grid-cols-1 gap-12 lg:grid-cols-2"
				>
					<!-- Info Principal -->
					<div class="flex flex-col justify-center">
						<span class="mb-2 block text-6xl leading-none font-semibold text-base-content/15"
							>{phaseDetails[activeTab].id}</span
						>
						<h3 class="mb-4 text-3xl font-bold text-base-content">
							{phaseDetails[activeTab].title}
						</h3>
						<p class="mb-8 text-base leading-relaxed text-base-content/70">
							{phaseDetails[activeTab].description}
						</p>

						<!-- Core module abstract -->
						<div class="rounded-2xl border border-base-300 bg-base-200 p-6">
							<h4 class="mb-2 text-sm font-bold tracking-normal text-secondary">
								Módulo Base
							</h4>
							<p class="text-sm leading-relaxed text-base-content/80">
								{phaseDetails[activeTab].core}
							</p>
							{#if phaseDetails[activeTab].entryPrice}
								<p
									class="mt-4 inline-flex w-fit items-center gap-2 rounded-xl border border-base-300 bg-base-100 px-3 py-1.5 text-sm font-bold text-secondary"
								>
									🔥 {phaseDetails[activeTab].entryPrice}
								</p>
							{/if}
						</div>
					</div>

					<!-- Add-ons -->
					<div class="flex flex-col justify-center">
						<h4 class="mb-6 flex items-center gap-2 text-xl font-bold text-base-content">
							<Plus size={24} class="text-secondary" />
							Add-ons Disponibles
						</h4>
						<p class="mb-6 text-sm text-base-content/50">
							Estos add-ons son ejemplos. Cada fase se puede personalizar según las necesidades
							reales de tu firma legal.
						</p>

						<ul class="flex flex-col gap-3">
							{#each phaseDetails[activeTab].addons as addon (addon)}
								<li
									class="group flex items-center gap-4 rounded-xl border border-base-300 bg-base-200 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-base-300 hover:bg-base-200"
								>
									<div
										class="h-2 w-2 rounded-full bg-accent transition-all  "
									></div>
									<span class="text-sm font-medium text-base-content/90">{addon}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			{/key}
		</div>
	</div>
</section>

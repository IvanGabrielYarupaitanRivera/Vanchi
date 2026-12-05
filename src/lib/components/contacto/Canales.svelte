<script lang="ts">
	/**
	 * @component Canales.svelte
	 * @description Primera pantalla de /contacto: título y los dos canales como tarjetas grandes
	 * con ilustración punteada (globo de chat para WhatsApp, avión de papel para el correo).
	 * WhatsApp es el canal principal: tarjeta más ancha y botón oscuro.
	 */
	import { ArrowRight, ArrowUpRight } from '@lucide/svelte';
	import chatArt from '$lib/assets/images/site/hero-flotante-chat.avif';
	import planeArt from '$lib/assets/images/site/hero-flotante-avion.avif';

	let { whatsappUrl, email }: { whatsappUrl: string; email: string } = $props();

	const art =
		'pointer-events-none absolute mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none';
</script>

<section class="w-full px-5 pt-10 pb-10 lg:px-8 lg:pt-16 lg:pb-12">
	<div class="mx-auto max-w-6xl">
		<p class="vanchi-eyebrow">Contacto</p>
		<h1
			class="mt-4 max-w-4xl font-display text-4xl leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-base-content lg:text-7xl"
		>
			Conversemos sobre tu <span class="text-accent">primer empleado digital</span>
		</h1>
		<p class="mt-5 text-base text-base-content/70 lg:text-lg">
			Sin formularios. Respondemos en menos de 24 horas.
		</p>

		<div class="mt-10 grid gap-3 lg:mt-14 lg:grid-cols-12">
			<!-- WhatsApp: canal principal -->
			<a
				href={whatsappUrl}
				target="_blank"
				rel="external noopener noreferrer"
				class="group relative flex min-h-72 flex-col overflow-hidden rounded-2xl border border-base-300 bg-neutral p-6 transition-colors duration-300 hover:border-base-content/30 lg:col-span-7 lg:min-h-96 lg:p-10"
			>
				<span class="flex items-center gap-2.5 text-sm font-medium text-secondary">
					<span class="vanchi-agent-dot animate-pulse"></span>
					Canal principal
				</span>
				<img
					src={chatArt}
					alt=""
					width="512"
					height="461"
					class="{art} top-6 right-6 w-32 group-hover:-translate-y-2 group-hover:-rotate-6 lg:top-10 lg:right-10 lg:w-56"
				/>
				<div class="relative mt-auto pt-24">
					<h2
						class="font-display text-4xl font-semibold tracking-[-0.03em] text-base-content lg:text-6xl"
					>
						WhatsApp
					</h2>
					<p class="mt-2 text-sm text-base-content/70 lg:text-base">
						El canal más rápido. Cuéntanos qué quieres automatizar.
					</p>
					<span
						class="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-base-content px-6 text-sm font-medium text-base-100 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none lg:text-base"
					>
						Abrir conversación
						<ArrowRight
							class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
							strokeWidth={1.75}
							aria-hidden="true"
						/>
					</span>
				</div>
			</a>

			<!-- Correo: alternativa para contexto largo -->
			<a
				href={`mailto:${email}`}
				class="group relative flex min-h-64 flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-200 p-6 transition-colors duration-300 hover:border-base-content/30 lg:col-span-5 lg:min-h-96 lg:p-10"
			>
				<span class="text-sm font-medium text-secondary">Para contexto largo</span>
				<img
					src={planeArt}
					alt=""
					width="512"
					height="390"
					class="{art} top-8 right-4 w-32 group-hover:translate-x-3 group-hover:-translate-y-3 lg:top-12 lg:right-8 lg:w-48"
				/>
				<div class="relative mt-auto pt-24">
					<h2
						class="font-display text-4xl font-semibold tracking-[-0.03em] text-base-content lg:text-6xl"
					>
						Correo
					</h2>
					<p class="mt-2 text-sm text-base-content/70 lg:text-base">
						Adjunta ejemplos o documentos.
					</p>
					<span
						class="mt-6 inline-flex h-12 max-w-full items-center gap-2 rounded-full border border-base-400 px-5 text-sm font-medium text-base-content transition-colors duration-200 group-hover:border-base-content lg:text-base"
					>
						<span class="truncate">{email}</span>
						<ArrowUpRight class="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
					</span>
				</div>
			</a>
		</div>
	</div>
</section>

<script lang="ts">
	import documento from '$lib/assets/images/site/metodo-registro.avif';
	import robot from '$lib/assets/images/site/metodo-robot.avif';
	import sello from '$lib/assets/images/site/metodo-sello.avif';
	import telefono from '$lib/assets/images/site/contacto-telefono.avif';
	import { whatsappUrlWith } from '$lib/constants/contact';
	import type { Plan } from '$convex/agentV2/graficos';
	import { imprime } from '../movimiento';

	interface Props {
		plan: Plan;
		/** Falso al volver a una conversación: las líneas ya están trazadas. */
		vivo: boolean;
	}
	let { plan, vivo }: Props = $props();

	const pasos = $derived([
		{ img: plan.origen === 'mensaje' ? telefono : documento, ...plan.llega },
		{ img: robot, ...plan.hace },
		{ img: sello, ...plan.decide }
	]);
	const mensaje = $derived(
		[
			`Hola, Vanchi. Quiero un asistente para mi ${plan.negocio.replace(/^mi\s+/i, '')}.`,
			'',
			`Tarea: ${plan.tarea}.`,
			...pasos.map((p, i) => `${i + 1}. ${p.titulo} (${p.detalle})`)
		].join('\n')
	);
</script>

<ol class={['relative grid grid-cols-3 gap-2 lg:gap-3', vivo && 'traza']}>
	{#each pasos as { img, titulo, detalle }, i (i)}
		<li data-entra class="flex flex-col items-center text-center leading-snug">
			<img
				src={img}
				alt=""
				class="estampa mb-3 h-20 max-w-[80%] object-contain lg:h-25"
				{@attach imprime(i)}
			/>
			<span class="font-display font-semibold text-balance">{titulo}</span>
			<span class="text-sm text-balance text-secondary">{detalle}</span>
		</li>
	{/each}
</ol>

<dl
	data-entra
	class="mt-5 grid grid-cols-2 divide-x divide-base-300 border-y border-base-300 py-3.5 text-center leading-snug"
>
	<div class="flex flex-col-reverse justify-end px-2">
		<dt class="text-sm text-secondary">Tiempo de referencia</dt>
		<dd class="font-display text-lg font-semibold lg:text-xl">2 a 4 semanas</dd>
	</div>
	<div class="flex flex-col-reverse justify-end px-2">
		<dt class="text-sm text-secondary">Con IGV, si es un proyecto simple</dt>
		<dd class="font-display text-lg font-semibold lg:text-xl">Desde S/ 1,000</dd>
	</div>
</dl>

<a
	data-entra
	href={whatsappUrlWith(mensaje)}
	target="_blank"
	rel="external noopener noreferrer"
	class="mx-auto mt-4 flex min-h-11 w-fit items-center rounded-full bg-base-content px-5 text-sm font-medium text-base-100"
>
	Conversar este plan por WhatsApp
</a>

<style>
	/* Línea de puntos entre los dibujos. Se traza de izquierda a derecha. */
	ol::before,
	ol::after {
		content: '';
		position: absolute;
		top: 2.5rem;
		width: 10%;
		height: 2px;
		background: radial-gradient(circle, var(--color-accent) 1px, transparent 1.3px) 0 0 / 7px 2px;
	}
	ol::before {
		left: 28.3%;
	}
	ol::after {
		right: 28.3%;
	}
	.traza::before,
	.traza::after {
		animation: trazar 0.6s 0.7s ease-out backwards;
	}
	.traza::after {
		animation-delay: 1.3s;
	}
	@keyframes trazar {
		from {
			clip-path: inset(0 100% 0 0);
		}
		to {
			clip-path: inset(0);
		}
	}
	@media (min-width: 1024px) {
		ol::before,
		ol::after {
			top: 3.125rem;
			width: 13%;
		}
		ol::before {
			left: 26.8%;
		}
		ol::after {
			right: 26.8%;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.traza::before,
		.traza::after {
			animation: none;
		}
	}
</style>

<script lang="ts">
	/** Conversación de ejemplo que se escribe sola. El espacio ya está reservado: nada salta. */
	import { onMount, tick } from 'svelte';
	import type { Mensajes } from '$convex/agentV2/graficos';
	import { espera, QUIETO } from '../movimiento';

	interface Props {
		mensajes: Mensajes;
		vivo: boolean;
		onmostrar?: (el: Element) => void;
	}
	let { mensajes, vivo, onmostrar }: Props = $props();

	// svelte-ignore state_referenced_locally
	let visibles = $state(vivo && !QUIETO ? 0 : mensajes.length);
	let escribiendo = $state(false);
	let lista: HTMLElement;

	onMount(() => {
		let sigue = true;
		void (async () => {
			await espera(450);
			while (sigue && visibles < mensajes.length) {
				escribiendo = mensajes[visibles].de === 'asistente';
				visibles++;
				await tick();
				if (sigue) onmostrar?.(lista.children[visibles - 1]);
				if (escribiendo) {
					await espera(900);
					escribiendo = false;
				}
				await espera(700);
			}
		})();
		return () => (sigue = false);
	});
</script>

<div data-entra class="mx-auto max-w-[30rem] rounded-2xl border border-base-300 p-4">
	<p class="mb-3 text-center text-sm text-secondary">Ejemplo</p>
	<ol bind:this={lista} class="flex flex-col gap-2">
		{#each mensajes as { de, texto }, i (i)}
			{@const tecleando = escribiendo && i === visibles - 1}
			<li
				class={[
					'relative w-fit max-w-[82%] rounded-2xl border border-base-300 px-3.5 py-2 text-sm leading-normal lg:text-base',
					de === 'cliente' && 'ml-auto bg-base-200',
					i >= visibles && 'invisible',
					vivo && i < visibles && 'entra'
				]}
			>
				<span class="sr-only">{de === 'cliente' ? 'Cliente' : 'Asistente'}: </span>
				<span class={tecleando ? 'opacity-0' : ''}>{texto}</span>
				{#if tecleando}
					<span class="absolute top-1/2 left-3.5 flex -translate-y-1/2 gap-1" aria-hidden="true">
						<i></i><i></i><i></i>
					</span>
				{/if}
			</li>
		{/each}
	</ol>
</div>

<style>
	.entra {
		animation: entrar 0.34s cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	@keyframes entrar {
		from {
			opacity: 0;
			transform: translateY(12px) scale(0.96);
		}
	}
	i {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--color-secondary);
		animation: punto 1s infinite;
	}
	i:nth-child(2) {
		animation-delay: 0.15s;
	}
	i:nth-child(3) {
		animation-delay: 0.3s;
	}
	@keyframes punto {
		0%,
		60%,
		100% {
			opacity: 0.25;
		}
		30% {
			opacity: 1;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.entra,
		i {
			animation: none;
		}
	}
</style>

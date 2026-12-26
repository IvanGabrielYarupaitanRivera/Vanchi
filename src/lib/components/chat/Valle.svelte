<script lang="ts">
	/**
	 * El valle donde nació Vanchi, con Rambo vigilando desde el cerro. Hay un dibujo para el día y otro
	 * para la noche: no se invierten los colores. Cuando el texto llega, primero se va la luna y después
	 * se aclaran los cerros.
	 */
	import { fade } from 'svelte/transition';
	import dia from '$lib/assets/images/site/chat-valle-dia.avif';
	import noche from '$lib/assets/images/site/chat-valle-noche.avif';
	import { QUIETO } from './movimiento';

	interface Props {
		/** El texto todavía no llega a la luna. */
		cielo: boolean;
		/** El texto todavía no llega a los cerros. */
		cerros: boolean;
	}
	let { cielo, cerros }: Props = $props();
</script>

<div
	data-valle
	aria-hidden="true"
	in:fade={{ duration: QUIETO ? 0 : 900 }}
	style:--luna={cielo ? 1 : 0}
	class="valle pointer-events-none absolute inset-x-0 bottom-0 aspect-[4/1] max-h-[70%] min-h-40 w-full"
>
	{#each [{ src: dia, cuando: 'de-dia' }, { src: noche, cuando: 'de-noche' }] as { src, cuando } (cuando)}
		<img
			{src}
			alt=""
			class={[
				cuando,
				'absolute inset-0 h-full w-full object-cover object-[84%_100%] transition-opacity duration-500',
				cerros ? 'opacity-100' : 'opacity-15'
			]}
		/>
	{/each}
</div>

<style>
	@property --luna {
		syntax: '<number>';
		inherits: true;
		initial-value: 1;
	}
	/* Solo se borra el cielo que queda detrás del texto; a los lados siguen las estrellas. */
	.valle {
		--ancho: 100%;
		mask-image: radial-gradient(
			ellipse var(--ancho) 62% at 50% 0,
			rgb(0 0 0 / var(--luna)) 75%,
			#000
		);
		transition: --luna 0.5s;
	}
	@media (min-width: 1024px) {
		.valle {
			--ancho: 36%;
		}
	}
	.de-noche {
		display: none;
	}
	:global(html.noche) .de-dia {
		display: none;
	}
	:global(html.noche) .de-noche {
		display: block;
	}
</style>

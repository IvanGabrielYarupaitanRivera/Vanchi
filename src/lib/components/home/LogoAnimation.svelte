<script lang="ts">
	/**
	 * @component LogoAnimation.svelte
	 * @description Animación del logo Sol y luna (6 s, sin sonido). Se carga al acercarse, se
	 * reproduce al entrar en pantalla y termina en el nombre. Un clic la pausa o la repite.
	 * Con movimiento reducido, o si el navegador bloquea la reproducción, muestra el logo fijo.
	 */
	import type { Attachment } from 'svelte/attachments';
	import animation from '$lib/assets/video/sol-y-luna.mp4';
	import still from '$lib/assets/video/sol-y-luna.webp';

	let video = $state<HTMLVideoElement>();
	let paused = $state(true);
	let poster = $state<string>();

	async function play() {
		try {
			await video?.play();
		} catch (error) {
			// AbortError: se pausó antes de empezar; no es un bloqueo del navegador.
			if (!(error instanceof DOMException && error.name === 'AbortError')) poster = still;
		}
	}

	const playInView: Attachment<HTMLVideoElement> = (node) => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			poster = still;
			return;
		}

		const loader = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				node.preload = 'auto';
				loader.disconnect();
			},
			{ rootMargin: '600px' }
		);
		const player = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) {
					node.pause();
					node.currentTime = 0;
				} else if (entry.intersectionRatio >= 0.5 && node.currentTime === 0) {
					void play();
				}
			},
			{ threshold: [0, 0.5] }
		);
		loader.observe(node);
		player.observe(node);

		return () => {
			loader.disconnect();
			player.disconnect();
		};
	};
</script>

<button
	type="button"
	onclick={() => (paused ? play() : video?.pause())}
	aria-label={paused ? 'Reproducir la animación del logo de Vanchi' : 'Pausar la animación'}
	class="block aspect-square w-full cursor-pointer overflow-hidden rounded-2xl border border-base-300 bg-base-100"
>
	<video
		bind:this={video}
		bind:paused
		{@attach playInView}
		src={animation}
		{poster}
		width="960"
		height="960"
		preload="none"
		muted
		playsinline
		disablepictureinpicture
		class="h-full w-full object-cover"
	></video>
</button>

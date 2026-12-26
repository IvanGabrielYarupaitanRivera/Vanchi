<script lang="ts">
	import Header from '$lib/components/Header.svelte';
	import '$lib/components/chat/chat.css';
	import { acomodar } from '$lib/components/chat/movimiento';

	let { children } = $props();
	let caja: HTMLElement;

	// La página no se desplaza: solo lo hace la conversación.
	$effect(() => {
		const { documentElement: html, body } = document;
		const previo = [html.style.overflow, body.style.overflow];
		html.style.overflow = body.style.overflow = 'hidden';
		return () => {
			[html.style.overflow, body.style.overflow] = previo;
		};
	});

	// El teclado del celular tapa la página y la corre hacia arriba: el chat ocupa solo lo que se ve.
	$effect(() => {
		const vista = window.visualViewport;
		if (!vista) return;
		let corrida = vista.offsetTop;
		const ajustar = () => {
			// Con zoom, la vista es solo un trozo de la página: no se toca.
			if (vista.scale > 1.01) return;
			const pie = caja.querySelector('[data-pie]');
			const antes = (pie?.getBoundingClientRect().top ?? 0) - corrida + vista.offsetTop;
			const crece = vista.height > caja.clientHeight + 1;
			corrida = vista.offsetTop;
			caja.style.top = `${corrida}px`;
			caja.style.height = `${vista.height}px`;
			// Al cerrarse el teclado, el cuadro baja con él en vez de saltar.
			if (pie && crece) acomodar(pie, antes, 260);
		};
		ajustar();
		vista.addEventListener('resize', ajustar);
		vista.addEventListener('scroll', ajustar);
		return () => {
			vista.removeEventListener('resize', ajustar);
			vista.removeEventListener('scroll', ajustar);
		};
	});
</script>

<div
	bind:this={caja}
	data-chat
	class="fixed inset-x-0 top-0 flex h-dvh flex-col bg-base-100 text-base-content"
>
	<div class="shrink-0">
		<Header />
	</div>
	<main class="relative flex min-h-0 flex-1 flex-col overflow-hidden">
		{@render children()}
	</main>
</div>

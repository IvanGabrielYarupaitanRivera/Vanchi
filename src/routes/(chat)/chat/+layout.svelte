<script lang="ts">
	import Header from '$lib/components/Header.svelte';
	import '$lib/components/chat/chat.css';

	let { children } = $props();

	// La página no se desplaza: solo lo hace la conversación.
	$effect(() => {
		const { documentElement: html, body } = document;
		const previo = [html.style.overflow, body.style.overflow];
		html.style.overflow = body.style.overflow = 'hidden';
		return () => {
			[html.style.overflow, body.style.overflow] = previo;
		};
	});
</script>

<div class="fixed inset-x-0 top-0 flex h-dvh flex-col bg-base-100 text-base-content">
	<div class="shrink-0">
		<Header />
	</div>
	<main class="relative flex min-h-0 flex-1 flex-col overflow-hidden">
		{@render children()}
	</main>
</div>

<script lang="ts">
	interface Props {
		onSelect: (text: string) => void;
	}

	let { onSelect = () => {} }: Props = $props();

	const suggestions = [
		'¿Qué proyectos reales han hecho?',
		'¿Cómo trabajan en cada proyecto?',
		'¿Cuánto cuesta implementar un agente de IA?'
	];
</script>

<div class="flex flex-col items-center text-center">
	<h1 class="vanchi-display text-2xl text-base-content sm:text-3xl sm:leading-tight">
		Habla con el agente. Sin demo armada, sin truco.
	</h1>
	<p class="mt-3 max-w-md text-sm leading-relaxed text-base-content/50">
		Este agente conoce nuestros proyectos, cómo trabajamos, los precios y los sectores que
		atendemos. Sabe de ENCAP, Molaric, Junín360 y los demás casos. Pregúntale lo que quieras: sus
		respuestas no están prefabricadas.
	</p>
	<div class="mt-8 space-y-2">
		<p class="text-sm tracking-normal text-base-content/30">Pregúntale al agente</p>
		{#each suggestions as s (s)}
			<button
				class="block w-full cursor-pointer border-b border-base-300 py-2 text-left font-sans text-sm text-base-content/70 transition-colors duration-100 hover:text-base-content"
				onclick={() => onSelect(s)}
			>
				{s}
			</button>
		{/each}
	</div>
</div>

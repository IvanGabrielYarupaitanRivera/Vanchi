<script lang="ts">
	import { onMount } from 'svelte';
	import { anima, VIAJE } from '../movimiento';

	const SEMANAS = 12;
	const plazos = [
		{ nombre: 'Una sola tarea', de: 2, a: 4 },
		{ nombre: 'Varias herramientas', de: 4, a: 8 },
		{ nombre: 'Varios asistentes', de: 8, a: 12 }
	];

	let caja: HTMLElement;
	onMount(() => {
		caja.querySelectorAll('[data-barra]').forEach((barra, i) =>
			anima(barra, [{ transform: 'scaleX(0)' }, { transform: 'none' }], 800, {
				delay: 260 + i * 180,
				easing: VIAJE
			})
		);
	});
</script>

<div
	bind:this={caja}
	data-entra
	class="rounded-2xl border border-base-300 px-4 pt-4 pb-3 text-sm lg:px-6 lg:pt-5 lg:text-base"
>
	{#each plazos as { nombre, de, a } (nombre)}
		<div class="flex justify-between gap-3 pt-1 pb-1">
			<span>{nombre}</span>
			<span class="font-semibold whitespace-nowrap">{de} a {a} semanas</span>
		</div>
		<div class="mb-3 h-2.5 rounded-full bg-base-200" aria-hidden="true">
			<div
				data-barra
				class="h-full origin-left rounded-full bg-accent"
				style:margin-left="{(de / SEMANAS) * 100}%"
				style:width="{((a - de) / SEMANAS) * 100}%"
			></div>
		</div>
	{/each}
	<div
		class="flex justify-between border-t border-base-300 pt-2 text-sm text-secondary"
		aria-hidden="true"
	>
		<span>Hoy</span><span>Semana 4</span><span>Semana 8</span><span>Semana 12</span>
	</div>
</div>

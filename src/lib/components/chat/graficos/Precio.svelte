<script lang="ts">
	import pieza from '$lib/assets/images/site/precio-pieza.avif';
	import rompecabezas from '$lib/assets/images/site/precio-rompecabezas.avif';
	import { imprime } from '../movimiento';

	const opciones = [
		{
			img: pieza,
			nombre: 'Proyecto simple',
			precio: 'Desde S/ 1,000',
			nota: '15 días de correcciones'
		},
		{
			img: rompecabezas,
			nombre: 'Proyecto a medida',
			precio: 'Se cotiza',
			nota: 'Precio exacto antes de empezar'
		}
	];
</script>

<div class="grid grid-cols-2 gap-3">
	{#each opciones as { img, nombre, precio, nota }, i (nombre)}
		<div
			data-entra
			class="flex flex-col items-center rounded-2xl border border-base-300 px-2 py-4 text-center text-sm leading-snug lg:px-4"
		>
			<img src={img} alt="" class="estampa mb-2 h-21" {@attach imprime(i)} />
			<p class="text-secondary">{nombre}</p>
			<p class="font-display text-lg font-semibold tracking-[-0.02em] lg:text-xl">{precio}</p>
			<p class="text-secondary">{nota}</p>
		</div>
	{/each}
</div>

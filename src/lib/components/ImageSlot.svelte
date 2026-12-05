<script lang="ts">
	/**
	 * @component ImageSlot.svelte
	 * @description Hueco de imagen editorial. Busca automáticamente un archivo
	 * `src/lib/assets/images/site/<name>.(avif|webp|png|jpg|jpeg)`.
	 * - Si existe, lo muestra.
	 * - Si no existe, muestra un marcador de papel punteado (y en desarrollo,
	 *   el nombre del archivo esperado para que sea fácil reemplazarlo).
	 *
	 * Así, para poner una imagen basta con guardarla con el nombre indicado.
	 */

	interface Props {
		name: string;
		alt: string;
		/** Clase de proporción, p. ej. 'aspect-4/3' */
		ratio?: string;
		class?: string;
		/** Encaje de la imagen: cover para fotos/escenas, contain para piezas recortadas */
		fit?: 'cover' | 'contain';
		eager?: boolean;
	}

	let {
		name,
		alt,
		ratio = 'aspect-4/3',
		class: className = '',
		fit = 'cover',
		eager = false
	}: Props = $props();

	const files = import.meta.glob<string>(
		'/src/lib/assets/images/site/*.{avif,webp,png,jpg,jpeg}',
		{ eager: true, import: 'default' }
	);

	const src = $derived(
		Object.entries(files).find(([path]) => {
			const file = path.split('/').pop() ?? '';
			return file.slice(0, file.lastIndexOf('.')) === name;
		})?.[1]
	);

	const isDev = import.meta.env.DEV;
</script>

<div
	class="relative overflow-hidden rounded-2xl border border-base-300 bg-base-200 {ratio} {className}"
>
	{#if src}
		<img
			{src}
			{alt}
			class="h-full w-full {fit === 'cover' ? 'object-cover' : 'object-contain p-6'}"
			loading={eager ? 'eager' : 'lazy'}
			decoding="async"
		/>
	{:else}
		<div class="absolute inset-0 vanchi-dot-grid" role="img" aria-label={alt}></div>
		{#if isDev}
			<p
				class="absolute bottom-3 left-3 rounded-full border border-base-300 bg-base-100 px-3 py-1 text-xs font-medium text-secondary"
			>
				Imagen pendiente · {name}
			</p>
		{/if}
	{/if}
</div>

<script lang="ts">
	/** Resumen de la conversación, editable, para llevarlo a WhatsApp. Nada se envía solo. */
	import { whatsappUrlWith } from '$lib/constants/contact';
	import { subir } from './movimiento';

	interface Props {
		/** `null` mientras se escribe. */
		texto: string | null;
	}
	let { texto = $bindable() }: Props = $props();
</script>

<section
	aria-labelledby="resumen-titulo"
	aria-busy={texto === null}
	class="mx-auto mb-4 max-w-166 border-t border-base-300 pt-6 text-center"
>
	<h2
		id="resumen-titulo"
		class="font-display text-2xl leading-[1.1] font-semibold tracking-[-0.03em] lg:text-[2.125rem]"
	>
		Tu resumen
	</h2>
	{#if texto === null}
		<p class="mt-3 text-secondary">Escribiendo tu mensaje…</p>
	{:else}
		<div {@attach (caja) => subir(caja.children)}>
			<label for="resumen" class="mt-3 block text-secondary">
				Cámbialo si quieres. Nada se envía hasta que tú lo mandes.
			</label>
			<textarea
				id="resumen"
				bind:value={texto}
				maxlength="1200"
				class="mt-4 field-sizing-content min-h-28 w-full resize-none rounded-2xl border border-base-300 bg-base-200 p-4 text-left text-base leading-relaxed focus:border-base-content focus:outline-none"
			></textarea>
			<a
				href={whatsappUrlWith(texto)}
				target="_blank"
				rel="external noopener noreferrer"
				class="mx-auto mt-3 flex min-h-11 w-fit items-center rounded-full bg-base-content px-5 text-sm font-medium text-base-100"
			>
				Abrir en WhatsApp
			</a>
		</div>
	{/if}
</section>

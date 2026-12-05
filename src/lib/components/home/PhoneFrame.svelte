<script lang="ts">
	/**
	 * @component PhoneFrame.svelte
	 * @description Marco de teléfono compartido por las escenas del caso ENCAP (Sofía y el
	 * tutor). Altura fija de pantalla para que al cambiar de pestaña no haya saltos.
	 * El contenido es una columna flex: cabecera, cuerpo (`flex-1 min-h-0`) y barra inferior.
	 */
	import type { Snippet } from 'svelte';

	interface Props {
		/** Clases de fondo y texto de la barra de estado (debe coincidir con la cabecera). */
		statusClass: string;
		/** Clases de fondo de la pantalla. */
		screenClass?: string;
		children: Snippet;
	}

	let { statusClass, screenClass = '', children }: Props = $props();
</script>

<div
	class="relative mx-auto w-full max-w-[20rem] rounded-[2.75rem] bg-[#0b0b0b] p-2.5 ring-1 ring-white/15"
	aria-hidden="true"
>
	<div
		class="relative flex h-132 flex-col overflow-hidden rounded-[2.25rem] text-[13px] leading-snug {screenClass}"
	>
		<!-- Barra de estado -->
		<div
			class="flex shrink-0 items-center justify-between px-6 pt-2.5 pb-1 text-[11px] font-medium {statusClass}"
		>
			<span>9:41</span>
			<span class="h-5 w-20 rounded-full bg-[#0b0b0b]"></span>
			<span class="flex gap-0.5">
				<span class="h-2 w-1 rounded-sm bg-current opacity-90"></span>
				<span class="h-2.5 w-1 rounded-sm bg-current opacity-90"></span>
				<span class="h-3 w-1 rounded-sm bg-current opacity-90"></span>
			</span>
		</div>
		{@render children()}
	</div>
</div>

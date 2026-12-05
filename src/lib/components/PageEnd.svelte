<script lang="ts">
	/**
	 * @component PageEnd.svelte
	 * @description Cierre común de las páginas internas: enlaces relacionados + CTA final.
	 * Los componentes Footer.svelte de cada página delegan aquí.
	 */
	import type { Snippet } from 'svelte';
	import FinalCta from '$lib/components/home/FinalCta.svelte';

	interface Props {
		children?: Snippet;
		title?: string;
		accent?: string;
		text?: string;
		/** false en /contacto: el cierre repetiría los mismos canales. */
		cta?: boolean;
	}

	let { children, title, accent, text, cta = true }: Props = $props();
</script>

{#if children}
	<nav aria-label="Sigue explorando" class="w-full px-5 pb-16 lg:px-8 lg:pb-20">
		<div
			class="mx-auto flex max-w-6xl flex-col gap-4 border-t border-base-300 pt-8 lg:flex-row lg:items-center lg:gap-10"
		>
			<p class="shrink-0 text-sm font-medium text-base-content">Sigue explorando</p>
			<div
				class="flex flex-wrap gap-2 text-sm [&>a]:inline-flex [&>a]:h-10 [&>a]:items-center [&>a]:rounded-full [&>a]:border [&>a]:border-base-300 [&>a]:px-4 [&>a]:transition-colors [&>a]:duration-200 [&>a:hover]:border-base-content"
			>
				{@render children()}
			</div>
		</div>
	</nav>
{/if}

{#if cta}
	<FinalCta {title} {accent} {text} />
{/if}

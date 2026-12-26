<script lang="ts">
	/** El único botón hacia WhatsApp dentro del chat, con el mensaje ya escrito. */
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import SocialLogo from '$lib/assets/icons/network/SocialLogo.svelte';
	import { whatsappUrlWith } from '$lib/constants/contact';

	interface Props extends Omit<HTMLAnchorAttributes, 'href' | 'class'> {
		mensaje: string;
		children: Snippet;
	}
	let { mensaje, children, ...resto }: Props = $props();
</script>

<a
	{...resto}
	href={whatsappUrlWith(mensaje)}
	target="_blank"
	rel="external noopener noreferrer"
	class="mx-auto flex min-h-12 w-fit items-center gap-2.5 rounded-full bg-whatsapp px-6 font-semibold text-whatsapp-content transition-colors duration-200 hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content"
>
	<SocialLogo name="whatsapp" class="h-5 w-5 shrink-0" />
	{@render children()}
</a>

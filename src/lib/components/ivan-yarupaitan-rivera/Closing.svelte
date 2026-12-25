<script lang="ts">
	/**
	 * @component Closing.svelte
	 * @description Cierre personal: una sola acción sobre la cordillera.
	 */
	import CommandAction from '$lib/components/ui/CommandAction/CommandAction.svelte';
	import { whatsappUrlWith } from '$lib/constants/contact';
	import mountains from '$lib/assets/images/site/hero-cordillera.avif';
	import mountainsMobile from '$lib/assets/images/site/hero-cordillera.avif?w=960&format=avif&quality=50&imagetools';
</script>

<section class="pt-20 text-center lg:pt-28">
	<div class="px-5 lg:px-8">
		<h2 class="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] lg:text-5xl">
			¿<span class="text-accent">Conversamos</span>?
		</h2>
		<div class="mt-6 flex justify-center">
			<CommandAction
				label="Escríbeme por WhatsApp"
				href={whatsappUrlWith('Hola Ivan, vi tu página y quiero conversar contigo.')}
			/>
		</div>
	</div>
	<picture>
		<source media="(min-width: 1024px)" srcset={mountains} />
		<img
			src={mountainsMobile}
			alt=""
			width="1376"
			height="368"
			loading="lazy"
			class="mt-10 h-auto w-full mask-t-from-75% mix-blend-multiply"
		/>
	</picture>
</section>

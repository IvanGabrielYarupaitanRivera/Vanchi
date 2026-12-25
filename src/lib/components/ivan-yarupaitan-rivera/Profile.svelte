<script lang="ts">
	/**
	 * @component Profile.svelte
	 * @description Portada personal: nombre, foto al centro y dos credenciales a cada lado.
	 * Solo datos comprobables: el CIP figura en el Colegio de Ingenieros y la tesis en la UPLA.
	 */
	import CommandAction from '$lib/components/ui/CommandAction/CommandAction.svelte';
	import portrait from '$lib/assets/images/ivan.webp?w=400;640&format=avif&quality=60&as=srcset&imagetools';
	import portraitFallback from '$lib/assets/images/ivan.webp';

	interface Credential {
		title: string;
		detail: string;
		href?: string;
	}

	const left: Credential[] = [
		{ title: 'Ingeniero colegiado', detail: 'CIP 367539' },
		{ title: 'Ing. de Sistemas', detail: 'Universidad Peruana Los Andes' }
	];
	const right: Credential[] = [
		{ title: 'Maestría en IA', detail: 'U. Continental, en curso' },
		{
			title: 'Tesis de 2024',
			detail: 'Leer la tesis',
			href: 'https://hdl.handle.net/20.500.12848/8452'
		}
	];
</script>

{#snippet column(items: Credential[], side: string)}
	<ul class="grid grid-rows-2 divide-y divide-base-300 text-center {side}">
		{#each items as item (item.title)}
			<li class="px-2 py-5 lg:flex lg:flex-col lg:justify-center">
				<p class="font-display text-base font-semibold tracking-[-0.02em] lg:text-xl">
					{item.title}
				</p>
				{#if item.href}
					<a
						href={item.href}
						target="_blank"
						rel="external noopener noreferrer"
						class="relative mx-auto inline-block w-fit text-sm font-medium underline decoration-secondary underline-offset-4 after:absolute after:-inset-3 hover:decoration-base-content lg:text-base"
						>{item.detail}</a
					>
				{:else}
					<p class="text-sm text-secondary lg:text-base">{item.detail}</p>
				{/if}
			</li>
		{/each}
	</ul>
{/snippet}

<header class="px-5 pt-8 lg:px-8 lg:pt-10">
	<div class="mx-auto max-w-6xl text-center">
		<h1
			class="font-display text-[min(2.5rem,10.2vw)] leading-[1.06] font-semibold tracking-[-0.035em] lg:text-7xl"
		>
			Ivan <span class="block text-accent lg:inline">Yarupaitan Rivera</span>
		</h1>
		<p class="mt-4 text-base text-balance text-secondary lg:text-lg">
			Ingeniero de sistemas y fundador de Vanchi. Creo software con IA.
		</p>
		<div class="mt-6 flex justify-center">
			<CommandAction
				label="Ver LinkedIn"
				href="https://www.linkedin.com/in/ivan-yarupaitan-rivera/"
			/>
		</div>

		<div class="mt-8 grid grid-cols-2 lg:mt-10 lg:grid-cols-[1fr_20rem_1fr] lg:gap-12">
			<figure
				class="col-span-2 mx-auto mb-5 w-full max-w-68 lg:order-2 lg:col-span-1 lg:mb-0 lg:max-w-none"
			>
				<picture>
					<source type="image/avif" srcset={portrait} sizes="(min-width: 1024px) 320px, 272px" />
					<img
						src={portraitFallback}
						alt="Ivan Gabriel Yarupaitan Rivera, ingeniero de sistemas y fundador de Vanchi"
						width="768"
						height="1024"
						fetchpriority="high"
						class="aspect-4/5 w-full rounded-2xl object-cover"
					/>
				</picture>
			</figure>
			{@render column(left, 'lg:order-1')}
			{@render column(right, 'border-l border-base-300 lg:order-3 lg:border-l-0')}
		</div>
	</div>
</header>

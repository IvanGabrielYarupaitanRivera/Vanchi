<script lang="ts">
	/**
	 * @component Redes.svelte
	 * @description Redes de Ivan en una sola fila de pastillas: GitHub y LinkedIn primero
	 * (verifican trayectoria), luego el resto.
	 */
	import { ArrowUpRight } from '@lucide/svelte';

	const links = [
		{ name: 'GitHub', href: 'https://github.com/IvanGabrielYarupaitanRivera' },
		{ name: 'LinkedIn', href: 'https://linkedin.com/in/ivan-yarupaitan-rivera' },
		{ name: 'YouTube', href: 'https://youtube.com/@VanchiDev' },
		{ name: 'Instagram', href: 'https://instagram.com/vanchi.dev' },
		{ name: 'TikTok', href: 'https://tiktok.com/@vanchi.dev' },
		{ name: 'X', href: 'https://x.com/Vanchi_Dev' },
		{ name: 'Facebook', href: 'https://facebook.com/vanchi.dev' }
	];
</script>

<section class="w-full px-5 pb-16 lg:px-8 lg:pb-20">
	<div
		class="mx-auto flex max-w-6xl flex-col gap-4 rounded-2xl bg-base-200 p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8"
	>
		<p class="font-display text-xl font-semibold tracking-[-0.01em] text-base-content">
			También nos encuentras en
		</p>
		<ul class="flex flex-wrap gap-2">
			{#each links as link (link.name)}
				<li>
					<a
						href={link.href}
						target="_blank"
						rel="external noopener noreferrer"
						class="group inline-flex h-10 items-center gap-1.5 rounded-full border border-base-300 bg-base-100 px-4 text-sm font-medium text-base-content/80 transition-colors duration-200 hover:border-base-content hover:text-base-content"
					>
						{link.name}
						<ArrowUpRight
							class="h-3.5 w-3.5 opacity-50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
							strokeWidth={1.75}
							aria-hidden="true"
						/>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

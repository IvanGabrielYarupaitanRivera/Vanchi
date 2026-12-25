<script lang="ts">
	/**
	 * @component Redes.svelte
	 * @description Redes de Vanchi: un logo grande por red, reconocible de un vistazo.
	 */
	import SocialLogo, { type SocialName } from '$lib/assets/icons/network/SocialLogo.svelte';

	const links: { logo: SocialName; name: string; href: string }[] = [
		{ logo: 'tiktok', name: 'TikTok', href: 'https://tiktok.com/@vanchi.dev' },
		{ logo: 'instagram', name: 'Instagram', href: 'https://instagram.com/vanchi.dev' },
		{ logo: 'facebook', name: 'Facebook', href: 'https://facebook.com/vanchi.dev' },
		{ logo: 'youtube', name: 'YouTube', href: 'https://youtube.com/@VanchiDev' },
		{
			logo: 'linkedin',
			name: 'LinkedIn',
			href: 'https://linkedin.com/in/ivan-yarupaitan-rivera'
		},
		{ logo: 'x', name: 'X', href: 'https://x.com/Vanchi_Dev' },
		{ logo: 'github', name: 'GitHub', href: 'https://github.com/IvanGabrielYarupaitanRivera' }
	];
</script>

<section class="w-full px-5 pb-16 lg:px-8 lg:pb-24">
	<div class="mx-auto max-w-6xl">
		<h2
			class="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-base-content lg:text-5xl"
		>
			Síguenos
		</h2>
		<ul class="mt-6 grid grid-cols-4 gap-2 lg:mt-10 lg:grid-cols-7 lg:gap-3">
			{#each links as link (link.name)}
				<li>
					<a
						href={link.href}
						target="_blank"
						rel="external noopener noreferrer"
						class="flex aspect-square flex-col items-center justify-center gap-2.5 rounded-2xl border border-base-300 bg-base-200 text-base-content transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-base-content hover:bg-base-content hover:text-base-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content motion-reduce:transition-none lg:gap-4"
					>
						<SocialLogo name={link.logo} class="h-7 w-7 lg:h-10 lg:w-10" />
						<span class="text-xs font-medium lg:text-sm">{link.name}</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<script lang="ts">
	/**
	 * @component Assets.svelte
	 * @description Enlaces del caso (sitio, video, código) como pastillas compactas.
	 * El sitio en vivo es el principal.
	 */
	import { ArrowUpRight, Github, Play } from '@lucide/svelte';
	import type { CaseStudy } from '$lib/types/project';

	let { assets }: { assets: CaseStudy['assets'] } = $props();

	const base =
		'inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors duration-200';
</script>

{#if assets.liveUrl || assets.videoYoutube || assets.repoUrl}
	<div class="flex flex-wrap gap-2">
		{#if assets.liveUrl}
			<a
				href={assets.liveUrl}
				target="_blank"
				rel="external noopener noreferrer"
				class={[base, 'group bg-base-content text-base-100']}
			>
				Ver sitio
				<ArrowUpRight
					class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
					strokeWidth={1.75}
					aria-hidden="true"
				/>
			</a>
		{/if}
		{#if assets.videoYoutube}
			<a
				href={assets.videoYoutube}
				target="_blank"
				rel="external noopener noreferrer"
				class={[base, 'border border-base-300 text-base-content hover:border-base-content']}
			>
				<Play class="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
				Video
			</a>
		{/if}
		{#if assets.repoUrl}
			<a
				href={assets.repoUrl}
				target="_blank"
				rel="external noopener noreferrer"
				class={[base, 'border border-base-300 text-base-content hover:border-base-content']}
			>
				<Github class="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
				Código
			</a>
		{/if}
	</div>
{/if}

<script lang="ts">
	/**
	 * @component CaseNav.svelte
	 * @description Índice fijo del caso (solo desktop): lista los capítulos y marca el que se
	 * está leyendo. La sección activa se detecta con un IntersectionObserver montado como
	 * attachment, que se vuelve a crear si cambia la lista de capítulos.
	 */
	import type { Attachment } from 'svelte/attachments';

	export interface CaseChapter {
		id: string;
		title: string;
	}

	let { chapters }: { chapters: CaseChapter[] } = $props();

	let active = $state('');

	/** Observa cada capítulo; el activo es el que cruza la franja superior de la pantalla. */
	const spy: Attachment = () => {
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) if (entry.isIntersecting) active = entry.target.id;
			},
			{ rootMargin: '-25% 0px -65% 0px' }
		);
		for (const chapter of chapters) {
			const el = document.getElementById(chapter.id);
			if (el) observer.observe(el);
		}
		return () => observer.disconnect();
	};
</script>

<nav aria-label="Capítulos del caso" class="hidden lg:col-span-3 lg:block" {@attach spy}>
	<ol class="sticky top-28 flex flex-col gap-0.5">
		{#each chapters as chapter, i (chapter.id)}
			{@const isActive = chapter.id === (active || chapters[0]?.id)}
			<li>
				<a
					href="#{chapter.id}"
					aria-current={isActive ? 'location' : undefined}
					class={[
						'flex items-center gap-3 rounded-lg py-2 text-sm transition-colors duration-200',
						isActive ? 'text-base-content' : 'text-secondary hover:text-base-content'
					]}
				>
					<span
						class={[
							'h-px transition-all duration-300',
							isActive ? 'w-6 bg-base-content' : 'w-3 bg-base-300'
						]}
						aria-hidden="true"
					></span>
					<span class="tabular-nums opacity-60">{String(i + 1).padStart(2, '0')}</span>
					<span class={[isActive && 'font-medium']}>{chapter.title}</span>
				</a>
			</li>
		{/each}
	</ol>
</nav>

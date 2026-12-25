<script lang="ts">
	/**
	 * @component NextCase.svelte
	 * @description Siguiente caso: una tarjeta grande con imagen y nombre, en el orden de la
	 * página de casos (vuelve al primero al llegar al final).
	 */
	import { resolve } from '$app/paths';
	import { ArrowRight } from '@lucide/svelte';
	import { PROJECTS } from '$lib/constants/projects';

	let { currentId }: { currentId: string } = $props();

	const next = $derived.by(() => {
		const i = PROJECTS.findIndex((p) => p.href === `/proyectos/${currentId}`);
		return PROJECTS[(i + 1) % PROJECTS.length];
	});
	const nextSlug = $derived(next.href.replace('/proyectos/', ''));
</script>

<section class="w-full px-5 pt-6 pb-20 lg:px-8 lg:pb-28">
	<div class="mx-auto max-w-6xl">
		<a
			href={resolve('/(main)/proyectos/[projectId]', { projectId: nextSlug })}
			class="group grid overflow-hidden rounded-2xl border border-base-300 bg-base-200 transition-colors duration-300 hover:border-base-content/30 lg:grid-cols-12"
		>
			<div class="flex flex-col justify-between gap-8 p-6 lg:col-span-5 lg:p-10">
				<p class="text-sm text-secondary">Siguiente caso</p>
				<div>
					<p class="text-sm text-secondary">{next.category}</p>
					<p
						class="mt-1 font-display text-3xl font-semibold tracking-[-0.03em] text-base-content lg:text-5xl"
					>
						{next.title}
					</p>
					<span
						class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-base-content lg:text-base"
					>
						Ver caso
						<ArrowRight
							class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
							strokeWidth={1.75}
							aria-hidden="true"
						/>
					</span>
				</div>
			</div>
			<div class="relative aspect-video overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-80">
				<!-- El logo está al 37 % de la altura: el encuadre lo deja al centro -->
				<img
					srcset={next.image}
					sizes="(min-width: 1024px) 36rem, calc(100vw - 2.5rem)"
					width="1013"
					height="1350"
					alt=""
					loading="lazy"
					class="absolute inset-0 h-full w-full object-cover object-[50%_28%] transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none lg:object-[50%_30%]"
				/>
			</div>
		</a>
	</div>
</section>

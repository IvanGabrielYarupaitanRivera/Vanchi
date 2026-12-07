<script lang="ts">
	import Dropdown from '$lib/components/ui/Dropdown/Dropdown.svelte';

	interface FaqItem {
		question: string;
		answer: string;
	}

	let { items }: { items: readonly FaqItem[] } = $props();
</script>

<section class="w-full px-5 py-20 lg:px-8 lg:py-28">
	<div class="mx-auto max-w-6xl">
		<p class="mb-10 vanchi-eyebrow lg:mb-12">FAQ</p>

		<h2
			class="mb-16 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] lg:text-5xl"
		>
			Preguntas<br /><span class="text-accent">frecuentes</span>
		</h2>

		<Dropdown items={items.map((item) => ({ title: item.question, content: item.answer }))} />
	</div>
</section>

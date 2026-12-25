<script lang="ts">
	import Dropdown from '$lib/components/ui/Dropdown/Dropdown.svelte';

	interface FaqItem {
		question: string;
		answer: string;
	}

	let { items }: { items: readonly FaqItem[] } = $props();
</script>

<section class="w-full px-5 pb-20 lg:px-8 lg:pb-28">
	<div class="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12 lg:gap-16">
		<h2
			class="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance text-base-content lg:col-span-5 lg:text-5xl"
		>
			Preguntas <span class="text-accent">rápidas</span>
		</h2>
		<div class="lg:col-span-7">
			<Dropdown items={items.map((item) => ({ title: item.question, content: item.answer }))} />
		</div>
	</div>
</section>

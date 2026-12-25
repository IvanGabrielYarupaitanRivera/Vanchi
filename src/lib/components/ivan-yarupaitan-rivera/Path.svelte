<script lang="ts">
	/**
	 * @component Path.svelte
	 * @description La historia en cuatro momentos. Los dibujos se imprimen punto a punto al llegar.
	 * Sin JavaScript o con movimiento reducido se ven completos desde el inicio.
	 */
	import seal from '$lib/assets/images/site/sobre-mi-sello.avif';
	import wrench from '$lib/assets/images/site/precio-ajuste.avif';
	import laptop from '$lib/assets/images/site/sobre-mi-laptop.avif';
	import robot from '$lib/assets/images/site/metodo-robot.avif';

	const moments = [
		{
			image: seal,
			width: 457,
			height: 480,
			title: 'Huancavelica',
			text: 'Ahí nací. Hoy vivo en Huancayo.'
		},
		{
			image: wrench,
			width: 464,
			height: 560,
			title: 'Soles infinitos',
			text: 'Modificaba Plantas vs. Zombies por curiosidad.'
		},
		{
			image: laptop,
			width: 480,
			height: 373,
			title: 'Hola Mundo',
			text: 'Mi primera página web, en la universidad.'
		},
		{
			image: robot,
			width: 384,
			height: 560,
			title: 'Vanchi',
			text: 'Fundé mi empresa de software e IA.'
		}
	];

	let list: HTMLOListElement | undefined = $state();
	let stage: 'still' | 'waiting' | 'printing' = $state('still');

	$effect(() => {
		if (!list || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		// Si ya está a la vista, se queda como está: ocultarla sería un parpadeo.
		if (list.getBoundingClientRect().top < window.innerHeight) return;
		stage = 'waiting';
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				stage = 'printing';
				observer.disconnect();
			},
			{ threshold: 0.3 }
		);
		observer.observe(list);
		return () => observer.disconnect();
	});
</script>

<section class="px-5 pt-20 lg:px-8 lg:pt-28">
	<div class="mx-auto max-w-6xl text-center">
		<h2 class="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] lg:text-5xl">
			Cómo <span class="text-accent">llegué aquí</span>
		</h2>
		<ol
			bind:this={list}
			class="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:mt-12 lg:grid-cols-4 lg:gap-x-8 {stage}"
		>
			{#each moments as moment, i (moment.title)}
				<li class="relative" style:--n={i}>
					<img
						src={moment.image}
						alt=""
						width={moment.width}
						height={moment.height}
						loading="lazy"
						class="mx-auto mb-5 h-28 w-auto max-w-[72%] object-contain lg:h-36"
					/>
					<h3 class="font-display text-lg font-semibold tracking-[-0.02em] lg:text-xl">
						{moment.title}
					</h3>
					<p class="mx-auto mt-1 max-w-60 text-sm text-balance text-secondary lg:text-base">
						{moment.text}
					</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	@property --punto {
		syntax: '<length>';
		inherits: false;
		initial-value: 6px;
	}

	.waiting img,
	.printing img {
		--punto: 0px;
		mask-image: radial-gradient(circle, #000 var(--punto), transparent calc(var(--punto) + 0.5px));
		mask-size: 8px 8px;
	}
	.printing img {
		animation: imprimir 1.1s calc(var(--n) * 0.35s) cubic-bezier(0.3, 0.1, 0.3, 1) forwards;
	}

	/* Trazo de puntos entre un momento y el siguiente. */
	@media (min-width: 1024px) {
		li + li::before {
			content: '';
			position: absolute;
			top: 4.5rem;
			left: calc(-1rem - 11%);
			width: 22%;
			height: 2px;
			background: radial-gradient(circle, var(--color-accent) 1px, transparent 1.3px) 0 0 / 7px 2px;
		}
		.waiting li + li::before {
			clip-path: inset(0 100% 0 0);
		}
		.printing li + li::before {
			clip-path: inset(0);
			transition: clip-path 0.5s calc(var(--n) * 0.35s) ease-out;
		}
	}

	@keyframes imprimir {
		from {
			--punto: 0px;
		}
		to {
			--punto: 6px;
		}
	}
</style>

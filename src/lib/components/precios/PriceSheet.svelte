<script lang="ts">
	/**
	 * @component PriceSheet.svelte
	 * @description Las dos formas de contratar: una pieza (simple) o varias (a medida).
	 * Las condiciones salen de docs/01-PROJECT/POSICIONAMIENTO.md.
	 */
	import { ArrowDown, ArrowRight, Check, Plus } from '@lucide/svelte';
	import { whatsappUrlWith } from '$lib/constants/contact';
	import piece from '$lib/assets/images/site/precio-pieza.avif';
	import puzzle from '$lib/assets/images/site/precio-rompecabezas.avif';

	const included = ['Un problema resuelto', 'Una conexión', '15 días de correcciones'];
	const separate = ['Hosting y dominio', 'Consumo de IA'];
	const factors = ['Cuántas tareas', 'Cuántas conexiones', 'Cuánta IA'];

	const href = whatsappUrlWith('Hola, Vanchi. Quiero cotizar un proyecto simple.');
</script>

<section class="w-full px-5 pb-20 lg:px-8 lg:pb-28">
	<div class="mx-auto grid max-w-6xl gap-3 lg:grid-cols-12">
		<!-- Proyecto simple -->
		<article
			class="relative flex flex-col rounded-2xl border border-base-300 bg-base-200 p-6 lg:col-span-7 lg:p-10"
		>
			<img
				src={piece}
				alt=""
				width="560"
				height="451"
				class="absolute top-5 right-5 w-24 lg:top-10 lg:right-10 lg:w-48"
			/>
			<h2 class="text-lg font-semibold text-base-content lg:text-xl">Proyecto simple</h2>
			<p class="mt-10 font-display font-semibold text-base-content lg:mt-24">
				<span class="block text-base font-medium text-secondary lg:text-lg">Desde</span>
				<span
					class="mt-1 block text-6xl leading-none tracking-[-0.045em] whitespace-nowrap tabular-nums lg:text-8xl"
					>S/ 1,000</span
				>
				<span class="mt-3 block text-base font-medium text-secondary lg:text-lg">IGV incluido</span>
			</p>

			<div class="mt-8 grid gap-8 border-t border-base-300 pt-8 sm:grid-cols-2 lg:mt-10">
				<div>
					<h3 class="text-sm text-secondary">Incluye</h3>
					<ul class="mt-3 space-y-2.5 text-base font-medium text-base-content">
						{#each included as item (item)}
							<li class="flex items-center gap-3">
								<Check class="h-5 w-5 shrink-0 text-secondary" strokeWidth={2} aria-hidden="true" />
								{item}
							</li>
						{/each}
					</ul>
				</div>
				<div>
					<h3 class="text-sm text-secondary">Se paga aparte</h3>
					<ul class="mt-3 space-y-2.5 text-base text-base-content/75">
						{#each separate as item (item)}
							<li class="flex items-center gap-3">
								<Plus class="h-5 w-5 shrink-0 text-secondary" strokeWidth={2} aria-hidden="true" />
								{item}
							</li>
						{/each}
					</ul>
				</div>
			</div>

			<a
				{href}
				target="_blank"
				rel="external noopener noreferrer"
				class="mt-10 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-base-content bg-base-content px-7 text-sm font-medium whitespace-nowrap text-base-100 transition-all duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content motion-reduce:transition-none sm:self-start"
			>
				Cotizar por WhatsApp
				<ArrowRight class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
			</a>
		</article>

		<!-- Proyecto a medida -->
		<article
			class="relative flex flex-col rounded-2xl border border-base-300 p-6 lg:col-span-5 lg:p-10"
		>
			<img
				src={puzzle}
				alt=""
				width="560"
				height="447"
				class="absolute top-5 right-5 w-28 lg:top-10 lg:right-10 lg:w-48"
			/>
			<h2 class="text-lg font-semibold text-base-content lg:text-xl">
				Proyecto<br /> a medida
			</h2>
			<p
				class="mt-12 font-display text-5xl leading-none font-semibold tracking-[-0.04em] text-base-content lg:mt-auto lg:pt-32 lg:text-6xl"
			>
				Se cotiza
			</p>

			<div class="mt-8 border-t border-base-300 pt-8 lg:mt-10">
				<h3 class="text-sm text-secondary">Depende de</h3>
				<ul class="mt-3 space-y-2.5 text-base font-medium text-base-content">
					{#each factors as factor (factor)}
						<li>{factor}</li>
					{/each}
				</ul>
			</div>

			<a
				href="#tu-caso"
				class="mt-10 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-base-400 px-7 text-sm font-medium whitespace-nowrap text-base-content transition-colors duration-200 hover:border-base-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content sm:self-start"
			>
				¿Cuál es el mío?
				<ArrowDown class="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
			</a>
		</article>
	</div>
</section>

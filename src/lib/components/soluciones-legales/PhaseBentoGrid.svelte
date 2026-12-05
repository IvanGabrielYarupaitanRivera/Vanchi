<script lang="ts">
	const phases = [
		{
			id: '1',
			title: 'Presencia que da confianza',
			desc: 'Tu estudio tiene una presencia en línea clara y profesional desde el primer vistazo.'
		},
		{
			id: '2',
			title: 'Citas sin ida y vuelta',
			desc: 'Los clientes agendan su reunión por su cuenta. Tú solo llegas a atenderlos.'
		},
		{
			id: '3',
			title: 'Todo en un solo lugar',
			desc: 'Expedientes, clientes y documentos ordenados y fáciles de encontrar.'
		},
		{
			id: '4',
			title: 'Escritos repetitivos, más rápidos',
			desc: 'Los documentos de siempre se preparan como borrador para que tu equipo los revise.'
		},
		{
			id: '5',
			title: 'Un asistente para el estudio',
			desc: 'Atiende consultas frecuentes y ayuda a buscar información. Tus abogados deciden.'
		}
	] as const;
</script>

<section class="w-full px-5 pb-20 lg:px-8 lg:pb-28">
	<div class="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16">
		<div class="lg:col-span-5">
			<p class="vanchi-eyebrow">El plan, por etapas</p>
			<h2
				class="mt-4 font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-balance lg:text-5xl"
			>
				Avanza a tu ritmo, <span class="text-accent">una etapa a la vez</span>
			</h2>
		</div>
		<ol class="border-t border-base-300 lg:col-span-7">
			{#each phases as phase (phase.id)}
				<li class="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-base-300 py-6">
					<span
						class="font-display text-2xl leading-none font-semibold text-base-content/30 tabular-nums"
						aria-hidden="true">{phase.id}</span
					>
					<div>
						<h3 class="text-lg font-semibold text-base-content lg:text-xl">{phase.title}</h3>
						<p class="mt-1.5 text-sm leading-relaxed text-base-content/70 lg:text-base">
							{phase.desc}
						</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

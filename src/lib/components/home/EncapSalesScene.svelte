<script lang="ts">
	/**
	 * @component EncapSalesScene.svelte
	 * @description Teléfono con WhatsApp: así ve un interesado la conversación con Sofía, la
	 * asesora de ventas de ENCAP. Precios y pasos salen del guion real (diploma digital S/ 120,
	 * digital + físico S/ 160, guía de pagos, voucher que valida el equipo). La clienta es
	 * ficticia: las capturas reales tienen datos personales y no se publican.
	 * Expone `phase` (bindable) para que la sección sincronice el tablero y los pasos.
	 *
	 * Excepción de paleta: los colores de WhatsApp son literales a propósito (pedido del
	 * usuario) para que se reconozca el canal; solo viven dentro de este teléfono.
	 */
	import {
		ArrowLeft,
		BadgeCheck,
		CheckCheck,
		FileImage,
		Mic,
		Phone,
		Plus,
		Video
	} from '@lucide/svelte';
	import { fly } from 'svelte/transition';
	import PhoneFrame from './PhoneFrame.svelte';

	interface Props {
		active?: boolean;
		phase?: number;
	}

	let { active = false, phase = $bindable(0) }: Props = $props();

	const TIMELINE = [300, 1000, 2000, 3300, 3900, 5000, 6700, 7300, 8400, 9900, 10900, 12300];
	const HOLD_MS = 3500;
	/** Fase con la que se ve el chat antes y al empezar: saludo y nombre ya enviados. */
	const START = 6;

	$effect(() => {
		const timers: ReturnType<typeof setTimeout>[] = [];
		if (!active) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			phase = TIMELINE.length;
			return;
		}
		// La primera vuelta arranca con la conversación ya empezada (START), para que de un
		// vistazo se vea el chat y no un teléfono vacío; las siguientes vuelven a cero.
		const run = (from: number) => {
			phase = from;
			const base = from ? TIMELINE[from - 1] : 0;
			TIMELINE.forEach((at, i) => {
				if (i >= from) timers.push(setTimeout(() => (phase = i + 1), at - base));
			});
			timers.push(setTimeout(() => run(0), TIMELINE[TIMELINE.length - 1] - base + HOLD_MS));
		};
		run(START);
		return () => timers.forEach(clearTimeout);
	});

	const typing = $derived(phase === 2 || phase === 5 || phase === 8);

	const enter = { y: 10, duration: 260 };
	// Burbujas: la clienta (salientes, verdes) y Sofía (entrantes, blancas).
	const out =
		'relative max-w-[82%] self-end rounded-lg rounded-tr-none bg-[#d9fdd3] px-2.5 pt-1.5 pb-4 text-[#111b21]';
	const inc =
		'relative max-w-[86%] self-start rounded-lg rounded-tl-none bg-white px-2.5 pt-1.5 pb-4 text-[#111b21]';
	const time = 'absolute right-2 bottom-1 flex items-center gap-0.5 text-[10px] text-[#667781]';
</script>

{#snippet meta(hour: string, read = false)}
	<span class={time}>
		{hour}
		{#if read}<CheckCheck class="h-3.5 w-3.5 text-[#53bdeb]" strokeWidth={2} />{/if}
	</span>
{/snippet}

<PhoneFrame statusClass="bg-[#008069] text-white" screenClass="bg-[#efeae2]">
	<!-- Cabecera de WhatsApp -->
	<div class="shrink-0 bg-[#008069] text-white">
		<div class="flex items-center gap-2 px-3 pt-1 pb-2.5">
			<ArrowLeft class="h-5 w-5" strokeWidth={2} />
			<span
				class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-display text-sm font-bold text-[#008069]"
				>E</span
			>
			<div class="min-w-0 flex-1 leading-tight">
				<p class="flex items-center gap-1 truncate text-[15px] font-medium">
					ENCAP
					<BadgeCheck class="h-4 w-4 shrink-0 text-[#25d366]" strokeWidth={2} />
				</p>
				<p class="truncate text-[11px] text-white/80">
					{typing ? 'escribiendo…' : 'Sofía · en línea'}
				</p>
			</div>
			<Video class="h-5 w-5" strokeWidth={1.75} />
			<Phone class="ml-3 h-4.5 w-4.5" strokeWidth={1.75} />
		</div>
	</div>

	<!-- Conversación: lo nuevo empuja lo viejo hacia arriba -->
	<div
		class="vanchi-wa-wallpaper flex min-h-0 flex-1 flex-col justify-end gap-1.5 overflow-hidden mask-t-from-85% px-3 py-3"
	>
		<span
			class="mb-1 self-center rounded-md bg-[#ffeecd] px-2.5 py-1 text-center text-[10.5px] text-[#54656f]"
		>
			Escribiste desde un anuncio de Facebook
		</span>

		{#if phase >= 1}
			<p class={out} in:fly={enter}>
				Hola, quiero información del curso de Inteligencia Artificial
				{@render meta('9:41', true)}
			</p>
		{/if}
		{#if phase >= 3}
			<p class={inc} in:fly={enter}>
				¡Hola! Soy Sofía, de ENCAP 😊 Te cuento todo. ¿Con quién tengo el gusto?
				{@render meta('9:41')}
			</p>
		{/if}
		{#if phase >= 4}
			<p class={out} in:fly={enter}>Soy Carla {@render meta('9:42', true)}</p>
		{/if}
		{#if phase >= 6}
			<div class="{inc} flex flex-col gap-1" in:fly={enter}>
				<p>Un gusto, Carla. El diploma tiene dos opciones:</p>
				<p>1️⃣ <b>Digital</b> · S/ 120</p>
				<p>2️⃣ <b>Digital + físico</b> · S/ 160, envío gratis</p>
				<p>✅ Con código QR y aula por 1 año.</p>
				<p>¿Cuál prefieres?</p>
				{@render meta('9:42')}
			</div>
		{/if}
		{#if phase >= 7}
			<p class={out} in:fly={enter}>
				La digital. ¿Puedo pagar con Yape? {@render meta('9:43', true)}
			</p>
		{/if}
		{#if phase >= 9}
			<div class="{inc} flex flex-col gap-1.5" in:fly={enter}>
				<span
					class="flex h-16 items-center justify-center gap-2 rounded-md bg-[#f0f2f5] text-[11px] text-[#54656f]"
				>
					<FileImage class="h-5 w-5" strokeWidth={1.75} />
					Guía de pagos ENCAP
				</span>
				<p>¡Claro! Aquí tienes la guía 👆 Cuando pagues, envíame la foto del voucher.</p>
				{@render meta('9:43')}
			</div>
		{/if}
		{#if phase >= 10}
			<div class="{out} flex flex-col gap-1.5" in:fly={enter}>
				<span
					class="flex h-16 w-40 items-center justify-center gap-2 rounded-md bg-[#c7f0c0] text-[11px] text-[#3b5a3a]"
				>
					<FileImage class="h-5 w-5" strokeWidth={1.75} />
					voucher.jpg
				</span>
				{@render meta('9:47', true)}
			</div>
		{/if}
		{#if phase >= 11}
			<p class={inc} in:fly={enter}>
				{#if phase >= 12}
					¡Listo, Carla! Tu pago fue validado ✅ Ya tienes acceso al aula.
				{:else}
					¡Recibido! El equipo está validando tu pago 🙌
				{/if}
				{@render meta(phase >= 12 ? '9:52' : '9:47')}
			</p>
		{/if}

		{#if typing}
			<p class="flex w-14 gap-1 self-start rounded-lg rounded-tl-none bg-white px-3 py-2.5">
				{#each [0, 1, 2] as d (d)}
					<span
						class="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8696a0]"
						style:animation-delay="{d * 120}ms"
					></span>
				{/each}
			</p>
		{/if}
	</div>

	<!-- Barra de escritura -->
	<div class="flex shrink-0 items-center gap-2 bg-[#f0f2f5] px-2.5 py-2">
		<Plus class="h-5 w-5 text-[#54656f]" strokeWidth={1.75} />
		<span class="flex-1 rounded-full bg-white px-3 py-1.5 text-[12px] text-[#8696a0]">Mensaje</span>
		<span class="flex h-8 w-8 items-center justify-center rounded-full bg-[#00a884] text-white">
			<Mic class="h-4 w-4" strokeWidth={2} />
		</span>
	</div>
</PhoneFrame>

<style>
	/* Papel tapiz de WhatsApp, insinuado con puntos. */
	.vanchi-wa-wallpaper {
		background-color: #efeae2;
		background-image: radial-gradient(circle, rgb(0 0 0 / 0.05) 1px, transparent 1.2px);
		background-size: 14px 14px;
	}
</style>

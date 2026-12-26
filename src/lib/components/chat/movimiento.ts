import { browser } from '$app/environment';

/** Movimiento del chat. Con «reducir movimiento» activado, todo aparece en su sitio. */
export const QUIETO = browser && matchMedia('(prefers-reduced-motion: reduce)').matches;

export const SALE = 'cubic-bezier(.2,.8,.2,1)';
export const VIAJE = 'cubic-bezier(.35,0,.1,1)';

export const espera = (ms: number) => new Promise<void>((ok) => setTimeout(ok, QUIETO ? 0 : ms));

export const anima = (
	el: Element,
	cuadros: Keyframe[],
	duration: number,
	{ delay = 0, ...opciones }: KeyframeAnimationOptions = {}
) =>
	el.animate(cuadros, {
		duration: QUIETO ? 1 : duration,
		easing: SALE,
		fill: 'backwards',
		...opciones,
		delay: QUIETO ? 0 : delay
	});

/** Entran desde abajo, uno tras otro. */
export function subir(els: Iterable<Element>, base = 0) {
	[...els].forEach((el, i) =>
		anima(
			el,
			[
				{ opacity: 0, transform: 'translateY(14px)' },
				{ opacity: 1, transform: 'none' }
			],
			520,
			{ delay: base + i * 70 }
		)
	);
}

/** Lleva algo desde donde estaba hasta donde quedó. */
export function desde(el: HTMLElement, antes: DOMRect, ms = 620) {
	const ahora = el.getBoundingClientRect();
	if (!ahora.width || !antes.width) return;
	el.style.transformOrigin = '0 0';
	anima(
		el,
		[
			{
				transform: `translate(${antes.left - ahora.left}px, ${antes.top - ahora.top}px) scale(${antes.width / ahora.width})`
			},
			{ transform: 'none' }
		],
		ms,
		{ easing: VIAJE }
	);
}

/** Desplaza en vertical lo que se movió, desde su posición anterior. */
export function acomodar(el: Element, antesTop: number, ms = 620) {
	const d = antesTop - el.getBoundingClientRect().top;
	if (d) {
		anima(el, [{ transform: `translateY(${d}px)` }, { transform: 'none' }], ms, { easing: VIAJE });
	}
}

/** Pone una copia justo encima del original. Va dentro del chat, para moverse con él si se cierra el teclado. */
export function encima(copia: HTMLElement, r: DOMRect) {
	const chat = document.querySelector('[data-chat]') ?? document.body;
	const marco = chat.getBoundingClientRect();
	Object.assign(copia.style, {
		position: 'absolute',
		left: `${r.left - marco.left}px`,
		top: `${r.top - marco.top}px`,
		width: `${r.width}px`,
		margin: '0',
		pointerEvents: 'none'
	});
	copia.setAttribute('aria-hidden', 'true');
	copia.inert = true;
	chat.append(copia);
}

/** Deja una copia que se desvanece mientras el original ya cambió. */
export function fantasma(el: Element | null | undefined) {
	if (!el || QUIETO) return;
	const r = el.getBoundingClientRect();
	const copia = el.cloneNode(true) as HTMLElement;
	copia.querySelectorAll('[data-nido]').forEach((n) => n.replaceChildren());
	copia.style.height = `${r.height}px`;
	encima(copia, r);
	anima(
		copia,
		[
			{ opacity: 1, transform: 'none' },
			{ opacity: 0, transform: 'translateY(-16px)' }
		],
		260,
		{ fill: 'forwards' }
	).finished.finally(() => copia.remove());
}

/** Envuelve cada palabra para animarla sin mover el resto. */
export function partir(caja: HTMLElement): HTMLSpanElement[] {
	const paseo = document.createTreeWalker(caja, NodeFilter.SHOW_TEXT);
	const nodos: Text[] = [];
	const palabras: HTMLSpanElement[] = [];
	while (paseo.nextNode()) nodos.push(paseo.currentNode as Text);
	for (const nodo of nodos) {
		const trozos = document.createDocumentFragment();
		nodo.data.split(/(\s+)/).forEach((trozo, i) => {
			if (!trozo.trim()) return trozos.append(trozo);
			// El punto que sigue a una negrita o a un enlace no se separa de su palabra.
			if (!i && palabras.length && /^[.,;:)?!]+$/.test(trozo)) {
				const signo = document.createElement('span');
				signo.className = 'signo inline-block';
				signo.textContent = trozo;
				palabras[palabras.length - 1].append(signo);
				return;
			}
			const palabra = document.createElement('span');
			palabra.className = 'inline-block whitespace-pre';
			palabra.textContent = trozo;
			trozos.append(palabra);
			palabras.push(palabra);
		});
		nodo.replaceWith(trozos);
	}
	return palabras;
}

/** Las ilustraciones se imprimen punto a punto (ver `chat.css`). */
export const imprime =
	(orden = 0) =>
	(img: HTMLElement) => {
		if (QUIETO) return;
		img.style.animationDelay = `${120 + orden * 160}ms`;
		img.classList.add('imprime');
		const listo = () => img.classList.remove('imprime');
		img.addEventListener('animationend', listo, { once: true });
		return () => img.removeEventListener('animationend', listo);
	};

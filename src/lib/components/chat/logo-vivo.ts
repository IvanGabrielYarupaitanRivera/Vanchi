/**
 * El logo Sol y luna, con peso: gira, frena en una punta y guiña.
 * Las diez puntas son iguales cada 36°, así que al frenar queda idéntico al logo.
 * Es una clase y no un componente porque el mismo dibujo viaja de una pregunta a la siguiente.
 */
const ABIERTO = 'M0 -16Q2.6 -2.6 16 0Q2.6 2.6 0 16Q-2.6 2.6 -16 0Q-2.6 -2.6 0 -16Z';
const MEDIO =
	'M-4.75 -7.05Q2.29 -11.8 13.82 -8.12Q11.52 1.88 4.47 6.63Q-2.57 11.39 -12.7 9.78Q-11.8 -2.29 -4.75 -7.05Z';
const CERRADO =
	'M-4.75 -7.05Q3.54 -12.64 15.65 -4.52Q5.03 -7.74 -2.01 -2.98Q-9.06 1.77 -10.05 12.81Q-13.04 -1.45 -4.75 -7.05Z';
const NUMERO = /-?[\d.]+/g;

const punto = (radio: number, grados: number) => {
	const a = ((grados - 90) * Math.PI) / 180;
	return `${(radio * Math.cos(a)).toFixed(2)} ${(radio * Math.sin(a)).toFixed(2)}`;
};
const espera = (ms: number) => new Promise<void>((ok) => setTimeout(ok, ms));

export class LogoVivo {
	readonly el = document.createElement('button');
	#sol: SVGPathElement;
	#ojos: SVGPathElement[];
	#angulo = 0;
	#velocidad = 0;
	#meta = 0;
	#dobla = 0;
	#vDobla = 0;
	#crucero: number | null = null;
	#activo = false;
	#guino = 0;

	constructor(
		private quieto: boolean,
		alTocar: () => void
	) {
		this.el.type = 'button';
		this.el.className =
			'block h-full w-full cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-base-content';
		this.el.setAttribute('aria-label', 'Cambiar entre día y noche');
		this.el.addEventListener('click', alTocar);
		this.el.innerHTML = `<svg viewBox="-100 -100 200 200" class="block h-full w-full overflow-visible" aria-hidden="true">
			<path data-sol class="fill-base-content stroke-base-content" stroke-width="1.5" stroke-linejoin="round"/>
			<g class="fill-base-100"><path transform="translate(-100 -100)" d="M53.72 118.92A50 50 0 1 0 134.88 64.17A54 54 0 0 1 53.72 118.92Z"/>
			<g transform="translate(-28 -4)"><path data-ojo/></g><g transform="translate(6.8 -27.5)"><path data-ojo/></g></g></svg>`;
		this.#sol = this.el.querySelector<SVGPathElement>('[data-sol]')!;
		this.#ojos = [...this.el.querySelectorAll<SVGPathElement>('[data-ojo]')];
		for (const ojo of this.#ojos) ojo.setAttribute('d', ABIERTO);
		this.#ocultarOjos();
		this.#dibujar();
	}

	get girando() {
		return this.#crucero !== null;
	}

	girar(velocidad: number) {
		this.#guino++;
		this.#ocultarOjos();
		this.#crucero = velocidad;
		this.#mover();
	}

	/** Cambia el ritmo sin volver a empezar. */
	ritmo(velocidad: number) {
		if (this.girando) this.#crucero = velocidad;
	}

	parar() {
		if (!this.girando) return;
		this.#crucero = null;
		this.#meta = Math.ceil((this.#angulo + this.#velocidad * 0.2) / 36) * 36;
		this.#mover();
	}

	/** Avanza una punta: una por cada letra escrita. */
	diente() {
		if (this.girando) return;
		this.#meta += 36;
		this.#mover();
	}

	/** Los ojos nacen abiertos, uno guiña, se cierran y se van. */
	async guinar() {
		if (this.quieto) return;
		const mio = ++this.#guino;
		const sigue = () => mio === this.#guino;
		const [izquierdo, derecho] = this.#ojos;
		for (const ojo of this.#ojos) ojo.setAttribute('d', ABIERTO);
		this.#escalarOjos(1, 'transform 380ms cubic-bezier(.34,1.5,.64,1)');
		await espera(720);
		if (!sigue()) return;
		await this.#morfo(derecho, ABIERTO, MEDIO, 100);
		await this.#morfo(derecho, MEDIO, CERRADO, 200);
		await espera(520);
		if (!sigue()) return;
		await this.#morfo(izquierdo, ABIERTO, MEDIO, 100);
		await this.#morfo(izquierdo, MEDIO, CERRADO, 160);
		if (sigue()) this.#escalarOjos(0, 'transform 220ms ease-in');
	}

	destruir() {
		this.#guino++;
		this.#activo = false;
		this.el.remove();
	}

	#escalarOjos(escala: number, transicion: string) {
		for (const ojo of this.#ojos) {
			ojo.style.transition = transicion;
			ojo.style.transform = `scale(${escala})`;
		}
	}

	#ocultarOjos() {
		this.#escalarOjos(0, 'none');
	}

	#dibujar() {
		let d = '';
		for (let i = 0; i < 10; i++) {
			const g = this.#angulo + i * 36;
			d += `${i ? 'L' : 'M'}${punto(98, g + this.#dobla)}L${punto(66, g + 6)}`;
		}
		this.#sol.setAttribute('d', `${d}Z`);
	}

	/** Un solo bucle de física, que se apaga cuando todo está quieto. */
	#mover() {
		if (this.#activo || this.quieto) return;
		this.#activo = true;
		let antes = performance.now();
		const cuadro = (ahora: number) => {
			if (!this.#activo) return;
			let falta = Math.min(0.05, (ahora - antes) / 1000);
			antes = ahora;
			for (; falta > 0; falta -= 0.004) {
				const h = Math.min(falta, 0.004);
				this.#velocidad +=
					this.#crucero !== null
						? (this.#crucero - this.#velocidad) * 3.2 * h
						: (90 * (this.#meta - this.#angulo) - 13 * this.#velocidad) * h;
				this.#angulo += this.#velocidad * h;
				// Las puntas se quedan atrás por la inercia y se acomodan al frenar.
				const quiere = Math.max(-22, Math.min(22, -this.#velocidad * 0.055));
				this.#vDobla += (500 * (quiere - this.#dobla) - 16 * this.#vDobla) * h;
				this.#dobla += this.#vDobla * h;
			}
			const detenido =
				!this.girando &&
				Math.abs(this.#velocidad) < 0.4 &&
				Math.abs(this.#meta - this.#angulo) < 0.05 &&
				Math.abs(this.#dobla) < 0.05 &&
				Math.abs(this.#vDobla) < 0.5;
			if (detenido) {
				this.#angulo = this.#meta = this.#velocidad = this.#dobla = this.#vDobla = 0;
				this.#activo = false;
			}
			this.#dibujar();
			if (!detenido) requestAnimationFrame(cuadro);
		};
		requestAnimationFrame(cuadro);
	}

	#morfo(ojo: SVGPathElement, desde: string, hasta: string, ms: number) {
		const mio = this.#guino;
		const a = desde.match(NUMERO)!.map(Number);
		const b = hasta.match(NUMERO)!.map(Number);
		return new Promise<void>((ok) => {
			const inicio = performance.now();
			const cuadro = (t: number) => {
				const p = Math.min(1, Math.max(0, (t - inicio) / ms));
				const e = 1 - (1 - p) ** 2;
				let i = 0;
				if (mio === this.#guino) {
					ojo.setAttribute(
						'd',
						desde.replace(NUMERO, () => {
							const n = a[i] + (b[i] - a[i]) * e;
							i++;
							return n.toFixed(2);
						})
					);
				}
				if (p < 1) requestAnimationFrame(cuadro);
				else ok();
			};
			requestAnimationFrame(cuadro);
		});
	}
}

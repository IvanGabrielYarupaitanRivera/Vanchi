/**
 * Vanchi no usa la raya larga (—) para unir ideas. El modelo la escribe por costumbre aunque se lo
 * pidamos, así que se cambia por una coma antes de mostrar el texto. Los rangos como 2–4 no cambian.
 */
export function sinRayas(texto: string): string {
	return (
		texto
			// Al inicio de una línea es una viñeta o un diálogo.
			.replace(/^([ \t]*)[—―][ \t]*/gm, '$1')
			.replace(/^([ \t]*)–[ \t]+/gm, '$1- ')
			// Junto a otro signo o al final de la línea, sobra.
			.replace(/([.,;:!?¡¿(])[ \t]*(?:[—―]|–(?=[ \t]))[ \t]*/g, (_, signo: string) =>
				'¡¿('.includes(signo) ? signo : `${signo} `
			)
			.replace(/[ \t]*(?:[—―]|[ \t]–)[ \t]*(?=[.,;:!?)]|$)/gm, '')
			.replace(/[ \t]*[—―][ \t]*|[ \t]+–[ \t]*|(?<=\p{L})–[ \t]+/gu, ', ')
	);
}

/** Igual, para todos los textos de un gráfico. */
export function sinRayasEn<T>(valor: T): T {
	if (typeof valor === 'string') return sinRayas(valor) as T;
	if (Array.isArray(valor)) return valor.map(sinRayasEn) as T;
	if (valor && typeof valor === 'object') {
		return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, sinRayasEn(v)])) as T;
	}
	return valor;
}

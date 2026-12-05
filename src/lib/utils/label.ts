/**
 * Convierte etiquetas heredadas en MAYÚSCULAS ("EMPLEADOS DIGITALES") a caja de
 * oración ("Empleados digitales"), respetando siglas y nombres propios conocidos.
 * DESIGN.md: sin etiquetas mecánicas, lenguaje humano.
 */
const KEEP: Record<string, string> = {
	IA: 'IA',
	FAQ: 'FAQ',
	GAAS: 'GaaS',
	ROI: 'ROI',
	ENCAP: 'ENCAP',
	SUNAT: 'SUNAT',
	RUC: 'RUC',
	WHATSAPP: 'WhatsApp',
	API: 'API',
	UI: 'UI',
	UX: 'UX',
	JUNÍN: 'Junín',
	JUNIN: 'Junín',
	PERÚ: 'Perú',
	VANCHI: 'Vanchi'
};

export function toSentenceCase(label: string): string {
	if (label !== label.toUpperCase()) return label;
	return label
		.split(/(\s+)/)
		.map((word, i) => {
			const clean = word.replace(/[^\p{L}]/gu, '');
			if (KEEP[clean]) return word.replace(clean, KEEP[clean]);
			const lower = word.toLocaleLowerCase('es');
			return i === 0 ? lower.charAt(0).toLocaleUpperCase('es') + lower.slice(1) : lower;
		})
		.join('');
}

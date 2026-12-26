import { z } from 'zod';

/**
 * Gráficos que el asistente puede mostrar dentro de la conversación.
 * El modelo solo elige cuál y escribe los textos propios del caso. Los precios, plazos e
 * imágenes los pone la web (src/lib/components/chat/graficos), así no se pueden inventar.
 */

/** Trabajos con cliente y capturas propias. Los prototipos no van aquí. */
export const CASOS = ['encap', 'junin360', 'colegio-educere', 'peralta-asociados'] as const;

export const esquemaGrafico = z.object({
	tipo: z.enum(['precio', 'tiempo', 'proyectos', 'horas']),
	casos: z
		.array(z.enum(CASOS))
		.optional()
		.describe('Solo para "proyectos": hasta tres, del más parecido al negocio de la persona'),
	consultasAlDia: z
		.number()
		.optional()
		.describe('Solo para "horas", si la persona dijo cuántas consultas recibe al día'),
	minutosPorConsulta: z
		.number()
		.optional()
		.describe('Solo para "horas", si la persona dijo cuánto tarda en cada una')
});

const paso = (ejemplo: string) =>
	z.object({
		titulo: z.string().describe(`Máximo 4 palabras. Ejemplo: "${ejemplo}"`),
		detalle: z.string().describe('Máximo 4 palabras')
	});

export const esquemaPlan = z.object({
	negocio: z.string().describe('El negocio, para leerse tras "mi". Ejemplo: "pollería"'),
	tarea: z.string().describe('La tarea, en infinitivo. Ejemplo: "tomar pedidos por WhatsApp"'),
	origen: z.enum(['mensaje', 'documento']).describe('Qué recibe el asistente'),
	llega: paso('Tu cliente escribe'),
	hace: paso('El asistente anota'),
	decide: paso('Tu equipo confirma').describe('Lo que revisa o decide una persona del equipo')
});

export const esquemaConversacion = z.object({
	mensajes: z
		.array(z.object({ de: z.enum(['cliente', 'asistente']), texto: z.string() }))
		.describe('De 4 a 6 mensajes cortos. Empieza el cliente y cierra el asistente')
});

/** Invitación a WhatsApp. Va aparte de los gráficos: puede acompañar a uno. */
export const esquemaContacto = z.object({
	mensaje: z
		.string()
		.describe(
			'El mensaje que la persona enviará, escrito como si fuera ella. Empieza con "Hola, Vanchi." y sigue con su negocio y lo que necesita, solo con lo que dijo. De 1 a 3 frases, máximo 45 palabras, sin emojis ni datos inventados'
		)
});

const MAX_MENSAJE = 400;

/** El mensaje listo para WhatsApp, o null si el modelo lo envió mal formado. */
export function leerContacto(entrada: unknown): string | null {
	const mensaje = esquemaContacto.safeParse(entrada).data?.mensaje.trim();
	return mensaje ? mensaje.slice(0, MAX_MENSAJE) : null;
}

/**
 * A veces el modelo propone hablar con Ivan y olvida pedir el botón. En ese caso lo ponemos igual,
 * salvo que el texto ya traiga el enlace.
 */
export function contactoDeRespaldo(texto: string, pregunta: string): string | null {
	const propone = /\bIv[aá]n\b/.test(texto) && /whatsapp|conversaci[oó]n gra/i.test(texto);
	if (!propone || texto.includes('wa.me/')) return null;
	return `Hola, Vanchi. Conversé con tu asistente y quiero hablar con Ivan sobre esto: "${pregunta}"`.slice(
		0,
		MAX_MENSAJE
	);
}

export type Caso = (typeof CASOS)[number];
export type Plan = z.infer<typeof esquemaPlan>;
export type Mensajes = z.infer<typeof esquemaConversacion>['mensajes'];
export type Grafico =
	| { tipo: 'precio' }
	| { tipo: 'tiempo' }
	| { tipo: 'proyectos'; casos: Caso[] }
	| { tipo: 'horas'; consultas?: number; minutos?: number }
	| { tipo: 'plan'; plan: Plan }
	| { tipo: 'conversacion'; mensajes: Mensajes };

/** Convierte la llamada del modelo en un gráfico. Si viene mal formada, no se muestra nada. */
export function leerGrafico(herramienta: string, entrada: unknown): Grafico | null {
	if (herramienta === 'mostrarGrafico') {
		const { data } = esquemaGrafico.safeParse(entrada);
		if (!data) return null;
		if (data.tipo === 'proyectos') {
			const casos = [...new Set([...(data.casos ?? []), ...CASOS])].slice(0, 3);
			return { tipo: 'proyectos', casos };
		}
		if (data.tipo === 'horas') {
			return { tipo: 'horas', consultas: data.consultasAlDia, minutos: data.minutosPorConsulta };
		}
		return { tipo: data.tipo };
	}
	if (herramienta === 'dibujarPlan') {
		const { data } = esquemaPlan.safeParse(entrada);
		return data ? { tipo: 'plan', plan: data } : null;
	}
	if (herramienta === 'mostrarConversacion') {
		const { data } = esquemaConversacion.safeParse(entrada);
		return data?.mensajes.length
			? { tipo: 'conversacion', mensajes: data.mensajes.slice(0, 8) }
			: null;
	}
	return null;
}

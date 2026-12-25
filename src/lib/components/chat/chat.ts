import { marked } from 'marked';
import DOMPurify from 'dompurify';
import type { FunctionReturnType } from 'convex/server';
import type { api } from '$convex/_generated/api';

export type Turno = NonNullable<FunctionReturnType<typeof api.agentV2.conversations.ver>>[number];
export type Grafico = NonNullable<Turno['grafico']>;

export function renderMd(texto: string): string {
	const limpio = DOMPurify.sanitize(marked.parse(texto, { async: false }), {
		FORBID_TAGS: ['img', 'style', 'form', 'input'],
		FORBID_ATTR: ['style']
	});
	return limpio.replace(/<a\s/g, '<a target="_blank" rel="noopener noreferrer" ');
}

// ─── Sugerencias ──────────────────────────────────────────

const PREGUNTAS = {
	precio: '¿Cuánto cuesta?',
	tiempo: '¿Cuánto tarda?',
	proyectos: '¿Qué proyectos han hecho?',
	horas: '¿Cuánto tiempo pierdo respondiendo?',
	plan: 'Quiero un asistente para mi pollería',
	conversacion: 'Muéstrame cómo conversaría'
} satisfies Record<Grafico['tipo'], string>;

type Tema = keyof typeof PREGUNTAS;

const SIGUE: Record<Tema, Tema[]> = {
	precio: ['tiempo', 'horas'],
	tiempo: ['plan', 'proyectos'],
	proyectos: ['precio', 'plan'],
	horas: ['plan', 'precio'],
	plan: ['conversacion', 'horas'],
	conversacion: ['precio', 'tiempo']
};

export const PARA_EMPEZAR = (['precio', 'proyectos', 'horas', 'plan'] as const).map(
	(t) => PREGUNTAS[t]
);

/** Dos preguntas para seguir, sin repetir temas que ya salieron. */
export function sugerir(turnos: Turno[]): string[] {
	const vistos = new Set(turnos.map((t) => t.grafico?.tipo));
	const ultimo = turnos.at(-1)?.grafico?.tipo;
	const orden: Tema[] = [
		...(ultimo ? SIGUE[ultimo] : []),
		'precio',
		'proyectos',
		'horas',
		'tiempo',
		'plan'
	];
	return [...new Set(orden)]
		.filter((t) => !vistos.has(t))
		.slice(0, 2)
		.map((t) => PREGUNTAS[t]);
}

// ─── Memoria de este navegador ────────────────────────────

const LLAVE = 'vanchi-chat';

export interface Sesion {
	threadId?: string;
	/** Secreto de esta conversación: sin él no se puede leer ni continuar. */
	clave: string;
}

export const nuevaSesion = (): Sesion => ({
	clave: Array.from(crypto.getRandomValues(new Uint8Array(24)), (b) =>
		b.toString(16).padStart(2, '0')
	).join('')
});

export function recordar(sesion: Sesion) {
	try {
		localStorage.setItem(LLAVE, JSON.stringify(sesion));
	} catch {
		/* sin almacenamiento: la conversación dura lo que dure la página */
	}
}

export function recuperar(): Sesion | null {
	try {
		const { threadId, clave } = JSON.parse(localStorage.getItem(LLAVE) ?? '{}');
		return typeof threadId === 'string' && typeof clave === 'string' ? { threadId, clave } : null;
	} catch {
		return null;
	}
}

export function olvidar() {
	try {
		localStorage.removeItem(LLAVE);
	} catch {
		/* nada que borrar */
	}
}

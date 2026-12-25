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

/** Para empezar, cuando todavía no hay conversación. Después, la sugerencia sale de ella y va en el cuadro. */
export const PARA_EMPEZAR = [
	'¿Cuánto cuesta?',
	'¿Qué proyectos han hecho?',
	'¿Cuánto tiempo pierdo respondiendo?',
	'Quiero un asistente para mi pollería'
];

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

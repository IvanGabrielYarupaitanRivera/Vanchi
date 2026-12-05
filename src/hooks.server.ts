import type { Handle } from '@sveltejs/kit';
import {
	homeMarkdown,
	markdownResponse,
	notFoundMarkdown,
	prefersMarkdown
} from '$lib/server/agents/markdown';

/** Rutas en inglés que los agentes suelen probar, apuntadas a la página real. */
const ALIASES: Record<string, string> = {
	'/about': '/ivan-yarupaitan-rivera',
	'/contact': '/contacto',
	'/pricing': '/precios',
	'/privacy': '/politica-de-privacidad',
	'/projects': '/proyectos',
	'/services': '/servicios'
};

export const handle: Handle = async ({ event, resolve }) => {
	const { method } = event.request;
	if (method !== 'GET' && method !== 'HEAD') return resolve(event);

	const { pathname } = event.url;

	if (Object.hasOwn(ALIASES, pathname)) {
		// `url.search` solo se lee aquí: SvelteKit lo prohíbe al prerenderizar.
		const location = ALIASES[pathname] + event.url.search;
		return new Response(null, { status: 308, headers: { Location: location } });
	}

	const wantsMarkdown = prefersMarkdown(event.request.headers.get('accept'));
	if (wantsMarkdown && pathname === '/') return markdownResponse(homeMarkdown);

	const response = await resolve(event);
	if (wantsMarkdown && response.status === 404) return markdownResponse(notFoundMarkdown, 404);

	if (response.headers.get('content-type')?.includes('text/html')) {
		response.headers.append('Vary', 'Accept');
	}

	return response;
};

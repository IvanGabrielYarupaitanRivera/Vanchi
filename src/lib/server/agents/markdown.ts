/**
 * Respuestas en Markdown para agentes de IA (negociación por `Accept: text/markdown`).
 * El contenido debe coincidir con lo que publica la web; si cambian precios o servicios,
 * actualizar también `static/llms.txt`.
 */
import { CONTACT_EMAIL, WHATSAPP_PHONE, WHATSAPP_URL } from '$lib/constants/contact';

const SITE_URL = 'https://www.vanchi.pro';

export const homeMarkdown = `# Vanchi: empleados digitales con IA para tu empresa

> Vanchi es una agencia de Huancayo, Junín (Perú) que implementa asistentes de IA (empleados digitales). Cada asistente conoce los documentos de la empresa y hace tareas concretas, mientras el equipo supervisa y decide.

## Servicios

- [Empleados digitales](${SITE_URL}/servicios/agentes-ia): asistentes que atienden consultas, agendan citas, ordenan información y siguen pendientes.
- [Automatización](${SITE_URL}/servicios/automatizacion): conexión entre WhatsApp, Google Calendar, hojas de cálculo y bases de datos.
- [Consultoría](${SITE_URL}/servicios/consultoria): revisión de la operación y hoja de ruta. La primera conversación no tiene costo.

## Precios

- Esencial: S/ 2,000 a 4,000.
- Profesional: S/ 4,000 a 8,000.
- Enterprise: S/ 8,000 a 15,000 o más.

Se paga por hitos de resultado. Detalle en [Precios](${SITE_URL}/precios).

## Contacto

- WhatsApp: [${WHATSAPP_PHONE}](${WHATSAPP_URL})
- Correo: ${CONTACT_EMAIL}
- [Página de contacto](${SITE_URL}/contacto)

## Más información

- [Guía para agentes (llms.txt)](${SITE_URL}/llms.txt)
- [Método de trabajo](${SITE_URL}/metodologia)
- [Proyectos](${SITE_URL}/proyectos)
- [Sectores](${SITE_URL}/sectores)
- [Quién está detrás](${SITE_URL}/ivan-yarupaitan-rivera)
- [Política de privacidad](${SITE_URL}/politica-de-privacidad)
`;

export const notFoundMarkdown = `# 404: página no encontrada

La dirección que pediste no existe en Vanchi. Para continuar:

- [Inicio](${SITE_URL}/)
- [Guía para agentes (llms.txt)](${SITE_URL}/llms.txt)
- [Mapa del sitio](${SITE_URL}/sitemap.xml)
- [Contacto](${SITE_URL}/contacto)
`;

/** Verdadero solo si el cliente pide Markdown con igual o mayor preferencia que HTML. */
export function prefersMarkdown(accept: string | null): boolean {
	const quality = new Map<string, number>();

	for (const entry of (accept ?? '').toLowerCase().split(',')) {
		const [type, ...params] = entry.split(';').map((part) => part.trim());
		const q = params.find((param) => param.startsWith('q='));
		quality.set(type, q ? Number(q.slice(2)) || 0 : 1);
	}

	const markdown = quality.get('text/markdown') ?? 0;
	return markdown > 0 && markdown >= (quality.get('text/html') ?? 0);
}

export function markdownResponse(body: string, status = 200): Response {
	return new Response(body, {
		status,
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
			'Cache-Control': 'public, max-age=0, must-revalidate',
			Vary: 'Accept'
		}
	});
}

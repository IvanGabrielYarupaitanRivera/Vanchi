import encap1 from '$lib/assets/images/projects/encap/pantalla-principal-chat-encap.webp?w=480;1100&format=avif&quality=55&as=srcset&imagetools';
import encap2 from '$lib/assets/images/projects/encap/integracion-plataforma-encap.webp?w=480;1100&format=avif&quality=55&as=srcset&imagetools';
import encap3 from '$lib/assets/images/projects/encap/panel-administracion-encap.webp?w=480;1100&format=avif&quality=55&as=srcset&imagetools';
import junin1 from '$lib/assets/images/projects/junin360/junin360-dashboard-principal.webp?w=480;1100&format=avif&quality=55&as=srcset&imagetools';
import junin2 from '$lib/assets/images/projects/junin360/junin360-tabla-informes-control.webp?w=480;1100&format=avif&quality=55&as=srcset&imagetools';
import junin3 from '$lib/assets/images/projects/junin360/junin360-modal-notificaciones.webp?w=480;1100&format=avif&quality=55&as=srcset&imagetools';
import educere1 from '$lib/assets/images/projects/colegioEducere/pagina-principal-colegio-educere.webp?w=480;1100&format=avif&quality=55&as=srcset&imagetools';
import educere2 from '$lib/assets/images/projects/colegioEducere/admision-2026-colegio-educere.webp?w=480;1100&format=avif&quality=55&as=srcset&imagetools';
import educere3 from '$lib/assets/images/projects/colegioEducere/niveles-educativos-colegio-educere.webp?w=480;1100&format=avif&quality=55&as=srcset&imagetools';
import peralta1 from '$lib/assets/images/projects/peraltaAsociados/pagina-principal-peralta-asociados.webp?w=480;1100&format=avif&quality=55&as=srcset&imagetools';
import peralta2 from '$lib/assets/images/projects/peraltaAsociados/servicios-peralta-asociados.webp?w=480;1100&format=avif&quality=55&as=srcset&imagetools';
import peralta3 from '$lib/assets/images/projects/peraltaAsociados/formulario-contacto-peralta-asociados.webp?w=480;1100&format=avif&quality=55&as=srcset&imagetools';
import type { Caso } from '$convex/agentV2/graficos';

/** Capturas reales de cada trabajo, para verlas dentro del chat. */
export const FICHAS: Record<
	Caso,
	{ nombre: string; tipo: string; frase: string; capturas: string[] }
> = {
	encap: {
		nombre: 'ENCAP',
		tipo: 'Tutor de IA',
		frase: 'Conoce cada curso y responde a los estudiantes a cualquier hora.',
		capturas: [encap1, encap2, encap3]
	},
	junin360: {
		nombre: 'Junin360',
		tipo: 'Informes de control',
		frase: 'Asigna responsables, les avisa por WhatsApp y da seguimiento.',
		capturas: [junin1, junin2, junin3]
	},
	'colegio-educere': {
		nombre: 'Educere',
		tipo: 'Sitio web',
		frase: 'Un colegio de Huancayo, con su admisión siempre a la vista.',
		capturas: [educere1, educere2, educere3]
	},
	'peralta-asociados': {
		nombre: 'Peralta Asociados',
		tipo: 'Sitio web',
		frase: 'Un estudio jurídico que recibe consultas desde su web.',
		capturas: [peralta1, peralta2, peralta3]
	}
};

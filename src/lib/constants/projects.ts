import encap from '$lib/assets/images/projects/encap.webp?w=480;720;1013&format=avif&quality=55&as=srcset&imagetools';
import junin360 from '$lib/assets/images/projects/junin360.webp?w=480;720;1013&format=avif&quality=55&as=srcset&imagetools';
import mediroosevelt from '$lib/assets/images/projects/mediroosevelt.webp?w=480;720;1013&format=avif&quality=55&as=srcset&imagetools';
import molaric from '$lib/assets/images/projects/molaric.webp?w=480;720;1013&format=avif&quality=55&as=srcset&imagetools';
import farmape from '$lib/assets/images/projects/farmape.webp?w=480;720;1013&format=avif&quality=55&as=srcset&imagetools';
import obstetraconecta from '$lib/assets/images/projects/obstetraconecta.webp?w=480;720;1013&format=avif&quality=55&as=srcset&imagetools';
import diapis from '$lib/assets/images/projects/diapis.webp?w=480;720;1013&format=avif&quality=55&as=srcset&imagetools';
import peraltaasociados from '$lib/assets/images/projects/peraltaasociados.webp?w=480;720;1013&format=avif&quality=55&as=srcset&imagetools';
import colegioeducere from '$lib/assets/images/projects/colegioeducere.webp?w=480;720;1013&format=avif&quality=55&as=srcset&imagetools';
import type { ExternalUrl } from '$lib/types/project';

type ProjectLinkUrl =
	| 'https://www.encap.edu.pe/'
	| 'https://diapis.vercel.app/'
	| 'https://peraltaasociados.com/'
	| 'https://colegioeducere.edu.pe/';

type ProjectVideoUrl =
	| 'https://www.youtube.com/watch?v=2RlIn3JFajc'
	| 'https://www.youtube.com/watch?v=6-3bhIxR4-k'
	| 'https://www.youtube.com/watch?v=tVvpd5Wp98k'
	| 'https://www.youtube.com/watch?v=nHPqMsQJLFw';

export interface Project {
	id: number;
	title: string;
	category: string;
	description: string;
	/** Versiones de la imagen por ancho, para `srcset`. */
	image: string;
	tags: string[];
	href: `/proyectos/${string}`;
	/** Sin enlace cuando el sitio ya no está publicado. */
	link?: ProjectLinkUrl | ExternalUrl;
	video?: ProjectVideoUrl | ExternalUrl;
	date: string;
}

export const PROJECTS: Project[] = [
	{
		id: 1,
		title: 'Molaric',
		category: 'HealthTech',
		description:
			'Agente de IA para clínicas dentales que atiende pacientes 24/7 vía WhatsApp. Gestiona citas, sincroniza con Google Calendar, envía recordatorios automáticos y proporciona un dashboard web para el doctor.',
		image: molaric,
		tags: ['SvelteKit', 'Convex', 'Google Calendar', 'TailwindCSS'],
		href: '/proyectos/molaric',
		link: 'https://molaric.com/' as ExternalUrl,
		video: 'https://www.youtube.com/watch?v=6OByh4IlgTU' as ExternalUrl,
		date: 'Abril 2026'
	},
	{
		id: 2,
		title: 'ENCAP',
		category: 'Tutor AI',
		description:
			'Integración del tutor ENCAP con inteligencia artificial para mejorar la experiencia de aprendizaje de los estudiantes, el tutor tiene conocimiento general y específico de cada curso, brindando apoyo personalizado y eficiente.',
		image: encap,
		tags: ['SvelteKit', 'Lit', 'OpenRouter', 'Convex'],
		href: '/proyectos/encap',
		link: 'https://www.encap.edu.pe/',
		date: 'Enero 2026'
	},
	{
		id: 3,
		title: 'MediRoosevelt',
		category: 'HealthTech',
		description:
			'Proyecto para los alumnos de la escuela profesional de Medicina Humana de la Universidad Roosevelt, ganó el primer puesto en la Expociencia 2025 - II.',
		image: mediroosevelt,
		tags: ['Svelte', 'Convex', 'TypeScript', 'Gemini API'],
		href: '/proyectos/mediroosevelt',
		video: 'https://www.youtube.com/watch?v=2RlIn3JFajc',
		date: 'Noviembre 2025'
	},
	{
		id: 4,
		title: 'Farmape',
		category: 'HealthTech',
		description:
			'Proyecto para los alumnos de la escuela profesional de Farmacia de la Universidad Roosevelt, ganó el primer puesto en la Expociencia 2025 - II.',
		image: farmape,
		tags: ['Svelte', 'Convex', 'TypeScript', 'Gemini API'],
		href: '/proyectos/farmape',
		video: 'https://www.youtube.com/watch?v=6-3bhIxR4-k',
		date: 'Noviembre 2025'
	},
	{
		id: 5,
		title: 'Obstetra Conecta',
		category: 'HealthTech',
		description:
			'Proyecto para las alumnas de la escuela profesional de Obstetricia de la Universidad Roosevelt, ganó el segundo puesto en la Expociencia 2025 - II.',
		image: obstetraconecta,
		tags: ['Svelte', 'Convex', 'TypeScript', 'Gemini API'],
		href: '/proyectos/obstetraconecta',
		video: 'https://www.youtube.com/watch?v=tVvpd5Wp98k',
		date: 'Noviembre 2025'
	},
	{
		id: 6,
		title: 'Diapis',
		category: 'EduTech',
		description:
			'Sistema de IA que revoluciona el aprendizaje en el aula. Genera rondas de preguntas y respuestas personalizadas a partir del material de clase para impulsar la atención y la participación estudiantil.',
		image: diapis,
		tags: ['SvelteKit', 'Convex', 'Livekit', 'Gemini API'],
		href: '/proyectos/diapis',
		link: 'https://diapis.vercel.app/',
		video: 'https://www.youtube.com/watch?v=nHPqMsQJLFw',
		date: 'Octubre 2025'
	},
	{
		id: 7,
		title: 'Colegio Educere',
		category: 'EduTech',
		description:
			'Desarrollo del Sitio Web del Colegio Educere, una institución educativa en Huancayo. El sitio web está diseñado para proporcionar información clara y accesible sobre los programas académicos, actividades extracurriculares, facilitando la comunicación entre padres, estudiantes y el personal educativo.',
		image: colegioeducere,
		tags: ['Astro', 'Tailwind'],
		href: '/proyectos/colegio-educere',
		link: 'https://colegioeducere.edu.pe/',
		date: 'Diciembre 2025'
	},
	{
		id: 8,
		title: 'Junin360',
		category: 'Optimización de Procesos',
		description:
			'Plataforma de control de informes de control para el GORE Junín utilizando tecnologías modernas e IA para alertar a los responsables y eliminar el riesgo de responsabilidades legales.',
		image: junin360,
		tags: ['SvelteKit', 'Supabase', 'OpenRouter', 'n8n'],
		href: '/proyectos/junin360',
		date: 'Setiembre 2025'
	},
	{
		id: 9,
		title: 'Peralta Asociados',
		category: 'LegalTech',
		description:
			'Construcción de identidad digital de alto impacto para el estudio jurídico. Sitio web diseñado con la arquitectura más moderna (Astro/Tailwind) para garantizar la máxima velocidad, posicionamiento SEO y la atracción de nuevos clientes.',
		image: peraltaasociados,
		tags: ['Astro', 'Tailwind', 'Netlify Forms'],
		href: '/proyectos/peralta-asociados',
		link: 'https://peraltaasociados.com/',
		date: 'Enero 2025'
	}
];

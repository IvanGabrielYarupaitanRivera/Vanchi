import { projectsData } from '$lib/data/projects';

export const prerender = true;

export async function GET() {
	const website = 'https://www.vanchi.pro';

	// Todas las rutas estaticas
	const staticEntries: { path: string; priority: string; changefreq: string }[] = [
		{ path: '', priority: '1.0', changefreq: 'weekly' },
		{ path: 'proyectos', priority: '0.9', changefreq: 'weekly' },
		{ path: 'precios', priority: '0.9', changefreq: 'weekly' },
		{ path: 'contacto', priority: '0.9', changefreq: 'weekly' },
		{ path: 'metodologia', priority: '0.8', changefreq: 'weekly' },
		{ path: 'servicios', priority: '0.9', changefreq: 'weekly' },
		{ path: 'servicios/agentes-ia', priority: '0.8', changefreq: 'weekly' },
		{ path: 'servicios/automatizacion', priority: '0.8', changefreq: 'weekly' },
		{ path: 'servicios/consultoria', priority: '0.8', changefreq: 'weekly' },
		{ path: 'sectores', priority: '0.9', changefreq: 'weekly' },
		{ path: 'sectores/salud', priority: '0.8', changefreq: 'weekly' },
		{ path: 'sectores/legal', priority: '0.8', changefreq: 'weekly' },
		{ path: 'sectores/educacion', priority: '0.8', changefreq: 'weekly' },
		{ path: 'soluciones-legales', priority: '0.7', changefreq: 'monthly' },
		{ path: 'chat', priority: '0.7', changefreq: 'monthly' },
		{ path: 'ivan-yarupaitan-rivera', priority: '0.6', changefreq: 'monthly' },
		{ path: 'politica-de-privacidad', priority: '0.4', changefreq: 'yearly' },
		{ path: 'condiciones-del-servicio', priority: '0.4', changefreq: 'yearly' },
		{ path: 'eliminacion-de-datos-de-usuario', priority: '0.4', changefreq: 'yearly' },
		{ path: 'transparencia', priority: '0.5', changefreq: 'monthly' }
	];

	// Proyectos individuales
	const projectPages = Object.keys(projectsData).map((slug) => ({
		path: `proyectos/${slug}`,
		priority: '0.7',
		changefreq: 'monthly'
	}));

	const pages = [...staticEntries, ...projectPages];

	const sitemap = `<?xml version="1.0" encoding="UTF-8" ?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${pages
		.map((page) => {
			const location = page.path ? `${website}/${page.path}` : `${website}/`;
			return `
  <url>
		<loc>${location}</loc>
		<changefreq>${page.changefreq}</changefreq>
		<priority>${page.priority}</priority>
  </url>
  `;
		})
		.join('')}
</urlset>`;

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'max-age=0, s-maxage=3600'
		}
	});
}

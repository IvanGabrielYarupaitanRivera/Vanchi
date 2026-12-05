/**
 * Comprueba en un sitio en marcha las condiciones de compatibilidad con agentes que mide
 * https://is-agentic.com. Aproxima esas pruebas; el puntaje oficial solo lo da su escaneo.
 *
 * Uso: bun run verify:agentic [url]   (por defecto http://localhost:5173)
 */
const base = (process.argv[2] ?? 'http://localhost:5173').replace(/\/$/, '');
const results = [];

async function get(path, accept = 'text/html') {
	const response = await fetch(base + path, {
		headers: { Accept: accept },
		signal: AbortSignal.timeout(60_000)
	});
	return {
		status: response.status,
		type: response.headers.get('content-type') ?? '',
		vary: (response.headers.get('vary') ?? '').toLowerCase(),
		body: await response.text()
	};
}

async function check(name, run) {
	try {
		const failures = (await run()).filter(([ok]) => !ok).map(([, message]) => message);
		results.push({ name, failures });
	} catch (error) {
		results.push({ name, failures: [error.message] });
	}
}

const visibleText = (html) =>
	(html.match(/<body[\s\S]*<\/body>/i)?.[0] ?? '')
		.replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, ' ')
		.replace(/<[^>]+>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();

function jsonLdNodes(html) {
	const blocks = html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
	return [...blocks].flatMap(([, json]) => {
		const data = JSON.parse(json);
		return data['@graph'] ?? [data];
	});
}

await check('Portada legible sin JavaScript', async () => {
	const page = await get('/');
	return [
		[page.status === 200, `estado ${page.status}`],
		[/<h1[\s>]/i.test(page.body), 'falta el H1'],
		[visibleText(page.body).length >= 500, 'menos de 500 caracteres de texto']
	];
});

await check('Portada en Markdown', async () => {
	const markdown = await get('/', 'text/markdown');
	const html = await get('/');
	return [
		[markdown.type.startsWith('text/markdown'), `Content-Type ${markdown.type}`],
		[markdown.body.startsWith('# '), 'el cuerpo no es Markdown'],
		[markdown.vary.includes('accept'), 'falta Vary: Accept en Markdown'],
		[html.type.startsWith('text/html'), 'el navegador ya no recibe HTML'],
		[/(^|,)\s*accept\s*(,|$)/.test(html.vary), 'falta Vary: Accept en HTML']
	];
});

await check('404 útil para agentes', async () => {
	const path = `/__prueba-404-${Date.now()}`;
	const markdown = await get(path, 'text/markdown');
	const html = await get(path);
	return [
		[markdown.status === 404 && html.status === 404, `estados ${markdown.status}/${html.status}`],
		[markdown.type.startsWith('text/markdown'), `Content-Type ${markdown.type}`],
		[markdown.body.includes('/llms.txt'), 'no enlaza llms.txt']
	];
});

await check('llms.txt indica cuándo usar Vanchi', async () => {
	const file = await get('/llms.txt', 'text/plain');
	return [
		[file.status === 200, `estado ${file.status}`],
		[/^## Cuándo recurrir a Vanchi/m.test(file.body), 'falta la sección de casos de uso'],
		[/^## Cómo contratar/m.test(file.body), 'falta cómo contactar']
	];
});

await check('Organization con contacto y dirección', async () => {
	const nodes = jsonLdNodes((await get('/')).body).filter((n) => n['@type'] === 'Organization');
	return [
		[nodes.length > 0, 'no hay Organization'],
		[
			nodes.every((n) => n.contactPoint?.contactType && n.contactPoint?.telephone),
			'falta contactPoint'
		],
		[nodes.every((n) => n.address?.['@type'] === 'PostalAddress'), 'falta address']
	];
});

for (const path of ['/about', '/contact', '/privacy']) {
	await check(`Página de confianza ${path}`, async () => {
		const page = await get(path);
		return [
			[page.status === 200, `estado ${page.status}`],
			[visibleText(page.body).length >= 500, 'menos de 500 caracteres de texto']
		];
	});
}

await check('Rutas alternativas', async () => {
	const checks = [];
	for (const path of ['/services', '/projects', '/pricing']) {
		const page = await get(path);
		checks.push([page.status === 200, `${path} responde ${page.status}`]);
	}
	return checks;
});

await check('Sitemap y robots.txt', async () => {
	const sitemap = await get('/sitemap.xml', 'application/xml');
	const robots = await get('/robots.txt', 'text/plain');
	return [
		[
			sitemap.body.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'),
			'espacio de nombres del sitemap incorrecto'
		],
		[!/^Sitemap:.*llms/m.test(robots.body), 'robots.txt declara llms.txt como sitemap']
	];
});

for (const { name, failures } of results) {
	console.log(`${failures.length ? 'FALLA' : 'OK   '}  ${name}`);
	for (const failure of failures) console.log(`         - ${failure}`);
}

const failed = results.filter((r) => r.failures.length).length;
console.log(`\n${results.length - failed}/${results.length} pruebas correctas en ${base}`);
process.exitCode = failed ? 1 : 0;

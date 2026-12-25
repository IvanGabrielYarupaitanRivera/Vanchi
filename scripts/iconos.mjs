// Genera el logo Sol y luna y todos los iconos de la web. Uso, desde la raíz: node scripts/iconos.mjs
import fs from 'node:fs';
import sharp from 'sharp';
const INK = '#17130F',
	PAPER = '#F7F3EA';
const n2 = (n) => +n.toFixed(2);
const polar = (r, a) =>
	`${n2(100 + r * Math.cos((a * Math.PI) / 180))} ${n2(100 + r * Math.sin((a * Math.PI) / 180))}`;
/** Sol: puntas inclinadas, como si girara. */
const sun = (n, R, tip, lean) =>
	Array.from({ length: n }, (_, i) => {
		const a = (i * 360) / n - 90;
		return `${i ? 'L' : 'M'}${polar(tip, a)}L${polar(R, a + 180 / n - lean)}`;
	}).join('') + 'Z';
/** Luna: hueco transparente, inclinado -34°. */
const moon = (R, off, r) => {
	const y = (r * r - R * R - off * off) / (2 * off),
		x = Math.sqrt(R * R - y * y),
		t = (-34 * Math.PI) / 180;
	const rot = (px, py) =>
		`${n2(100 + px * Math.cos(t) - py * Math.sin(t))} ${n2(100 + px * Math.sin(t) + py * Math.cos(t))}`;
	return `M${rot(-x, y)}A${R} ${R} 0 ${y < 0 ? 1 : 0} 0 ${rot(x, y)}A${r} ${r} 0 ${y + off < 0 ? 1 : 0} 1 ${rot(-x, y)}Z`;
};
const SHAPES = {
	normal: [sun(10, 66, 98, 12), moon(50, 33, 54)],
	mini: [sun(8, 66, 98, 14), moon(50, 30, 47)]
};
const mark = (k, c) =>
	`<path fill="${c}" fill-rule="evenodd" d="${SHAPES[k][0]}${SHAPES[k][1]}"/><path fill="none" stroke="${c}" stroke-width="1.5" stroke-linejoin="round" d="${SHAPES[k][0]}"/>`;
const svg = (body) =>
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${body}</svg>\n`;
/** Sol centrado sobre un fondo; `k` es cuánto ocupa. */
const tile = (shape, fg, bg, k, rx = 0) =>
	svg(
		`<rect width="200" height="200" rx="${rx}" fill="${bg}"/><g transform="translate(${n2(100 - 100 * k)} ${n2(100 - 100 * k)}) scale(${k})">${mark(shape, fg)}</g>`
	);
const png = (s, size) =>
	sharp(Buffer.from(s), { density: 400 }).resize(size, size).png({ palette: true });

const final = 'docs/07-DESIGN/maquetas/marca/final/';
fs.mkdirSync(final, { recursive: true });
for (const [name, k] of [
	['sol-y-luna', 'normal'],
	['sol-y-luna-mini', 'mini']
]) {
	fs.writeFileSync(`${final}${name}.svg`, svg(mark(k, INK)));
	fs.writeFileSync(`${final}${name}-claro.svg`, svg(mark(k, PAPER)));
}
for (const f of ['icons/icon.svg', 'icons/logos/vanchi.svg', 'favicon.svg'])
	fs.writeFileSync(`src/lib/assets/${f}`, svg(mark('normal', INK)));

const tab = tile('mini', PAPER, INK, 0.86, 44);
fs.writeFileSync('static/favicon.svg', tab);
await png(tab, 96).toFile('static/favicon.png');
const sizes = [16, 32, 48],
	imgs = await Promise.all(sizes.map((s) => png(tab, s).toBuffer()));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let at = head.length;
sizes.forEach((s, i) => {
	const o = 6 + 16 * i;
	head[o] = s;
	head[o + 1] = s;
	head.writeUInt16LE(1, o + 4);
	head.writeUInt16LE(32, o + 6);
	head.writeUInt32LE(imgs[i].length, o + 8);
	head.writeUInt32LE(at, o + 12);
	at += imgs[i].length;
});
fs.writeFileSync('static/favicon.ico', Buffer.concat([head, ...imgs]));

const app = tile('normal', INK, PAPER, 0.72);
for (const [f, s] of [
	['icons/icon-512', 512],
	['icons/icon-192', 192],
	['icons/apple-touch-icon', 180],
	['pwa-512x512', 512],
	['pwa-192x192', 192]
])
	await png(app, s).toFile(`static/${f}.png`);

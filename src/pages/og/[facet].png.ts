// Image d'aperçu (1200×630) affichée quand on partage le lien sur LinkedIn, Slack, etc.
// Générée au build, une par face : /og/dev.png et /og/data.png. Elle se met à jour toute seule depuis cv.ts.
import type { APIRoute, GetStaticPaths } from 'astro';
import fs from 'node:fs/promises';
import path from 'node:path';
// satori, resvg, sharp et wawoff2 sont chargés seulement au build (dans GET) :
// en mode dev, le site tourne dans un environnement Cloudflare qui ne sait pas charger ces modules natifs.
import { profile, facets, type Facet } from '../../data/cv';

export const prerender = true;

export const getStaticPaths = (() => [{ params: { facet: 'dev' } }, { params: { facet: 'data' } }]) satisfies GetStaticPaths;

// Mêmes couleurs que le site (mode clair), voir Layout.astro
const palette: Record<Facet, { accent: string; strong: string; soft: string }> = {
	dev: { accent: '#6e4a7e', strong: '#4b275f', soft: '#f1eaf5' },
	data: { accent: '#b45309', strong: '#8a3c04', soft: '#fef5ea' },
};
const ink = '#1f1a24';
const muted = '#6b6374';
const border = '#e7e1ee';

// Satori ne lit pas le woff2 : on convertit les polices installées en TTF (une seule fois par build)
const fontFile = (pkg: string, file: string) => path.join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files', file);
const loadFont = async (pkg: string, file: string) => {
	const { decompress } = await import('wawoff2');
	return Buffer.from(await decompress(await fs.readFile(fontFile(pkg, file))));
};
let fontsPromise: ReturnType<typeof loadFonts> | undefined;
const loadFonts = async () => [
	{ name: 'Inter', weight: 400 as const, style: 'normal' as const, data: await loadFont('inter', 'inter-latin-400-normal.woff2') },
	{ name: 'Inter', weight: 600 as const, style: 'normal' as const, data: await loadFont('inter', 'inter-latin-600-normal.woff2') },
	{ name: 'Inter', weight: 800 as const, style: 'normal' as const, data: await loadFont('inter', 'inter-latin-800-normal.woff2') },
	{ name: 'Mono', weight: 400 as const, style: 'normal' as const, data: await loadFont('jetbrains-mono', 'jetbrains-mono-latin-400-normal.woff2') },
];

// Photo recadrée en carré, au format PNG (Satori ne lit pas le webp)
const avatarDataUri = async () => {
	const meta = profile.avatar as { fsPath?: string };
	const file = meta.fsPath ?? path.join(process.cwd(), 'src', 'assets', 'avatar.webp');
	const { default: sharp } = await import('sharp');
	const png = await sharp(file).resize(560, 560, { fit: 'cover' }).png().toBuffer();
	return `data:image/png;base64,${png.toString('base64')}`;
};

// Coupe le texte au dernier mot entier avant `max` caractères
const truncate = (text: string, max: number) => {
	if (text.length <= max) return text;
	return `${text.slice(0, max).replace(/\s+\S*$/, '').replace(/[\s.,;:!?]+$/, '')}…`;
};

// Petit assistant pour écrire l'arbre d'éléments sans JSX
type Node = { type: string; props: Record<string, unknown> };
const el = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({
	type,
	props: { style, children: children.length === 1 ? children[0] : children },
});

export const GET: APIRoute = async ({ params }) => {
	if (import.meta.env.DEV) {
		return new Response("Les images d'aperçu sont générées au build (npm run build), pas en mode dev.", { status: 404 });
	}
	const [{ default: satori }, { Resvg }] = await Promise.all([import('satori'), import('@resvg/resvg-js')]);
	const facet: Facet = params.facet === 'data' ? 'data' : 'dev';
	const f = facets[facet];
	const c = palette[facet];
	fontsPromise ??= loadFonts();
	const [fonts, avatar] = await Promise.all([fontsPromise, avatarDataUri()]);

	const tree = el(
		'div',
		{
			width: '100%',
			height: '100%',
			display: 'flex',
			alignItems: 'center',
			padding: '0 72px 0 64px',
			gap: '56px',
			fontFamily: 'Inter',
			color: ink,
			backgroundColor: '#faf8fc',
			backgroundImage: `linear-gradient(135deg, ${c.soft} 0%, #faf8fc 60%)`,
			borderLeft: `16px solid ${c.accent}`,
		},
		// Colonne texte
		el(
			'div',
			{ display: 'flex', flexDirection: 'column', width: 672, flexShrink: 0 },
			el(
				'div',
				{
					display: 'flex',
					alignSelf: 'flex-start',
					fontFamily: 'Mono',
					fontSize: 24,
					color: c.accent,
					backgroundColor: c.soft,
					border: `2px solid ${c.accent}55`,
					borderRadius: 999,
					padding: '6px 20px',
					marginBottom: 24,
				},
				`Profil ${f.label}`,
			),
			el('div', { display: 'flex', fontSize: 96, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1 }, profile.name),
			el('div', { display: 'flex', fontSize: 34, fontWeight: 600, color: c.accent, marginTop: 14 }, f.title),
			el(
				'div',
				{
					display: 'flex',
					flexDirection: 'column',
					marginTop: 36,
					padding: '20px 26px',
					backgroundColor: '#ffffff',
					border: `2px solid ${border}`,
					borderLeft: `6px solid ${c.accent}`,
					borderRadius: 14,
					fontFamily: 'Mono',
					fontSize: 18,
					lineHeight: 1.5,
				},
				el(
					'div',
					{ display: 'flex' },
					el('span', { color: c.accent, marginRight: 12 }, f.prompt),
					el('span', { color: ink }, truncate(f.command, 56)),
				),
				el('div', { display: 'flex', color: muted, marginTop: 6 }, `"${truncate(f.pitch, 110)}"`),
			),
			el('div', { display: 'flex', fontSize: 24, color: muted, marginTop: 28 }, profile.location),
		),
		// Photo dans un anneau aux couleurs de la face
		el(
			'div',
			{
				display: 'flex',
				width: 300,
				height: 300,
				flexShrink: 0,
				borderRadius: 999,
				padding: 8,
				backgroundImage: `linear-gradient(135deg, ${c.accent}, ${c.strong})`,
				boxShadow: `0 0 0 14px ${c.soft}`,
			},
			{
				type: 'img',
				props: {
					src: avatar,
					width: 284,
					height: 284,
					style: { borderRadius: 999, border: '6px solid #faf8fc', objectFit: 'cover' },
				},
			},
		),
	);

	const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
	const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();

	return new Response(new Uint8Array(png), {
		headers: { 'Content-Type': 'image/png' },
	});
};

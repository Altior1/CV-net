// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
	// Adresse publique du site : nécessaire pour que les aperçus de lien (LinkedIn, Slack…) trouvent l'image.
	site: 'https://www.bluegrandara.com',
	vite: {
		// Outils des images d'aperçu (natifs, utilisés seulement au build) : Vite ne doit pas les préparer en dev
		optimizeDeps: { exclude: ['@resvg/resvg-js', 'satori', 'sharp', 'wawoff2'] },
		ssr: {
			external: ['@resvg/resvg-js', 'sharp', 'wawoff2'],
			optimizeDeps: { exclude: ['@resvg/resvg-js', 'satori', 'sharp', 'wawoff2'] },
		},
	},
	adapter: cloudflare({
		// Les pages et les images d'aperçu sont générées au build avec Node (nécessaire pour dessiner les PNG)
		prerenderEnvironment: 'node',
	}),
});

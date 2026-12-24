import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type Plugin, type ProxyOptions } from 'vite';
import { BLOG, blogSlug } from './src/lib/articles/blog.js';
import { parisDay } from './src/lib/articles/paris-day.js';
import { RELEASES } from './src/lib/articles/releases.js';

// Le billet annoncé sous les boutons du héros : changer ce slug pour en mettre un autre en avant.
const hero = BLOG.find((b) => blogSlug(b, 'fr') === 'kotbo-serveur-support')!;
const slugs = (b: (typeof BLOG)[number]) => ({ fr: blogSlug(b, 'fr'), en: blogSlug(b, 'en') });

/**
 * Proxy local vers l'API, en développement et en preview seulement.
 *
 * Depuis `localhost`, un appel direct à `api.kotbo.fr` est « cross-site », et
 * la route des chiffres publics le refuse comme une page Kotbo prise dans une
 * iframe (`routes/public/stats.ts`, contrôle `Sec-Fetch-Site`). En production,
 * kotbo.fr et api.kotbo.fr sont du même site : l'appel passe direct. Le proxy
 * rend l'appel local « same-origin », sans rien changer à la règle de l'API.
 */
const apiProxy: Record<string, ProxyOptions> = {
	'/__kotbo-api': {
		target: 'https://api.kotbo.fr',
		changeOrigin: true,
		rewrite: (path) => path.replace(/^\/__kotbo-api/, '')
	}
};

/**
 * Permet de servir la SPA autonome du dashboard (/demo/) en local dans Vite
 * (aussi bien sous `bun dev` que `bun run preview`).
 * Toute requête vers /demo ou /demo/* (sans extension de fichier) renvoie index.html.
 */
function demoSpaPlugin(): Plugin {
	const handleDemoRequest = (req: import('node:http').IncomingMessage, res: import('node:http').ServerResponse, next: () => void) => {
		const rawUrl = req.url || '';
		const [pathname] = rawUrl.split('?');
		if (pathname === '/demo' || pathname.startsWith('/demo/')) {
			const ext = path.extname(pathname);
			if (!ext || ext === '.html') {
				const indexPath = path.resolve('static/demo/index.html');
				if (fs.existsSync(indexPath)) {
					res.setHeader('Content-Type', 'text/html; charset=utf-8');
					res.statusCode = 200;
					fs.createReadStream(indexPath).pipe(res);
					return;
				}
			}
		}
		next();
	};

	return {
		name: 'demo-spa-plugin',
		configureServer(server) {
			server.middlewares.use(handleDemoRequest);
		},
		configurePreviewServer(server) {
			server.middlewares.use(handleDemoRequest);
		}
	};
}

export default defineConfig({
	plugins: [demoSpaPlugin(), tailwindcss(), sveltekit()],
	// Publication programmée des billets (`lib/articles/blog.js`).
	// L'accueil et le routage n'ont besoin que de ces valeurs, pas du texte des billets.
	define: {
		__BUILD_DAY__: JSON.stringify(process.env.BLOG_TODAY ?? parisDay()),
		__ARTICLE_SLUGS__: JSON.stringify({ releases: RELEASES.map((r) => r.slug), blog: BLOG.map(slugs) }),
		__HERO_POST__: JSON.stringify({
			slug: slugs(hero),
			teaser: { fr: hero.text.fr.teaser ?? hero.text.fr.h1, en: hero.text.en.teaser ?? hero.text.en.h1 }
		})
	},
	// `motion/` est le projet du film (Remotion), hors du site.
	server: { proxy: apiProxy, watch: { ignored: ['**/motion/**'] } },
	preview: { proxy: apiProxy },
	// `@arcscord/discord-ui-svelte` expose des fichiers `.svelte` directement ;
	// le pré-bundling Vite échoue ou renvoie un module vide en dev.
	optimizeDeps: {
		exclude: ['@arcscord/discord-ui-svelte'],
		// Ses dépendances CommonJS doivent, elles, être converties, sinon le navigateur refuse leurs exports.
		include: [
			'@arcscord/discord-ui-svelte > @arcscord/discord-ui-core',
			'@arcscord/discord-ui-svelte > @arcscord/discord-ui-core/emoji',
			'@arcscord/discord-ui-svelte > @arcscord/discord-ui-core/highlight',
			'@arcscord/discord-ui-svelte > @arcscord/discord-ui-core/markdown',
			'@arcscord/discord-ui-svelte > @arcscord/discord-ui-core/themes'
		]
	}
});

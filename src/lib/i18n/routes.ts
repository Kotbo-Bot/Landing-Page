/**
 * Les pages qui existent dans les deux langues, chacune à sa propre URL.
 *
 * Ailleurs, la langue se choisit côté client sur une URL unique (voir
 * `state.svelte.ts`). Ici l'URL la fixe : Google n'indexe qu'une langue par
 * URL, et sans adresse anglaise propre, les recherches en anglais (« discord
 * automod setup », « alt account checker »...) ne trouvaient que du français.
 */
import type { Locale } from './state.svelte';
import { FEATURES } from '$lib/data/features';
import { ALTERNATIVES } from '$lib/comparisons/data.js';
import { TOOLS } from '$lib/tools/data.js';

type Pair = Record<Locale, string>;

export const HOME_ROUTE: Pair = { fr: '/', en: '/en' };

/**
 * L'article « gestion du staff », écrit dans ce dépôt plutôt que dans la
 * console (`articles/staff.ts`) : il a ses propres écrans du dashboard. Il
 * garde son URL, déjà indexée, hors de `/fonctionnalites`.
 */
export const STAFF_ROUTE: Pair = { fr: '/gestion-staff-discord', en: '/en/discord-staff-management' };

/** L'index des notes de version (`pages/UpdatesHub.svelte`). */
export const UPDATES_ROUTE: Pair = { fr: '/nouveautes', en: '/en/whats-new' };

/** L'index du blog (`pages/BlogHub.svelte`). */
export const BLOG_ROUTE: Pair = { fr: '/blog', en: '/en/blog' };

// Ici et non dans `seo/rss.ts` : `Seo.svelte` les lit sur toutes les pages, sans les billets.
export const BLOG_RSS_ROUTE: Record<Locale, string> = {
	fr: '/blog/rss.xml',
	en: '/en/blog/rss.xml',
};

export const UPDATES_RSS_ROUTE: Record<Locale, string> = {
	fr: '/nouveautes/rss.xml',
	en: '/en/whats-new/rss.xml',
};

/** La page qui rassemble les articles (`pages/FeaturesHub.svelte`). */
export const FEATURES_ROUTE: Pair = { fr: '/fonctionnalites', en: '/en/features' };

/** Le hub comparatif (`pages/CompareHub.svelte`). */
export const COMPARE_ROUTE: Pair = { fr: '/comparatif', en: '/en/compare' };

/** Le hub des outils gratuits (`pages/ToolsHub.svelte`). */
export const TOOLS_ROUTE: Pair = { fr: '/outils', en: '/en/tools' };

/** La page À propos (`pages/AboutPage.svelte`). */
export const ABOUT_ROUTE: Pair = { fr: '/a-propos', en: '/en/about' };

/** La page Contact (`pages/ContactPage.svelte`). */
export const CONTACT_ROUTE: Pair = { fr: '/contact', en: '/en/contact' };

/** Chemins sans `base` ni barre finale, comme SvelteKit les sert. */
export const BILINGUAL: Pair[] = [
	HOME_ROUTE,
	STAFF_ROUTE,
	UPDATES_ROUTE,
	BLOG_ROUTE,
	FEATURES_ROUTE,
	COMPARE_ROUTE,
	TOOLS_ROUTE,
	ABOUT_ROUTE,
	CONTACT_ROUTE,
	...FEATURES.map((f) => ({ fr: featurePath(f.slug, 'fr'), en: featurePath(f.slug, 'en') })),
	// Slugs seuls, posés au build : importer les billets les enverrait à chaque page.
	...__ARTICLE_SLUGS__.releases.map((slug) => ({ fr: releasePath(slug, 'fr'), en: releasePath(slug, 'en') })),
	...__ARTICLE_SLUGS__.blog.map((b) => ({ fr: blogPath(b.fr, 'fr'), en: blogPath(b.en, 'en') })),
	...ALTERNATIVES.map((a) => ({ fr: alternativePath(a.slug, 'fr'), en: alternativePath(a.slug, 'en') })),
	...TOOLS.map((t) => ({ fr: toolPath(t.slug, 'fr'), en: toolPath(t.slug, 'en') })),
];

/**
 * Le chemin de la page sans `base`. Au prérendu, `base` est relatif (« . »,
 * « .. », `paths.relative`) : il ne préfixe alors pas `url.pathname`.
 */
export function routePath(pathname: string, base: string): string {
	const stripped = base.startsWith('/') && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
	return stripped || '/';
}

function normalize(path: string): string {
	return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

/** La paire de la page, si elle existe dans les deux langues. */
export function pairOf(path: string): Pair | null {
	const p = normalize(path);
	return BILINGUAL.find((pair) => pair.fr === p || pair.en === p) ?? null;
}

/** La langue imposée par l'URL, ou `null` sur une page à URL unique. */
export function localeOfPath(path: string): Locale | null {
	const pair = pairOf(path);
	if (!pair) return null;
	return pair.en === normalize(path) ? 'en' : 'fr';
}

/** L'accueil dans une langue : les ancres de la barre du haut y renvoient. */
export function homeOf(locale: Locale): string {
	return HOME_ROUTE[locale];
}

export function featurePath(slug: Record<Locale, string>, locale: Locale): string {
	return locale === 'en' ? `/en/features/${slug.en}` : `/fonctionnalites/${slug.fr}`;
}

/** La note d'une version, même slug dans les deux langues. */
export function releasePath(slug: string, locale: Locale): string {
	return `${UPDATES_ROUTE[locale]}/${slug}`;
}

/** Un billet du blog, par son slug dans la langue (`blogSlug`). */
export function blogPath(slug: string, locale: Locale): string {
	return `${BLOG_ROUTE[locale]}/${slug}`;
}

export function alternativePath(slug: string, locale: Locale): string {
	return locale === 'en' ? `/en/alternatives/${slug}` : `/alternatives/${slug}`;
}

export function toolPath(slug: Record<Locale, string>, locale: Locale): string {
	return `${TOOLS_ROUTE[locale]}/${slug[locale]}`;
}

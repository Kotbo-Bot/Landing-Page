/**
 * Les articles du site, dans l'ordre où l'index les montre.
 *
 * L'article « gestion du staff » (`staff.ts`) est épinglé en tête : c'est ce
 * que Kotbo fait et que les bots de modération ne font pas. La note de la
 * dernière version le suit, épinglée elle aussi, puis les pages de la console
 * (`data/features.ts`), dans l'ordre choisi là-bas. Les notes de version ont
 * leur propre liste (`RELEASE_POSTS`), celle de `/nouveautes`.
 *
 * Le temps de lecture se compte sur le texte réel de l'article (chapeau,
 * sections, FAQ), à 220 mots par minute.
 */
import type { Locale } from '$lib/i18n/state.svelte';
import { blogPath, featurePath, releasePath, STAFF_ROUTE } from '$lib/i18n/routes';
import { FEATURES } from '$lib/data/features';
import { featureIcon } from '$lib/data/featureIcons';
import { STAFF_FAQ } from '$lib/seo/faq.js';
import { STAFF_ARTICLE, type ArticleSection } from './staff';
import { RELEASES, type Release } from './releases.js';
import { BLOG, blogSlug } from './blog.js';
import { ACCENTS, THEME_LABELS, accentOf, themeOf } from './accents.js';

export interface Post {
	key: string;
	/** La couleur de sa famille de modules (`accents.js`), qui teinte son pictogramme, son étiquette et sa page. */
	accent: string;
	path: Record<Locale, string>;
	/** Emoji du bot (`static/ktb/`). */
	icon: string;
	pinned: boolean;
	/** Épinglé en tête de « À la une » sur l'index du blog, devant le billet le plus récent. */
	featured?: boolean;
	/** Jour de publication (AAAA-MM-JJ), quand il est connu : billets et notes de version. */
	date?: string;
	/** Pour un billet : les modules qu'il couvre, d'où la page fonctionnalité le propose en lecture. */
	modules?: string[];
	/** Clé de couverture dans `static/blog/covers/<cover>-<locale>.png`. */
	cover?: string;
	/** Dossier thématique auquel le billet appartient. */
	series?: string;
	text: Record<Locale, { name: string; h1: string; description: string; minutes: number }>;
}

const WORDS_PER_MINUTE = 220;

function words(text: string): number {
	return text.split(/\s+/).filter(Boolean).length;
}

function sectionWords(section: ArticleSection): number {
	const lists = [...(section.items ?? []), ...(section.steps ?? []), ...(section.commands ?? []).map((c) => ({ title: c.name, body: c.body }))];
	return (
		words(section.h2) +
		words(section.body) +
		(section.points ?? []).reduce((n, p) => n + words(p), 0) +
		lists.reduce((n, item) => n + words(item.title) + words(item.body), 0)
	);
}

export function readingMinutes(lead: string, sections: ArticleSection[], faq: ReadonlyArray<{ q: string; a: string }>): number {
	const total = words(lead) + sections.reduce((n, s) => n + sectionWords(s), 0) + faq.reduce((n, f) => n + words(f.q) + words(f.a), 0);
	return Math.max(1, Math.round(total / WORDS_PER_MINUTE));
}

const STAFF_POST: Post = {
	key: 'staff',
	accent: ACCENTS.staff,
	path: STAFF_ROUTE,
	icon: 'crown',
	pinned: true,
	text: {
		fr: {
			name: STAFF_ARTICLE.fr.name,
			h1: STAFF_ARTICLE.fr.h1,
			description: STAFF_ARTICLE.fr.description,
			minutes: readingMinutes(STAFF_ARTICLE.fr.lead, STAFF_ARTICLE.fr.sections, STAFF_FAQ.fr),
		},
		en: {
			name: STAFF_ARTICLE.en.name,
			h1: STAFF_ARTICLE.en.h1,
			description: STAFF_ARTICLE.en.description,
			minutes: readingMinutes(STAFF_ARTICLE.en.lead, STAFF_ARTICLE.en.sections, STAFF_FAQ.en),
		},
	},
};

export function releaseKey(release: Release): string {
	return `release-${release.slug}`;
}

function releasePost(release: Release, pinned = false): Post {
	const text = (locale: Locale) => {
		const t = release.text[locale];
		return { name: `Kotbo ${release.version}`, h1: t.h1, description: t.description, minutes: readingMinutes(t.lead, t.sections, t.faq ?? []) };
	};
	return {
		key: releaseKey(release),
		accent: ACCENTS.news,
		path: { fr: releasePath(release.slug, 'fr'), en: releasePath(release.slug, 'en') },
		icon: 'news',
		pinned,
		date: release.date,
		text: { fr: text('fr'), en: text('en') },
	};
}

/** Les notes de version, de la plus récente à la plus ancienne. */
export const RELEASE_POSTS: Post[] = RELEASES.map((release) => releasePost(release));

/** Les billets du blog, du plus récent au plus ancien. */
export const BLOG_POSTS: Post[] = BLOG.map((b) => {
	const accent = accentOf(b.modules, blogSlug(b, 'fr'));
	const theme = themeOf(accent);
	const text = (locale: Locale) => {
		const t = b.text[locale];
		return { name: THEME_LABELS[locale][theme], h1: t.h1, description: t.description, minutes: readingMinutes(t.lead, t.sections, t.faq ?? []) };
	};
	return {
		key: `blog-${blogSlug(b, 'fr')}`,
		accent,
		path: { fr: blogPath(blogSlug(b, 'fr'), 'fr'), en: blogPath(blogSlug(b, 'en'), 'en') },
		icon: b.modules?.length ? featureIcon(b.modules[0]) : 'msg',
		pinned: false,
		featured: b.pinned,
		date: b.date,
		modules: b.modules,
		cover: blogSlug(b, 'fr'),
		series: b.series,
		text: { fr: text('fr'), en: text('en') },
	};
});

export const POSTS: Post[] = [
	STAFF_POST,
	releasePost(RELEASES[0], true),
	...FEATURES.map((f) => ({
		key: f.key,
		accent: accentOf([f.key]),
		path: { fr: featurePath(f.slug, 'fr'), en: featurePath(f.slug, 'en') },
		icon: featureIcon(f.key),
		pinned: false,
		cover: `feature-${f.key}`,
		text: {
			fr: { name: f.text.fr.name, h1: f.text.fr.h1, description: f.text.fr.description, minutes: readingMinutes(f.text.fr.lead, f.text.fr.sections, f.text.fr.faq) },
			en: { name: f.text.en.name, h1: f.text.en.h1, description: f.text.en.description, minutes: readingMinutes(f.text.en.lead, f.text.en.sections, f.text.en.faq) },
		},
	})),
];

/**
 * Tout ce que le site publie, pour l'index du blog : les billets, puis les
 * articles, puis les notes de version d'avant (la dernière est déjà dans
 * `POSTS`). Rien n'y est épinglé : l'épingle sert au forum des articles.
 */
export const ALL_POSTS: Post[] = [...BLOG_POSTS, ...POSTS, ...RELEASE_POSTS]
	.filter((post, i, all) => all.findIndex((p) => p.key === post.key) === i)
	.map((post) => ({ ...post, pinned: false }));

/**
 * Trois autres articles liés par modules partagés puis par thème (`accent`),
 * avec l'ordre de la liste pour départager : chaque article renforce son cocon
 * sémantique sans répéter tout l'index.
 */
export function relatedTo(key: string, count = 3, posts: Post[] = POSTS): Post[] {
	const index = posts.findIndex((p) => p.key === key);
	const current = index >= 0 ? posts[index] : undefined;
	const rotated = index < 0 ? posts : [...posts.slice(index + 1), ...posts.slice(0, index)];
	if (!current) return rotated.slice(0, count);

	const curModules = new Set(current.modules ?? []);
	return rotated
		.map((post, order) => {
			let score = 0;
			for (const mod of post.modules ?? []) {
				if (curModules.has(mod) || mod === current.key) score += 3;
			}
			if (curModules.has(post.key)) score += 3;
			if (post.accent === current.accent) score += 2;
			return { post, score, order };
		})
		.sort((a, b) => b.score - a.score || a.order - b.order)
		.slice(0, count)
		.map((entry) => entry.post);
}

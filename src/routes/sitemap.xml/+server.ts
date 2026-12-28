import { SITE_URL } from '$lib/product';
import {
	ABOUT_ROUTE,
	BLOG_ROUTE,
	COMPARE_ROUTE,
	CONTACT_ROUTE,
	HOME_ROUTE,
	STAFF_ROUTE,
	TOOLS_ROUTE,
	UPDATES_ROUTE,
	alternativePath,
	blogPath,
	featurePath,
	releasePath,
	toolPath,
} from '$lib/i18n/routes';
import { FEATURES } from '$lib/data/features';
import { RELEASES } from '$lib/articles/releases.js';
import { BLOG, blogSlug } from '$lib/articles/blog.js';
import { ALTERNATIVES } from '$lib/comparisons/data.js';
import { TOOLS } from '$lib/tools/data.js';
import { parisDay } from '$lib/articles/paris-day.js';

/**
 * Le sitemap, prérendu au build. Il suit les pages fonctionnalités publiées
 * depuis le dashboard (`data/feature-pages.json`) : une page publiée y entre
 * au build suivant, sans retouche à la main.
 *
 * Chaque page bilingue cite ses deux versions, le français servant de défaut,
 * et porte sa vraie date de mise à jour (`<lastmod>`).
 */
export const prerender = true;

type Entry = { path: string; lastmod: string; changefreq: string; priority: string; pair?: { fr: string; en: string } };

function bilingual(pair: { fr: string; en: string }, lastmod: string, changefreq: string, fr: string, en: string): Entry[] {
	return [
		{ path: pair.fr, lastmod, changefreq, priority: fr, pair },
		{ path: pair.en, lastmod, changefreq, priority: en, pair },
	];
}

function entries(): Entry[] {
	const latestBlog = BLOG.reduce((max, p) => ((p.updated ?? p.date) > max ? (p.updated ?? p.date) : max), '2026-10-14');
	const latestRelease = RELEASES.reduce((max, r) => (r.date > max ? r.date : max), '2026-10-14');
	const latestSite = latestBlog > latestRelease ? latestBlog : latestRelease;
	const buildDay = parisDay();

	return [
		...bilingual(HOME_ROUTE, latestSite, 'weekly', '1.0', '0.9'),
		...bilingual(STAFF_ROUTE, latestSite, 'monthly', '0.9', '0.9'),
		...bilingual(COMPARE_ROUTE, latestSite, 'monthly', '0.9', '0.8'),
		...ALTERNATIVES.flatMap((alt) =>
			bilingual({ fr: alternativePath(alt.slug, 'fr'), en: alternativePath(alt.slug, 'en') }, latestSite, 'monthly', '0.8', '0.8'),
		),
		...bilingual(TOOLS_ROUTE, latestSite, 'monthly', '0.9', '0.8'),
		...TOOLS.flatMap((tool) =>
			bilingual({ fr: toolPath(tool.slug, 'fr'), en: toolPath(tool.slug, 'en') }, latestSite, 'monthly', '0.8', '0.8'),
		),
		...bilingual(ABOUT_ROUTE, latestSite, 'monthly', '0.6', '0.6'),
		...bilingual(CONTACT_ROUTE, '2026-12-28', 'yearly', '0.5', '0.5'),
		...bilingual(UPDATES_ROUTE, latestRelease, 'weekly', '0.8', '0.7'),
		...RELEASES.flatMap((release) =>
			bilingual({ fr: releasePath(release.slug, 'fr'), en: releasePath(release.slug, 'en') }, release.date, 'yearly', '0.6', '0.5'),
		),
		...bilingual(BLOG_ROUTE, latestBlog, 'weekly', '0.8', '0.7'),
		...BLOG.flatMap((post) =>
			bilingual(
				{ fr: blogPath(blogSlug(post, 'fr'), 'fr'), en: blogPath(blogSlug(post, 'en'), 'en') },
				post.updated ?? post.date,
				'monthly',
				'0.7',
				'0.6',
			),
		),
		...bilingual({ fr: '/fonctionnalites', en: '/en/features' }, latestSite, 'monthly', '0.9', '0.8'),
		...FEATURES.flatMap((feature) =>
			bilingual({ fr: featurePath(feature.slug, 'fr'), en: featurePath(feature.slug, 'en') }, buildDay, 'monthly', '0.8', '0.7'),
		),
		{ path: '/demo/', lastmod: latestSite, changefreq: 'monthly', priority: '0.7' },
		{ path: '/terms', lastmod: '2026-10-14', changefreq: 'yearly', priority: '0.2' },
		{ path: '/cookies', lastmod: '2026-10-14', changefreq: 'yearly', priority: '0.2' },
		{ path: '/dpa', lastmod: '2026-10-14', changefreq: 'yearly', priority: '0.2' },
		{ path: '/admin-notice', lastmod: '2026-10-14', changefreq: 'yearly', priority: '0.1' },
		{ path: '/privacy', lastmod: '2026-10-14', changefreq: 'yearly', priority: '0.3' },
		{ path: '/cgv', lastmod: '2026-10-14', changefreq: 'yearly', priority: '0.2' },
		{ path: '/mentions-legales', lastmod: '2026-10-14', changefreq: 'yearly', priority: '0.1' },
	];
}

function render(entry: Entry): string {
	const alternates = entry.pair
		? [
				`    <xhtml:link rel="alternate" hreflang="fr" href="${SITE_URL}${entry.pair.fr}"/>`,
				`    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${entry.pair.en}"/>`,
				`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${entry.pair.fr}"/>`,
			]
		: [];
	return [
		'  <url>',
		`    <loc>${SITE_URL}${entry.path}</loc>`,
		`    <lastmod>${entry.lastmod}</lastmod>`,
		...alternates,
		`    <changefreq>${entry.changefreq}</changefreq>`,
		`    <priority>${entry.priority}</priority>`,
		'  </url>',
	].join('\n');
}

export function GET(): Response {
	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
		...entries().map(render),
		'</urlset>',
		'',
	].join('\n');
	return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

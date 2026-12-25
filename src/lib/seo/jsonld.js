/**
 * Les données structurées (JSON-LD) des pages bilingues.
 *
 * Elles disent aux moteurs, et aux assistants IA qui s'en servent pour
 * répondre, ce qu'est Kotbo en termes non ambigus : un logiciel (bot Discord
 * et dashboard), son éditeur, son prix, et les questions auxquelles chaque
 * page répond.
 *
 * Le JSON-LD est injecté en ligne ; la CSP n'autorise que les empreintes
 * calculées au build par `svelte.config.js` sur `allJsonLd()`, avec le même
 * `JSON.stringify` que les pages. Tout le contenu doit donc venir d'ici : un
 * texte calculé ailleurs, au rendu, serait bloqué. D'où le JavaScript simple,
 * que Node importe sans passer par Vite.
 *
 * Pas d'`aggregateRating` : les notes viennent de Top.gg, et Google interdit
 * de reprendre celles d'un autre site (voir `product.ts`).
 */
import { FREE_FAQ, HOME_FAQ, HUB_FAQ, STAFF_FAQ, UPDATES_FAQ } from './faq.js';
import { RELEASES } from '../articles/releases.js';
import { BLOG, blogSlug } from '../articles/blog.js';
import { ALTERNATIVES, COMPARE_FAQ } from '../comparisons/data.js';
import { TOOLS } from '../tools/data.js';
// Les pages de la console, telles que `scripts/fetch-features.mjs` les écrit
// avant le build : le JSON-LD de chaque article en sort.
import featurePages from '../data/feature-pages.json' with { type: 'json' };
import { jsonLdString } from './jsonld-string.js';

const SITE = 'https://kotbo.fr';
const ORG_ID = `${SITE}/#organization`;
const SITE_ID = `${SITE}/#website`;
const APP_ID = `${SITE}/#software`;

/** Les URL de chaque page, alignées sur `i18n/routes.ts`. */
const PATHS = {
  home: { fr: '/', en: '/en' },
  staff: { fr: '/gestion-staff-discord', en: '/en/discord-staff-management' },
  updates: { fr: '/nouveautes', en: '/en/whats-new' },
  blog: { fr: '/blog', en: '/en/blog' },
  hub: { fr: '/fonctionnalites', en: '/en/features' },
  compare: { fr: '/comparatif', en: '/en/compare' },
  tools: { fr: '/outils', en: '/en/tools' },
  about: { fr: '/a-propos', en: '/en/about' },
};

/** Comme `alternativePath` (`i18n/routes.ts`). */
const alternativeUrl = (/** @type {string} */ slug, /** @type {'fr' | 'en'} */ locale) =>
  `${SITE}${locale === 'en' ? `/en/alternatives/${slug}` : `/alternatives/${slug}`}`;

/** Comme `toolPath` (`i18n/routes.ts`). */
const toolUrl = (/** @type {{ fr: string, en: string }} */ slug, /** @type {'fr' | 'en'} */ locale) =>
  `${SITE}${PATHS.tools[locale]}/${slug[locale]}`;

/** Comme `featurePath` (`i18n/routes.ts`). */
const featureUrl = (/** @type {{ fr: string, en: string }} */ slug, /** @type {'fr' | 'en'} */ locale) =>
  `${SITE}${locale === 'en' ? `/en/features/${slug.en}` : `/fonctionnalites/${slug.fr}`}`;

/** Comme `releasePath` (`i18n/routes.ts`). */
const releaseUrl = (/** @type {string} */ slug, /** @type {'fr' | 'en'} */ locale) => `${SITE}${PATHS.updates[locale]}/${slug}`;

/** Comme `blogPath` (`i18n/routes.ts`), pour un billet de `BLOG`. */
const blogUrl = (/** @type {import('../articles/blog.js').BlogPost} */ post, /** @type {'fr' | 'en'} */ locale) =>
  `${SITE}${PATHS.blog[locale]}/${blogSlug(post, locale)}`;

/**
 * @typedef {{ name: string, title: string, description: string, h1: string, lead: string, faq: { q: string, a: string }[] }} FeatureText
 * @typedef {{ key: string, slug: { fr: string, en: string }, text: { fr: FeatureText, en: FeatureText } }} FeaturePage
 */
/** @type {FeaturePage[]} */
const FEATURE_PAGES = featurePages.pages;

const LANG = { fr: 'fr-FR', en: 'en-US' };

/** Les graphies sous lesquelles on cherche Kotbo sans le connaître. */
const ALTERNATE_NAMES = ['Kotbot', 'Kot bot', 'Kotbo bot'];

const TEXT = {
  fr: {
    appDescription:
      "Bot Discord français tout-en-un et dashboard web pour gérer une communauté et son équipe : modération, AutoMod, anti-raid, logs, détection des doubles comptes, tickets, gestion du staff (hiérarchies, absences, réunions, évaluations, recrutement), niveaux et économie.",
    features: [
      'Gestion du staff : hiérarchies, grades, annuaire',
      'Absences du staff avec validation par un supérieur',
      'Réunions, tâches et sondages du staff',
      'Évaluations de performance des modérateurs',
      'Recrutement par formulaire de candidature',
      'Discipline staff et notes du manager',
      'Sanctions avec motif, auteur et preuves',
      'Détection des doubles comptes',
      'Appels de bannissement',
      'AutoMod, protection anti-raid et captcha',
      'Logs Discord',
      'Tickets support',
      'Niveaux, économie, giveaways et événements',
      'Serveur MCP : piloter le serveur depuis Claude, ChatGPT ou Gemini',
    ],
    home: 'Accueil',
    hub: 'Fonctionnalités',
    hubName: 'Fonctionnalités de Kotbo, un article par module',
    staffName: 'Gestion du staff Discord',
    staffDescription:
      "Gérer l'équipe de modération d'un serveur Discord avec Kotbo : hiérarchies, absences, réunions, évaluations, recrutement, casier des sanctions et doubles comptes.",
    updates: 'Nouveautés',
    updatesName: 'Les notes de version de Kotbo',
    blog: 'Blog',
    blogName: 'Le blog de Kotbo',
    compare: 'Comparatif',
    compareName: 'Comparatif des bots Discord : Kotbo face aux autres',
    tools: 'Outils gratuits',
    toolsName: 'Outils Discord gratuits en ligne',
    about: 'À propos',
    aboutName: 'À propos de Kotbo, son équipe et son hébergement européen',
    aboutDescription:
      'Kotbo est conçu en France par Elouan Passereau (Klaynight), Nathan Rontey et Victor Godart, hébergé dans l’Union européenne, conforme au RGPD et sans aucun traceur.',
    videoName: 'Kotbo en 20 secondes : bot Discord et dashboard',
    videoDescription:
      'Présentation vidéo du bot Discord français Kotbo et de son dashboard web : modération, tickets, niveaux, gestion du staff et serveur MCP.',
    freeOffer: 'Offre gratuite sans limite de durée',
    plusMonthlyOffer: 'Offre Plus mensuelle (HT, toutes tailles de serveur)',
    plusYearlyOffer: 'Offre Plus annuelle (HT, soit 2,50 €/mois)',
  },
  en: {
    appDescription:
      'All-in-one French Discord bot and web dashboard to run a community and its team: moderation, AutoMod, anti-raid, logs, alt account detection, tickets, staff management (hierarchies, absences, meetings, reviews, recruitment), levels and economy.',
    features: [
      'Staff management: hierarchies, ranks, directory',
      'Staff absences approved by a superior',
      'Staff meetings, tasks and polls',
      'Moderator performance reviews',
      'Recruitment through application forms',
      'Staff discipline and manager notes',
      'Sanctions with reason, author and evidence',
      'Alt account detection',
      'Ban appeals',
      'AutoMod, anti-raid protection and captcha',
      'Discord logs',
      'Support tickets',
      'Levels, economy, giveaways and events',
      'MCP server: run the server from Claude, ChatGPT or Gemini',
    ],
    home: 'Home',
    hub: 'Features',
    hubName: "Kotbo's features, one article per module",
    staffName: 'Discord staff management',
    staffDescription:
      "Run a Discord server's moderation team with Kotbo: hierarchies, absences, meetings, reviews, recruitment, sanction records and alt accounts.",
    updates: "What's new",
    updatesName: 'Kotbo release notes',
    blog: 'Blog',
    blogName: 'The Kotbo blog',
    compare: 'Compare',
    compareName: 'Discord bot comparison: Kotbo vs alternatives',
    tools: 'Free tools',
    toolsName: 'Free online Discord tools',
    about: 'About',
    aboutName: 'About Kotbo, the team and European hosting',
    aboutDescription:
      'Kotbo is built in France by Elouan Passereau (Klaynight), Nathan Rontey and Victor Godart, hosted in the European Union, GDPR compliant with zero site trackers.',
    videoName: 'Kotbo in 20 seconds: Discord bot and web dashboard',
    videoDescription:
      'Short overview of the Kotbo Discord bot and web dashboard: moderation, tickets, levels, staff management and MCP server.',
    freeOffer: 'Free plan with no time limit',
    plusMonthlyOffer: 'Plus monthly plan (excl. VAT, all server sizes)',
    plusYearlyOffer: 'Plus yearly plan (excl. VAT, €2.50/month)',
  },
};

/** @param {'fr' | 'en'} locale */
function organization(locale) {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Kotbo',
    url: `${SITE}/`,
    logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png`, width: 512, height: 512 },
    email: 'contact@kotbo.fr',
    knowsLanguage: [LANG.fr, LANG.en],
    founder: [
      { '@type': 'Person', name: 'Elouan Passereau', alternateName: 'Klaynight', url: 'https://klaynight.fr/' },
      { '@type': 'Person', name: 'Nathan Rontey', url: 'https://nathaan.me/' },
      { '@type': 'Person', name: 'Victor Godart', jobTitle: 'Lead developer' },
    ],
    sameAs: [
      'https://top.gg/bot/1481651387317354598',
      'https://github.com/Kotbo-Bot/Kotbo',
      'https://github.com/Kotbo-Bot',
      'https://aegisai.kotbo.fr',
    ],
    alternateName: ALTERNATE_NAMES,
    inLanguage: LANG[locale],
  };
}

/** @param {'fr' | 'en'} locale */
function software(locale) {
  const t = TEXT[locale];
  const priceUrl = `${SITE}${PATHS.home[locale]}#prix`;
  return {
    '@type': 'SoftwareApplication',
    '@id': APP_ID,
    name: 'Kotbo',
    url: `${SITE}${PATHS.home[locale]}`,
    description: t.appDescription,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: locale === 'fr' ? 'Bot Discord' : 'Discord bot',
    operatingSystem: 'Discord, Web',
    inLanguage: [LANG.fr, LANG.en],
    image: `${SITE}/og-image.png`,
    featureList: t.features,
    softwareHelp: { '@type': 'CreativeWork', url: `${SITE}/docs/` },
    releaseNotes: `${SITE}${PATHS.updates[locale]}`,
    // L'offre gratuite et l'offre Plus de `v3/Price.svelte`, prix hors taxes :
    // les modifier ensemble.
    offers: [
      { '@type': 'Offer', name: t.freeOffer, price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock', url: priceUrl },
      {
        '@type': 'Offer',
        name: t.plusMonthlyOffer,
        price: '5.00',
        priceCurrency: 'EUR',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: '5.00', priceCurrency: 'EUR', billingDuration: 1, unitCode: 'MON' },
        availability: 'https://schema.org/InStock',
        url: priceUrl,
      },
      {
        '@type': 'Offer',
        name: t.plusYearlyOffer,
        price: '30.00',
        priceCurrency: 'EUR',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: '30.00', priceCurrency: 'EUR', billingDuration: 1, unitCode: 'ANN' },
        availability: 'https://schema.org/InStock',
        url: priceUrl,
      },
    ],
    publisher: { '@id': ORG_ID },
    alternateName: ALTERNATE_NAMES,
  };
}

/** @param {{ q: string, a: string }[]} items @param {string} url @param {'fr' | 'en'} locale */
function faqPage(items, url, locale) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    inLanguage: LANG[locale],
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

/** @param {'fr' | 'en'} locale */
export function homeJsonLd(locale) {
  const t = TEXT[locale];
  const url = `${SITE}${PATHS.home[locale]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      {
        '@type': 'WebSite',
        '@id': SITE_ID,
        url: `${SITE}/`,
        name: 'Kotbo',
        inLanguage: [LANG.fr, LANG.en],
        publisher: { '@id': ORG_ID },
      },
      software(locale),
      {
        '@type': 'VideoObject',
        '@id': `${url}#video`,
        name: t.videoName,
        description: t.videoDescription,
        thumbnailUrl: `${SITE}/media/kotbo-film-${locale}-poster.jpg`,
        embedUrl: 'https://player.vimeo.com/video/1235376117',
        duration: 'PT20S',
        uploadDate: '2026-10-14',
        inLanguage: LANG[locale],
        publisher: { '@id': ORG_ID },
      },
      faqPage(HOME_FAQ[locale], url, locale),
    ],
  };
}

/**
 * Le fil d'Ariane d'un article : accueil, index des articles, article.
 * @param {'fr' | 'en'} locale @param {string} name @param {string} url
 */
function articleBreadcrumb(locale, name, url) {
  const t = TEXT[locale];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE}${PATHS.home[locale]}` },
      { '@type': 'ListItem', position: 2, name: t.hub, item: `${SITE}${PATHS.hub[locale]}` },
      { '@type': 'ListItem', position: 3, name, item: url },
    ],
  };
}

/**
 * Un article. Pas de date : les pages de la console n'en portent pas, et une
 * date inventée serait pire que pas de date.
 * @param {'fr' | 'en'} locale @param {{ url: string, name: string, headline: string, description: string, image?: string }} a
 * `image` : le chemin de la couverture de l'article, l'image du site sinon.
 */
function article(locale, { url, name, headline, description, image = '/og-image.png' }) {
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline,
    name,
    description,
    inLanguage: LANG[locale],
    image: `${SITE}${image}`,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    about: { '@id': APP_ID },
    isPartOf: { '@id': `${SITE}${PATHS.hub[locale]}#collection` },
    breadcrumb: articleBreadcrumb(locale, name, url),
  };
}

/** @param {'fr' | 'en'} locale */
export function staffJsonLd(locale) {
  const t = TEXT[locale];
  const url = `${SITE}${PATHS.staff[locale]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      software(locale),
      article(locale, { url, name: t.staffName, headline: t.staffName, description: t.staffDescription }),
      faqPage(STAFF_FAQ[locale], url, locale),
    ],
  };
}

/**
 * L'index des notes de version : la liste, de la plus récente à la plus ancienne.
 * @param {'fr' | 'en'} locale
 */
export function updatesJsonLd(locale) {
  const t = TEXT[locale];
  const url = `${SITE}${PATHS.updates[locale]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      software(locale),
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        url,
        name: t.updatesName,
        inLanguage: LANG[locale],
        isPartOf: { '@id': SITE_ID },
        about: { '@id': APP_ID },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE}${PATHS.home[locale]}` },
            { '@type': 'ListItem', position: 2, name: t.updates, item: url },
          ],
        },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: RELEASES.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: `Kotbo ${r.version}`, url: releaseUrl(r.slug, locale) })),
        },
      },
      faqPage(UPDATES_FAQ[locale], url, locale),
    ],
  };
}

/**
 * La note d'une version. Elle porte sa vraie date de sortie, celle de la
 * release GitHub, et se range sous l'index des notes plutôt que sous les articles.
 * @param {string} slug @param {'fr' | 'en'} locale
 */
export function releaseJsonLd(slug, locale) {
  const release = RELEASES.find((r) => r.slug === slug);
  if (!release) return undefined;
  const t = TEXT[locale];
  const text = release.text[locale];
  const url = releaseUrl(slug, locale);
  const name = `Kotbo ${release.version}`;
  const hub = `${SITE}${PATHS.updates[locale]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      software(locale),
      {
        ...article(locale, { url, name, headline: text.h1, description: text.description }),
        datePublished: release.date,
        isPartOf: { '@id': `${hub}#collection` },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE}${PATHS.home[locale]}` },
            { '@type': 'ListItem', position: 2, name: t.updates, item: hub },
            { '@type': 'ListItem', position: 3, name, item: url },
          ],
        },
      },
      ...(text.faq?.length ? [faqPage(text.faq, url, locale)] : []),
    ],
  };
}

/**
 * L'index du blog : tout le site, dans l'ordre de `ALL_POSTS` (`articles/posts.ts`).
 * @param {'fr' | 'en'} locale
 */
export function blogJsonLd(locale) {
  const t = TEXT[locale];
  const url = `${SITE}${PATHS.blog[locale]}`;
  const items = [
    ...BLOG.map((b) => ({ name: b.text[locale].h1, url: blogUrl(b, locale) })),
    { name: t.staffName, url: `${SITE}${PATHS.staff[locale]}` },
    ...RELEASES.slice(0, 1).map((r) => ({ name: `Kotbo ${r.version}`, url: releaseUrl(r.slug, locale) })),
    ...FEATURE_PAGES.map((p) => ({ name: p.text[locale].name, url: featureUrl(p.slug, locale) })),
    ...RELEASES.slice(1).map((r) => ({ name: `Kotbo ${r.version}`, url: releaseUrl(r.slug, locale) })),
  ];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      software(locale),
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        url,
        name: t.blogName,
        inLanguage: LANG[locale],
        isPartOf: { '@id': SITE_ID },
        about: { '@id': APP_ID },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE}${PATHS.home[locale]}` },
            { '@type': 'ListItem', position: 2, name: t.blog, item: url },
          ],
        },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, url: item.url })),
        },
      },
    ],
  };
}

/** @param {string} author @param {'fr' | 'en'} locale */
function blogAuthor(author, locale) {
  if (author === 'Kotbo') return { '@id': ORG_ID };
  const url = `${SITE}${PATHS.about[locale]}`;
  if (author === 'Klaynight') {
    return { '@type': 'Person', name: 'Elouan Passereau', alternateName: 'Klaynight', url, sameAs: ['https://klaynight.fr/'] };
  }
  return { '@type': 'Person', name: author, url };
}

/**
 * Un billet du blog, signé de son auteur et daté. Un guide signé « Kotbo »
 * l'est par l'organisation, pas par une personne.
 * @param {string} slug le slug dans `locale` @param {'fr' | 'en'} locale
 */
export function blogPostJsonLd(slug, locale) {
  const post = BLOG.find((b) => blogSlug(b, locale) === slug);
  if (!post) return undefined;
  const t = TEXT[locale];
  const text = post.text[locale];
  const url = blogUrl(post, locale);
  const hub = `${SITE}${PATHS.blog[locale]}`;
  const stepSection = text.sections.find((s) => Array.isArray(s.steps) && s.steps.length > 0);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      software(locale),
      {
        ...article(locale, { url, name: text.h1, headline: text.h1, description: text.description, image: `/blog/covers/${blogSlug(post, 'fr')}-${locale}.png` }),
        '@type': 'BlogPosting',
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        author: blogAuthor(post.author, locale),
        isPartOf: { '@id': `${hub}#collection` },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE}${PATHS.home[locale]}` },
            { '@type': 'ListItem', position: 2, name: t.blog, item: hub },
            { '@type': 'ListItem', position: 3, name: text.h1, item: url },
          ],
        },
      },
      ...(stepSection
        ? [
            {
              '@type': 'HowTo',
              '@id': `${url}#howto`,
              name: stepSection.h2,
              description: stepSection.body,
              inLanguage: LANG[locale],
              step: (stepSection.steps ?? []).map((step, i) => ({
                '@type': 'HowToStep',
                position: i + 1,
                name: step.title,
                text: step.body,
              })),
            },
          ]
        : []),
      ...(text.faq?.length ? [faqPage(text.faq, url, locale)] : []),
    ],
  };
}

/**
 * Une page de la console, par sa clé.
 * @param {string} key @param {'fr' | 'en'} locale
 */
export function featureJsonLd(key, locale) {
  const page = FEATURE_PAGES.find((p) => p.key === key);
  if (!page) return undefined;
  const text = page.text[locale];
  const url = featureUrl(page.slug, locale);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      software(locale),
      article(locale, { url, name: text.name, headline: text.h1, description: text.description, image: `/blog/covers/feature-${key}-${locale}.png` }),
      // La FAQ affichée : celle de la fiche, plus la question sur la gratuité
      // (comme `data/features.ts`).
      faqPage([...text.faq, FREE_FAQ[locale]], url, locale),
    ],
  };
}

/**
 * L'index des articles : la liste, dans l'ordre de la page (l'article staff
 * épinglé, puis les pages de la console).
 * @param {'fr' | 'en'} locale
 */
export function hubJsonLd(locale) {
  const t = TEXT[locale];
  const url = `${SITE}${PATHS.hub[locale]}`;
  const items = [
    { name: t.staffName, url: `${SITE}${PATHS.staff[locale]}` },
    { name: `Kotbo ${RELEASES[0].version}`, url: releaseUrl(RELEASES[0].slug, locale) },
    ...FEATURE_PAGES.map((p) => ({ name: p.text[locale].name, url: featureUrl(p.slug, locale) })),
  ];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      software(locale),
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        url,
        name: t.hubName,
        inLanguage: LANG[locale],
        isPartOf: { '@id': SITE_ID },
        about: { '@id': APP_ID },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE}${PATHS.home[locale]}` },
            { '@type': 'ListItem', position: 2, name: t.hub, item: url },
          ],
        },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, url: item.url })),
        },
      },
      faqPage(HUB_FAQ[locale], url, locale),
    ],
  };
}

export { jsonLdString };

/**
 * Hub comparatif (`/comparatif`, `/en/compare`).
 * @param {'fr' | 'en'} locale
 */
export function compareHubJsonLd(locale) {
  const t = TEXT[locale];
  const url = `${SITE}${PATHS.compare[locale]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      software(locale),
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        url,
        name: t.compareName,
        inLanguage: LANG[locale],
        isPartOf: { '@id': SITE_ID },
        about: { '@id': APP_ID },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE}${PATHS.home[locale]}` },
            { '@type': 'ListItem', position: 2, name: t.compare, item: url },
          ],
        },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: ALTERNATIVES.map((alt, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: `Kotbo vs ${alt.competitor}`,
            url: alternativeUrl(alt.slug, locale),
          })),
        },
      },
      faqPage(COMPARE_FAQ[locale], url, locale),
    ],
  };
}

/**
 * Page alternative (`/alternatives/<slug>`, `/en/alternatives/<slug>`).
 * @param {string} slug @param {'fr' | 'en'} locale
 */
export function alternativeJsonLd(slug, locale) {
  const alt = ALTERNATIVES.find((a) => a.slug === slug);
  if (!alt) return undefined;
  const t = TEXT[locale];
  const text = alt.text[locale];
  const url = alternativeUrl(slug, locale);
  const hub = `${SITE}${PATHS.compare[locale]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      software(locale),
      {
        ...article(locale, { url, name: `Kotbo vs ${alt.competitor}`, headline: text.h1, description: text.description }),
        isPartOf: { '@id': `${hub}#collection` },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE}${PATHS.home[locale]}` },
            { '@type': 'ListItem', position: 2, name: t.compare, item: hub },
            { '@type': 'ListItem', position: 3, name: `Kotbo vs ${alt.competitor}`, item: url },
          ],
        },
      },
      ...(text.faq?.length ? [faqPage(text.faq, url, locale)] : []),
    ],
  };
}

/**
 * Hub des outils gratuits (`/outils`, `/en/tools`).
 * @param {'fr' | 'en'} locale
 */
export function toolsHubJsonLd(locale) {
  const t = TEXT[locale];
  const url = `${SITE}${PATHS.tools[locale]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      software(locale),
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        url,
        name: t.toolsName,
        inLanguage: LANG[locale],
        isPartOf: { '@id': SITE_ID },
        about: { '@id': APP_ID },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE}${PATHS.home[locale]}` },
            { '@type': 'ListItem', position: 2, name: t.tools, item: url },
          ],
        },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: TOOLS.map((tool, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: tool.text[locale].name,
            url: toolUrl(tool.slug, locale),
          })),
        },
      },
    ],
  };
}

/**
 * Un outil gratuit Discord (`/outils/<slug>`, `/en/tools/<slug>`).
 * @param {string} slug @param {'fr' | 'en'} locale
 */
export function toolJsonLd(slug, locale) {
  const tool = TOOLS.find((item) => item.slug[locale] === slug);
  if (!tool) return undefined;
  const t = TEXT[locale];
  const text = tool.text[locale];
  const url = toolUrl(tool.slug, locale);
  const hub = `${SITE}${PATHS.tools[locale]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      {
        '@type': 'WebApplication',
        '@id': `${url}#app`,
        name: text.name,
        url,
        description: text.description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        inLanguage: LANG[locale],
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
        publisher: { '@id': ORG_ID },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE}${PATHS.home[locale]}` },
            { '@type': 'ListItem', position: 2, name: t.tools, item: hub },
            { '@type': 'ListItem', position: 3, name: text.name, item: url },
          ],
        },
      },
      ...(text.faq?.length ? [faqPage(text.faq, url, locale)] : []),
    ],
  };
}

/**
 * Page À propos (`/a-propos`, `/en/about`).
 * @param {'fr' | 'en'} locale
 */
export function aboutJsonLd(locale) {
  const t = TEXT[locale];
  const url = `${SITE}${PATHS.about[locale]}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(locale),
      software(locale),
      {
        '@type': 'AboutPage',
        '@id': `${url}#about`,
        url,
        name: t.aboutName,
        description: t.aboutDescription,
        inLanguage: LANG[locale],
        isPartOf: { '@id': SITE_ID },
        mainEntity: { '@id': ORG_ID },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE}${PATHS.home[locale]}` },
            { '@type': 'ListItem', position: 2, name: t.about, item: url },
          ],
        },
      },
    ],
  };
}

/** Tous les JSON-LD que le site peut servir, pour la CSP. */
export function allJsonLd() {
  return /** @type {const} */ (['fr', 'en']).flatMap((locale) => [
    homeJsonLd(locale),
    staffJsonLd(locale),
    updatesJsonLd(locale),
    ...RELEASES.map((r) => /** @type {object} */ (releaseJsonLd(r.slug, locale))),
    blogJsonLd(locale),
    ...BLOG.map((b) => /** @type {object} */ (blogPostJsonLd(blogSlug(b, locale), locale))),
    hubJsonLd(locale),
    ...FEATURE_PAGES.map((p) => /** @type {object} */ (featureJsonLd(p.key, locale))),
    compareHubJsonLd(locale),
    ...ALTERNATIVES.map((a) => /** @type {object} */ (alternativeJsonLd(a.slug, locale))),
    toolsHubJsonLd(locale),
    ...TOOLS.map((item) => /** @type {object} */ (toolJsonLd(item.slug[locale], locale))),
    aboutJsonLd(locale),
  ]);
}

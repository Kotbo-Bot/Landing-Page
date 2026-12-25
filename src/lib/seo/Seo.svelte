<script lang="ts">
  /**
   * Les balises de référencement et d'aperçu de lien d'une page.
   *
   * Discord lit Open Graph : `og:title` devient le titre bleu de l'embed,
   * `og:description` le texte, `og:image` la grande image (grâce à
   * `twitter:card` = `summary_large_image`, sinon il la réduit en vignette), et
   * `theme-color` la barre de couleur à gauche. X, Slack et LinkedIn lisent les
   * mêmes balises.
   *
   * L'image est rendue par `motion/` (`bun run render:og`) : ses dimensions
   * sont annoncées ici pour que les réseaux la placent sans la télécharger.
   *
   * Le JSON-LD d'une page vient de `jsonld.js`, seul contenu en ligne que la
   * CSP autorise (empreintes calculées par `svelte.config.js`).
   */
  import { getLocale, type Locale } from '$lib/i18n/state.svelte';
  import { pairOf } from '$lib/i18n/routes';
  import { SITE_URL } from '$lib/product';
  import { jsonLdString } from './jsonld-string.js';
  import { BLOG_RSS_ROUTE, UPDATES_RSS_ROUTE } from '$lib/i18n/routes';

  interface Props {
    title: string;
    description: string;
    /** Chemin de la page, `/` pour l'accueil. Sert à l'URL canonique. */
    path: string;
    robots?: string;
    /** Type Open Graph : `article` pour billets, guides et notes de version. */
    ogType?: 'website' | 'article';
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    themeColor?: string;
    /** Données structurées de la page, construites par `jsonld.js`. */
    jsonLd?: object;
    /** Chemin d'une image 1200 × 630 propre à la page (`/blog/covers/…`) ; l'image du site par défaut. */
    image?: string;
  }

  let {
    title,
    description,
    path,
    robots = 'index, follow, max-image-preview:large',
    ogType = 'website',
    publishedTime,
    modifiedTime,
    author,
    themeColor = '#4f46e5',
    jsonLd,
    image,
  }: Props = $props();

  const TEXT = {
    fr: {
      imageAlt: 'Kotbo : ton serveur Discord, géré au même endroit. Aperçu du dashboard.',
      rssBlog: 'Blog Kotbo (RSS)',
      rssUpdates: 'Mises à jour Kotbo (RSS)',
    },
    en: {
      imageAlt: 'Kotbo: your Discord server, run from one place. Dashboard preview.',
      rssBlog: 'Kotbo Blog (RSS)',
      rssUpdates: 'Kotbo Updates (RSS)',
    },
  };

  const IMAGE = $derived(`${SITE_URL}${image ?? '/og-image.png'}`);

  const t = $derived(TEXT[getLocale()]);
  const url = $derived(`${SITE_URL}${path}`);
  /** Au-delà de 60 caractères, Google tronque : la marque saute la première. */
  const shown = $derived(title.length > 60 ? title.replace(/ [|·] (Blog Kotbo|Kotbo blog|Kotbo)$/, '') : title);
  /** Une page bilingue annonce ses deux URL ; le français sert de défaut. */
  const pair = $derived(pairOf(path));
  const OG_LOCALE: Record<Locale, string> = { fr: 'fr_FR', en: 'en_US' };
  const ogLocale = $derived(OG_LOCALE[getLocale()]);
  const ogAlternate = $derived(OG_LOCALE[getLocale() === 'fr' ? 'en' : 'fr']);
</script>

<svelte:head>
  <title>{shown}</title>
  <meta name="description" content={description} />
  <meta name="robots" content={robots} />
  <link rel="canonical" href={url} />
  {#if pair}
    <link rel="alternate" hreflang="fr" href="{SITE_URL}{pair.fr}" />
    <link rel="alternate" hreflang="en" href="{SITE_URL}{pair.en}" />
    <link rel="alternate" hreflang="x-default" href="{SITE_URL}{pair.fr}" />
  {/if}
  <link rel="alternate" type="application/rss+xml" title={t.rssBlog} href="{SITE_URL}{BLOG_RSS_ROUTE[getLocale()]}" />
  <link rel="alternate" type="application/rss+xml" title={t.rssUpdates} href="{SITE_URL}{UPDATES_RSS_ROUTE[getLocale()]}" />
  <meta name="theme-color" content={themeColor} />

  <meta property="og:site_name" content="Kotbo" />
  <meta property="og:type" content={ogType} />
  {#if ogType === 'article' && publishedTime}
    <meta property="article:published_time" content={publishedTime} />
  {/if}
  {#if ogType === 'article' && (modifiedTime || publishedTime)}
    <meta property="article:modified_time" content={modifiedTime ?? publishedTime} />
  {/if}
  {#if ogType === 'article' && author}
    <meta property="article:author" content={author} />
  {/if}
  <meta property="og:locale" content={ogLocale} />
  <meta property="og:locale:alternate" content={ogAlternate} />
  <meta property="og:url" content={url} />
  <meta property="og:title" content={shown} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={IMAGE} />
  <meta property="og:image:secure_url" content={IMAGE} />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={t.imageAlt} />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={shown} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={IMAGE} />
  <meta name="twitter:image:alt" content={t.imageAlt} />

  {#if jsonLd}
    {@html `<script type="application/ld+json">${jsonLdString(jsonLd)}</script>`}
  {/if}
</svelte:head>

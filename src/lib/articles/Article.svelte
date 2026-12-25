<script lang="ts">
  import { fromAction } from 'svelte/attachments';
  /**
   * Un article : l'article staff (`articles/staff.ts`), une page de la
   * console (`data/features.ts`), une note de version (`articles/releases.js`)
   * ou un billet du blog, annonce ou guide (`articles/blog.js`).
   * Une note se range dans son propre forum (`forum`), porte sa date et le
   * lien vers la release GitHub (`source`), et mène aux versions d'avant. Un
   * billet du blog (`articles/blog.js`) a son forum, sa date et son auteur.
   *
   * Ces pages sont écrites pour la recherche : un titre qui reprend la
   * requête, un texte qui dit ce que le bot fait, une FAQ qui répond aux
   * questions telles qu'on les tape. Elles se lisent comme un sujet du forum
   * (`ForumBar`) : l'auteur et le temps de lecture sous le titre, le texte sur
   * une colonne de lecture, le sommaire à côté sur grand écran. Puis la FAQ,
   * trois autres sujets, et l'invitation.
   *
   * Les écrans du dashboard ne sont chargés que par l'article qui les montre
   * (`figure`), pour que les autres restent légers.
   */
  import type { Snippet } from 'svelte';
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { featurePath, FEATURES_ROUTE, homeOf } from '$lib/i18n/routes';
  import { FEATURES } from '$lib/data/features';
  import Seo from '$lib/seo/Seo.svelte';
  import Shell from '$lib/v3/Shell.svelte';
  import AddButton from '$lib/v3/AddButton.svelte';
  import FaqList from '$lib/v3/FaqList.svelte';
  import ForumBar, { type Forum } from './ForumBar.svelte';
  import PostList from './PostList.svelte';
  import { BLOG_POSTS, POSTS, RELEASE_POSTS, relatedTo } from './posts';
  import { SERIES } from './series.js';
  import type { ArticleSection } from './staff';

  type Screen = NonNullable<ArticleSection['figure']>['screen'];

  interface Props {
    postKey: string;
    seo: { title: string; description: string; path: string; jsonLd?: object };
    /** Couverture de l'article, `static/blog/covers/<clé>-<langue>.png` : clé de l'article, sans extension ni langue. */
    cover?: string;
    h1: string;
    lead: string;
    tldr?: string;
    sections: ArticleSection[];
    faq?: ReadonlyArray<{ q: string, a: string }>;
    final?: { title: string; body: string };
    /** Emplacements des deux invitations, repris dans la mesure. */
    invite: { hero: string; final: string };
    figure?: Snippet<[Screen]>;
    /** Le forum de l'article et le libellé du lien vers sa liste ; celui des articles par défaut. */
    forum?: Forum & { all: string };
    /** Date de publication, `AAAA-MM-JJ`. */
    date?: string;
    /** Date de mise à jour, `AAAA-MM-JJ`. */
    updated?: string;
    /** Le texte d'origine, ailleurs. */
    source?: { href: string; label: string };
    /** Signature d'un billet du blog ; Kotbo par défaut. */
    author?: string;
  }

  const { postKey, seo, cover, h1, lead, tldr, sections, faq = [], final, invite, figure, forum, date, updated, source, author }: Props = $props();

  const TEXT = {
    fr: {
      author: 'Kotbo',
      minutes: (n: number) => `${n} min de lecture`,
      demo: 'Fouiller la démo du dashboard',
      tldr: 'En bref',
      toc: 'Sur cette page',
      further: 'Pour aller plus loin',
      copyLink: 'Copier le lien',
      copied: 'Lien copié',
      seriesPrefix: 'Dossier :',
      prevPost: 'Billet précédent',
      nextPost: 'Billet suivant',
      postNav: 'Navigation entre les billets',
      coverAlt: 'Aperçu de l’interface Kotbo :',
      faq: 'Questions fréquentes',
      related: 'À lire aussi',
      all: 'Tous les articles',
      final: { title: 'Essaie-le sur ton serveur', body: `Gratuit pour démarrer, sans carte bancaire et sans limite de durée` },
      pricing: 'Voir les tarifs',
    },
    en: {
      author: 'Kotbo',
      minutes: (n: number) => `${n} min read`,
      demo: 'Dig through the dashboard demo',
      tldr: 'In short',
      toc: 'On this page',
      further: 'Go further',
      copyLink: 'Copy link',
      copied: 'Link copied',
      seriesPrefix: 'Series:',
      prevPost: 'Previous post',
      nextPost: 'Next post',
      postNav: 'Post navigation',
      coverAlt: 'Kotbo interface preview:',
      faq: 'Frequently asked questions',
      related: 'Read next',
      all: 'All articles',
      final: { title: 'Try it on your server', body: `Free to start with no credit card and no time limit` },
      pricing: 'See pricing',
    },
  };

  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);
  // Un billet du blog mène aux autres billets, puis aux articles.
  const pool = $derived(
    RELEASE_POSTS.some((p) => p.key === postKey) ? RELEASE_POSTS : BLOG_POSTS.some((p) => p.key === postKey) ? [...BLOG_POSTS, ...POSTS] : POSTS,
  );
  const post = $derived(pool.find((p) => p.key === postKey)!);
  // Une page fonctionnalité met en tête le guide du blog qui couvre son module.
  const guides = $derived(pool === POSTS ? BLOG_POSTS.filter((p) => p.modules?.includes(postKey)) : []);
  const related = $derived([...guides, ...relatedTo(postKey, 3, pool)].slice(0, 3));
  const accent = $derived(post.accent);
  const isBlog = $derived(BLOG_POSTS.some((p) => p.key === postKey));
  const seriesMeta = $derived(isBlog && post.series ? SERIES[post.series as keyof typeof SERIES]?.[locale] : undefined);
  const seriesPosts = $derived(
    isBlog && post.series
      ? BLOG_POSTS.filter((p) => p.series === post.series).sort((a, b) => (a.date ?? '').localeCompare(b.date ?? ''))
      : [],
  );
  const datedBlogs = $derived(
    isBlog ? [...BLOG_POSTS].filter((p) => p.date).sort((a, b) => (a.date ?? '').localeCompare(b.date ?? '')) : [],
  );
  const blogIndex = $derived(datedBlogs.findIndex((p) => p.key === postKey));
  const prevBlog = $derived(blogIndex > 0 ? datedBlogs[blogIndex - 1] : undefined);
  const nextBlog = $derived(blogIndex >= 0 && blogIndex < datedBlogs.length - 1 ? datedBlogs[blogIndex + 1] : undefined);

  let copied = $state(false);
  let copyTimer: ReturnType<typeof setTimeout> | undefined;
  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(location.href);
      copied = true;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => (copied = false), 2500);
    } catch {
      /* Presse-papiers indisponible. */
    }
  }

  let activeId = $state('section-1');
  $effect(() => {
    postKey;
    sections;
    activeId = sections.length ? 'section-1' : '';
    if (typeof IntersectionObserver === 'undefined') return;
    const ids = [...sections.map((_, i) => `section-${i + 1}`), ...(faq.length ? ['faq'] : [])];
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const first = ids.find((id) => visible.has(id));
        if (first) activeId = first;
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 },
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  });

  /**
   * Une étape s'allume quand elle arrive à l'écran (pastille remplie, texte
   * à pleine opacité), pour que la lecture déroule la procédure. Sans JS ou
   * avec « moins de mouvement », tout reste allumé.
   */
  function reveal(node: HTMLElement) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    node.dataset.armed = '';
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.dataset.in = '';
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(node);
    return { destroy: () => io.disconnect() };
  }
  const published = $derived(
    date ? new Date(`${date}T12:00:00Z`).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : null,
  );
  const closing = $derived(final ?? t.final);
  const coverPath = $derived(cover ? `/blog/covers/${cover}-${locale}.png` : undefined);
  let coverMissing = $state(false);
  let coverPlaying = $state(false);
  let coverImg = $state<HTMLImageElement>();
  let coverVideo = $state<HTMLVideoElement>();
  // L'animation ne se lance que si le visiteur n'a pas demandé moins de mouvement ; sans JS, l'image fixe reste.
  $effect(() => {
    // Un autre article réutilise le composant : on repart de l'image fixe.
    coverPath;
    coverMissing = false;
    coverPlaying = false;
  });
  $effect(() => {
    const el = coverImg;
    if (!el) return;
    if (el.complete && el.naturalWidth === 0) {
      coverMissing = true;
      return;
    }
    const onError = () => (coverMissing = true);
    el.addEventListener('error', onError);
    return () => el.removeEventListener('error', onError);
  });
  $effect(() => {
    if (!coverVideo || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    coverVideo.play().catch(() => {});
  });

  /** Le lien d'un point vers l'article qui le détaille, s'il est publié. */
  function linkOf(key: string): string | null {
    const feature = FEATURES.find((f) => f.key === key);
    return feature ? `${base}${featurePath(feature.slug, locale)}` : null;
  }
</script>

<Seo
  title={seo.title}
  description={seo.description}
  path={seo.path}
  ogType="article"
  publishedTime={date}
  modifiedTime={updated ?? date}
  author={author ?? t.author}
  jsonLd={seo.jsonLd}
  image={coverPath}
/>

<Shell>
<div class="tafac-ui">
  <!-- La couleur de la famille du module teinte le haut de la page, les repères de section, les puces et les étapes. -->
  <article aria-labelledby="article-title" style="--accent: {accent}" class="bg-[linear-gradient(180deg,color-mix(in_srgb,var(--accent)_13%,transparent),transparent_28rem)]">
    <div class="mx-auto max-w-7xl px-4 sm:px-6"><ForumBar post={post.text[locale].name} {forum} /></div>

    <header class="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:pt-16">
      <div class="max-w-4xl">
        <!-- La ligne d'auteur d'un message Discord. -->
        <div class="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-fog">
          <img src="{base}/favicon.svg" alt="" width="28" height="28" class="h-7 w-7 rounded-full ring-2 ring-[var(--accent)]" />
          <span class="font-semibold text-ink">{author ?? t.author}</span>
          {#if published}<time datetime={date}>{published}</time>{/if}
          <span>{t.minutes(post.text[locale].minutes)}</span>
          <button
            type="button"
            onclick={copyUrl}
            class="tf-press inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-2 bg-night-2 px-3.5 text-xs font-semibold text-mist transition-colors hover:border-ink/40 hover:text-ink"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
            <span>{copied ? t.copied : t.copyLink}</span>
          </button>
          <span class="sr-only" aria-live="polite">{copied ? t.copied : ''}</span>
        </div>
        <h1 id="article-title" class="mt-5 text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">{h1}</h1>
        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">{lead}</p>
        <div class="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <AddButton content={invite.hero} size="lg" />
          <a href="/demo/" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.demo}</a>
          {#if source}
            <a href={source.href} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{source.label}</a>
          {/if}
        </div>
      </div>
    </header>

    {#if coverPath && !coverMissing}
      {#key coverPath}
      <!-- Une maquette de l'interface, dans le style des bannières de mise à jour. L'image fixe est la page de départ ; la vidéo la remplace une fois lancée. -->
      <div class="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <div class="tf-card relative w-full max-w-4xl overflow-hidden">
          <img bind:this={coverImg} src="{base}{coverPath}" alt="{t.coverAlt} {h1}" width="1200" height="630" fetchpriority="high" class="block h-auto w-full" />
          <video
            bind:this={coverVideo}
            muted
            loop
            playsinline
            preload="none"
            aria-hidden="true"
            tabindex="-1"
            width="1200"
            height="630"
            onplaying={() => (coverPlaying = true)}
            class={['absolute inset-0 h-full w-full transition-opacity duration-300', { 'opacity-0': !coverPlaying }]}
          >
            <source src="{base}{coverPath.replace(/\.png$/, '.mp4')}" type="video/mp4" />
          </video>
        </div>
      </div>
      {/key}
    {/if}

    <div class="mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-20 lg:pb-28 lg:pt-24">
      <div class="min-w-0 max-w-3xl space-y-20">
        {#if tldr || sections.length > 1}
          <div class="space-y-4">
            {#if tldr}
              <aside aria-label={t.tldr} class="rounded-2xl border border-line-2 bg-night-2 p-5 sm:p-6">
                <p class="text-xs font-semibold uppercase tracking-wider text-glow">{t.tldr}</p>
                <p class="mt-2 leading-relaxed text-ink">{tldr}</p>
              </aside>
            {/if}
            {#if sections.length > 1}
              <details class="mobile-toc rounded-2xl border border-line-2 bg-night-2 px-5 py-2 lg:hidden">
                <summary class="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-display text-base font-bold text-ink">
                  <span>{t.toc}</span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" class="toc-chevron h-4 w-4 text-fog transition-transform" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </summary>
                <ol class="mt-2 space-y-1 border-t border-line pb-2 pt-3 text-sm">
                  {#each sections as section, i (section.h2)}
                    <li>
                      <a href="#section-{i + 1}" class="inline-flex min-h-10 items-center text-mist hover:text-ink">{section.h2}</a>
                    </li>
                  {/each}
                  {#if faq.length}
                    <li>
                      <a href="#faq" class="inline-flex min-h-10 items-center text-mist hover:text-ink">{t.faq}</a>
                    </li>
                  {/if}
                </ol>
              </details>
            {/if}
          </div>
        {/if}
        {#each sections as section, i (section.h2)}
          <section id="section-{i + 1}" aria-labelledby="section-{i + 1}-title" class="scroll-mt-24">
            <span aria-hidden="true" class="mb-4 block h-1 w-12 rounded-full bg-[var(--accent)]"></span>
            <h2 id="section-{i + 1}-title" class="text-balance font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">{section.h2}</h2>
            <p class="mt-4 text-lg leading-relaxed text-mist">{section.body}</p>

            {#if section.media}
              <div class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {#each section.media as m (m.src)}
                  <figure class={m.wide ? 'col-span-full' : ''}>
                    {#if m.src.endsWith('.mp4')}
                      <video controls muted loop playsinline preload="none" poster={m.poster ? `${base}${m.poster}` : undefined} aria-label={m.alt} class="block h-auto w-full rounded-2xl border border-line-2">
                        <source src="{base}{m.src}" type="video/mp4" />
                      </video>
                    {:else}
                      <img src="{base}{m.src}" alt={m.alt} width={m.width} height={m.height} loading="lazy" class="block h-auto w-full rounded-2xl border border-line-2" />
                    {/if}
                    {#if m.caption}<figcaption class="mt-2 text-sm text-fog">{m.caption}</figcaption>{/if}
                  </figure>
                {/each}
              </div>
            {/if}

            {#if section.points}
              <ul class="mt-6 list-disc space-y-3 pl-5 leading-relaxed text-mist marker:text-[var(--accent)]">
                {#each section.points as point (point)}
                  <li>{point}</li>
                {/each}
              </ul>
            {/if}

            {#if section.items}
              <ul class="mt-8 grid gap-4 sm:grid-cols-2">
                {#each section.items as item (item.title)}
                  {const href = $derived(item.link ? linkOf(item.link.feature) : null)}
                  <li class="tf-card p-5">
                    <span aria-hidden="true" class="mb-3 block h-1.5 w-8 rounded-full bg-[var(--accent)]"></span>
                    <h3 class="font-display text-lg font-bold text-ink">{item.title}</h3>
                    <p class="mt-1 leading-relaxed text-fog">{item.body}</p>
                    {#if item.link && href}
                      <a {href} class="mt-1 inline-flex min-h-11 items-center font-semibold text-glow underline decoration-glow/30 underline-offset-4 hover:decoration-glow">{item.link.label}</a>
                    {/if}
                  </li>
                {/each}
              </ul>
            {/if}

            {#if section.steps}
              <ol class="mt-8 space-y-3">
                {#each section.steps as step, n (step.title)}
                  <li {@attach fromAction(reveal)} class="step tf-card grid grid-cols-[2.5rem_1fr] gap-x-4 p-5">
                    <span aria-hidden="true" class="num grid h-10 w-10 place-items-center rounded-full border-2 border-[var(--accent)] font-display text-lg font-black text-[var(--accent)]">{n + 1}</span>
                    <div>
                      <h3 class="font-display text-lg font-bold text-ink">{step.title}</h3>
                      <p class="mt-1 leading-relaxed text-fog">{step.body}</p>
                    </div>
                  </li>
                {/each}
              </ol>
            {/if}

            {#if section.commands}
              <!-- Les commandes comme Discord les affiche dans un message : une mention cliquable. -->
              <dl class="mt-8 divide-y divide-line border-y border-line">
                {#each section.commands as command (command.name)}
                  <div class="grid gap-x-6 gap-y-2 py-5 sm:grid-cols-[minmax(0,15rem)_1fr]">
                    <dt><code class="inline-block max-w-full break-words rounded-md bg-glow/15 px-2 py-0.5 font-sans font-semibold text-glow">{command.name}</code></dt>
                    <dd class="leading-relaxed text-fog">{command.body}</dd>
                  </div>
                {/each}
              </dl>
            {/if}

            {#if section.table}
              <div class="mt-8 overflow-x-auto rounded-2xl border border-line-2 bg-night-2">
                <table class="w-full min-w-[28rem] border-collapse text-left text-sm">
                  {#if section.table.caption}
                    <caption class="sr-only">{section.table.caption}</caption>
                  {/if}
                  <thead>
                    <tr class="border-b border-line-2 text-xs font-semibold uppercase tracking-wider text-fog">
                      {#each section.table.headers as header (header)}
                        <th scope="col" class="px-4 py-3">{header}</th>
                      {/each}
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-line">
                    {#each section.table.rows as row, rIdx (rIdx)}
                      <tr>
                        {#each row as cell, cIdx (cIdx)}
                          {#if cIdx === 0}
                            <th scope="row" class="px-4 py-3 font-semibold text-ink">{cell}</th>
                          {:else}
                            <td class="px-4 py-3 text-mist">{cell}</td>
                          {/if}
                        {/each}
                      </tr>
                    {/each}
                  </tbody>
                </table>
              </div>
            {/if}

            {#if section.figure && figure}
              <figure class="mt-10 rounded-2xl border border-line-2 bg-night-3 p-2 sm:p-3">
                <figcaption class="px-2 pb-3 pt-1 text-base text-mist sm:px-3">{section.figure.caption}</figcaption>
                {@render figure(section.figure.screen)}
              </figure>
            {/if}

            {#if section.links?.length}
              <aside aria-label={t.further} class="mt-8 border-t border-line pt-5">
                <p class="text-sm font-semibold text-ink">{t.further}</p>
                <ul class="mt-2 space-y-1">
                  {#each section.links as link (link.href)}
                    <li>
                      <a href={link.href.startsWith('https://') ? link.href : `${base}${link.href}`} class="inline-flex min-h-11 items-center font-semibold text-glow underline decoration-glow/30 underline-offset-4 hover:decoration-glow">{link.label}</a>
                    </li>
                  {/each}
                </ul>
              </aside>
            {/if}
          </section>
        {/each}
      </div>

      <!-- Le sommaire suit la lecture sur grand écran. -->
      <nav aria-labelledby="toc-title" class="hidden lg:block">
        <div class="sticky top-24">
          <p id="toc-title" class="text-sm font-semibold text-ink">{t.toc}</p>
          <ol class="mt-3 border-l border-line text-sm">
            {#each sections as section, i (section.h2)}
              {const id = $derived(`section-${i + 1}`)}
              {const active = $derived(activeId === id)}
              <li>
                <a
                  href="#{id}"
                  aria-current={active ? 'location' : undefined}
                  class="-ml-px block border-l-2 py-2 pl-4 leading-snug transition-colors {active
                    ? 'border-[color-mix(in_srgb,var(--accent)_75%,var(--color-ink))] font-semibold text-[color-mix(in_srgb,var(--accent)_50%,var(--color-ink))]'
                    : 'border-transparent text-fog hover:border-[var(--accent)] hover:text-ink'}"
                >{section.h2}</a>
              </li>
            {/each}
            {#if faq.length}
              {const active = $derived(activeId === 'faq')}
              <li>
                <a
                  href="#faq"
                  aria-current={active ? 'location' : undefined}
                  class="-ml-px block border-l-2 py-2 pl-4 leading-snug transition-colors {active
                    ? 'border-[color-mix(in_srgb,var(--accent)_75%,var(--color-ink))] font-semibold text-[color-mix(in_srgb,var(--accent)_50%,var(--color-ink))]'
                    : 'border-transparent text-fog hover:border-ink hover:text-ink'}"
                >{t.faq}</a>
              </li>
            {/if}
          </ol>
        </div>
      </nav>
    </div>

    {#if seriesMeta && seriesPosts.length}
      <div class="mx-auto max-w-7xl px-4 pb-12 sm:px-6">
        <nav aria-labelledby="series-title" class="tf-card max-w-3xl p-6 sm:p-8">
          <p id="series-title" class="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">{t.seriesPrefix} {seriesMeta.name}</p>
          <p class="mt-2 text-fog">{seriesMeta.description}</p>
          <ol class="mt-5 divide-y divide-line border-t border-line text-sm sm:text-base">
            {#each seriesPosts as sp, idx (sp.key)}
              {const current = $derived(sp.key === postKey)}
              <li class="flex items-baseline gap-3 py-3">
                <span class="w-6 shrink-0 font-mono text-xs text-fog">{String(idx + 1).padStart(2, '0')}</span>
                {#if current}
                  <span aria-current="page" class="font-semibold text-ink">{sp.text[locale].h1}</span>
                {:else}
                  <a href="{base}{sp.path[locale]}" class="font-medium text-mist underline decoration-line-2 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink">{sp.text[locale].h1}</a>
                {/if}
              </li>
            {/each}
          </ol>
        </nav>
      </div>
    {/if}

    {#if isBlog && (prevBlog || nextBlog)}
      <nav aria-label={t.postNav} class="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-20">
        <div class="grid max-w-3xl gap-4 sm:grid-cols-2">
          {#if prevBlog}
            <a href="{base}{prevBlog.path[locale]}" class="tf-card group flex flex-col p-5 hover:border-line-2">
              <span class="text-xs font-semibold text-fog">← {t.prevPost}</span>
              <span class="mt-1.5 font-display text-base font-bold leading-snug text-ink group-hover:underline">{prevBlog.text[locale].h1}</span>
            </a>
          {:else}
            <div></div>
          {/if}
          {#if nextBlog}
            <a href="{base}{nextBlog.path[locale]}" class="tf-card group flex flex-col p-5 text-left hover:border-line-2 sm:text-right">
              <span class="text-xs font-semibold text-fog">{t.nextPost} →</span>
              <span class="mt-1.5 font-display text-base font-bold leading-snug text-ink group-hover:underline">{nextBlog.text[locale].h1}</span>
            </a>
          {/if}
        </div>
      </nav>
    {/if}
  </article>

  {#if faq.length}
    <section id="faq" aria-labelledby="faq-title" class="scroll-mt-20 bg-night-2 py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6">
        <div class="max-w-3xl">
          <h2 id="faq-title" class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl">{t.faq}</h2>
          <div class="mt-10"><FaqList items={faq} trackAs="{postKey}-q" level="h3" /></div>
        </div>
      </div>
    </section>
  {/if}

  <nav aria-labelledby="related-title" class="py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <h2 id="related-title" class="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.related}</h2>
        <a href={forum?.href ?? `${base}${FEATURES_ROUTE[locale]}`} class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{forum?.all ?? t.all}</a>
      </div>
      <div class="mt-8"><PostList posts={related} covers /></div>
    </div>
  </nav>

  <section aria-labelledby="final-title" class="border-t border-line bg-night-2 py-20 sm:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <h2 id="final-title" class="max-w-3xl text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">{closing.title}</h2>
      <p class="mt-5 max-w-xl text-lg leading-relaxed text-mist">{closing.body}</p>
      <div class="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
        <AddButton content={invite.final} size="lg" />
        <a href="{base}{homeOf(locale)}#prix" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.pricing}</a>
      </div>
    </div>
  </section>
</div>
</Shell>

<style>
  /* Armée par JS : sans lui, ou avec « moins de mouvement », les étapes restent allumées. */
  .step:global([data-armed]) {
    opacity: 0.35;
    transition: opacity 0.5s ease-out;
  }
  .step:global([data-armed]) .num {
    transition:
      background-color 0.4s ease-out 0.1s,
      color 0.4s ease-out 0.1s;
  }
  .step:global([data-in]) {
    opacity: 1;
  }
  .step:global([data-in]) .num {
    background-color: var(--accent);
    color: #0b0a1c;
  }
  .mobile-toc[open] .toc-chevron {
    transform: rotate(180deg);
  }
  .mobile-toc summary::-webkit-details-marker {
    display: none;
  }
</style>

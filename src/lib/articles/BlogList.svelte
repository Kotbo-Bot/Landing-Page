<script lang="ts">
  /**
   * L'index du blog : « À la une » (dernier billet + 3 suivants), les « Dossiers »
   * thématiques, puis l'archive complète filtrable par recherche, thème et dossier,
   * regroupée par mois de publication (et les pages modules à part).
   *
   * Toute l'archive reste rendue dans le HTML initial (aucune pagination JS qui
   * cacherait des liens aux robots). La vue active se lit et s'écrit dans l'URL
   * (`?q=raid&theme=security&serie=alts`). La touche « / » ouvre la recherche,
   * « Échap » l'efface.
   */
  import { onMount } from 'svelte';
  import { base } from '$app/paths';
  import { replaceState } from '$app/navigation';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { ACCENTS, THEME_LABELS, themeOf as accentTheme } from './accents.js';
  import { BLOG_POSTS, type Post } from './posts';
  import { SERIES } from './series.js';
  import PostThumb from './PostThumb.svelte';

  const { posts }: { posts: Post[] } = $props();

  type Theme = keyof typeof ACCENTS;
  type Serie = keyof typeof SERIES;

  const TEXT = {
    fr: {
      featured: 'À la une',
      series: 'Dossiers',
      seriesCount: (n: number) => (n === 1 ? '1 guide' : `${n} guides`),
      filterSeries: 'Voir le dossier',
      clearSeries: 'Dossier actif',
      list: 'Tous les articles',
      minutes: (n: number) => `${n} min de lecture`,
      more: 'Lire plus',
      modules: 'Les modules',
      search: 'Rechercher un article',
      placeholder: 'Rechercher : raid, giveaway, tickets, alts…',
      clear: 'Effacer la recherche',
      themes: 'Thèmes',
      all: 'Tout',
      count: (n: number) => (n === 0 ? 'Aucun article' : n === 1 ? '1 article' : `${n} articles`),
      none: 'Aucun article ne correspond.',
      noneHint: 'Essaie un mot plus court, ou change de thème.',
      reset: 'Tout afficher',
      labels: THEME_LABELS.fr,
    },
    en: {
      featured: 'Featured',
      series: 'Series',
      seriesCount: (n: number) => (n === 1 ? '1 guide' : `${n} guides`),
      filterSeries: 'Filter series',
      clearSeries: 'Active series',
      list: 'All articles',
      minutes: (n: number) => `${n} min read`,
      more: 'Read more',
      modules: 'Modules',
      search: 'Search articles',
      placeholder: 'Search: raid, giveaway, tickets, alts…',
      clear: 'Clear search',
      themes: 'Themes',
      all: 'All',
      count: (n: number) => (n === 0 ? 'No articles' : n === 1 ? '1 article' : `${n} articles`),
      none: 'No article matches.',
      noneHint: 'Try a shorter word, or change theme.',
      reset: 'Show everything',
      labels: THEME_LABELS.en,
    },
  };
  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);

  /** Sans accents ni casse : « Sécurité » se trouve en tapant « securite ». */
  const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const themeOf = (post: Post): Theme => accentTheme(post.accent);

  let query = $state('');
  let theme = $state<Theme | 'all'>('all');
  let serie = $state<Serie | 'all'>('all');
  let input = $state<HTMLInputElement>();
  let ready = $state(false);

  const featuredPosts = $derived(
    [...BLOG_POSTS]
      .filter((p) => p.date)
      .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || (b.date ?? '').localeCompare(a.date ?? ''))
      .slice(0, 4),
  );
  const leadPost = $derived(featuredPosts[0]);
  const nextPosts = $derived(featuredPosts.slice(1, 4));

  const seriesEntries = $derived.by(() => {
    return (Object.keys(SERIES) as Serie[])
      .map((id) => {
        const items = BLOG_POSTS.filter((p) => p.series === id).sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
        return { id, meta: SERIES[id][locale], items };
      })
      .filter((entry) => entry.items.length > 0);
  });

  const terms = $derived(norm(query).split(/\s+/).filter(Boolean));
  const index = $derived(
    posts.map((post) => {
      const sName = post.series && post.series in SERIES ? SERIES[post.series as Serie][locale].name : '';
      return {
        post,
        theme: themeOf(post),
        hay: norm(`${post.text[locale].h1} ${post.text[locale].name} ${post.text[locale].description} ${sName}`),
      };
    }),
  );
  const matching = $derived(index.filter((e) => terms.every((w) => e.hay.includes(w))));
  const serieMatching = $derived(matching.filter((e) => serie === 'all' || e.post.series === serie));
  const filtered = $derived(serieMatching.filter((e) => theme === 'all' || e.theme === theme).map((e) => e.post));

  /** Les thèmes présents, avec le nombre d'articles qui répondent à la recherche. */
  const themes = $derived.by(() => {
    const order: Theme[] = ['security', 'community', 'welcome', 'staff', 'tools', 'news', 'default'];
    return order
      .map((id) => ({ id, label: t.labels[id], count: serieMatching.filter((e) => e.theme === id).length, total: index.filter((e) => e.theme === id).length }))
      .filter((x) => x.total > 0);
  });

  const groups = $derived.by(() => {
    const dated = filtered.filter((p) => p.date).sort((a, b) => b.date!.localeCompare(a.date!));
    const months = new Map<string, Post[]>();
    for (const p of dated) {
      const ym = p.date!.slice(0, 7);
      months.set(ym, [...(months.get(ym) ?? []), p]);
    }
    const out = [...months].map(([ym, items]) => ({ title: fmtMonth(ym), items }));
    const undated = filtered.filter((p) => !p.date);
    return undated.length ? [...out, { title: t.modules, items: undated }] : out;
  });

  const fmt = (date: string) =>
    new Date(`${date}T12:00:00Z`).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  function fmtMonth(ym: string) {
    const label = new Date(`${ym}-15T12:00:00Z`).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-GB', { month: 'long', year: 'numeric' });
    return label.charAt(0).toUpperCase() + label.slice(1);
  }

  const showHighlights = $derived(!query.trim() && theme === 'all' && serie === 'all');

  onMount(() => {
    const params = new URLSearchParams(location.search);
    query = params.get('q') ?? '';
    const askedTheme = params.get('theme');
    if (askedTheme && askedTheme in ACCENTS) theme = askedTheme as Theme;
    const askedSerie = params.get('serie');
    if (askedSerie && askedSerie in SERIES) serie = askedSerie as Serie;
    ready = true;
  });

  // La vue s'écrit dans l'adresse, sans ajouter d'entrée à l'historique.
  $effect(() => {
    if (!ready) return;
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (theme !== 'all') params.set('theme', theme);
    if (serie !== 'all') params.set('serie', serie);
    const search = params.toString();
    try {
      replaceState(`${location.pathname}${search ? `?${search}` : ''}${location.hash}`, {});
    } catch {
      /* Le routeur n'est pas prêt : l'adresse reste telle quelle. */
    }
  });

  function onKey(event: KeyboardEvent) {
    const typing = (event.target as HTMLElement | null)?.closest('input, textarea, select, [contenteditable]');
    if (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey) {
      event.preventDefault();
      input?.focus();
    }
  }

  function toggleSerie(id: Serie) {
    serie = serie === id ? 'all' : id;
    if (serie !== 'all') {
      document.getElementById('list-title')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function reset() {
    query = '';
    theme = 'all';
    serie = 'all';
    input?.focus();
  }
</script>

<svelte:window onkeydown={onKey} />

{#if showHighlights && leadPost}
  {const leadText = $derived(leadPost.text[locale])}
  <section aria-labelledby="featured-title" class="pt-14 lg:pt-16">
    <h2 id="featured-title" class="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{t.featured}</h2>
    <a
      href="{base}{leadPost.path[locale]}"
      style="--accent: {leadPost.accent}"
      class="tf-card group mt-5 grid gap-6 p-5 hover:border-[color-mix(in_srgb,var(--accent)_55%,transparent)] sm:p-6 lg:grid-cols-[1.15fr_1fr] lg:items-center"
    >
      <PostThumb
        post={leadPost}
        {locale}
        eager
        class="aspect-[1200/630] w-full overflow-hidden rounded-2xl border border-line bg-night-3"
        iconClass="h-14 w-14 rounded-2xl bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] p-3 ring-1 ring-[color-mix(in_srgb,var(--accent)_28%,transparent)]"
      />
      <span class="flex min-w-0 flex-col">
        <span class="text-sm text-fog">{leadPost.date ? `${fmt(leadPost.date)} · ` : ''}{t.minutes(leadText.minutes)}</span>
        <span class="mt-3 text-balance font-display text-2xl font-black leading-tight tracking-tight text-ink sm:text-3xl">{leadText.h1}</span>
        <span class="mt-3 leading-relaxed text-fog">{leadText.description}</span>
        <span class="mt-5 flex flex-wrap items-center gap-3">
          <span class="inline-flex min-h-6 items-center rounded-full border border-[color-mix(in_srgb,var(--accent)_25%,transparent)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] px-2.5 py-0.5 text-xs font-semibold text-[color-mix(in_srgb,var(--accent)_50%,var(--color-ink))]">{t.labels[themeOf(leadPost)]}</span>
          <span class="ml-auto font-semibold text-[color-mix(in_srgb,var(--accent)_50%,var(--color-ink))] group-hover:underline">{t.more} →</span>
        </span>
      </span>
    </a>

    {#if nextPosts.length}
      <ul class="mt-4 space-y-3">
        {#each nextPosts as post (post.key)}
          {const text = $derived(post.text[locale])}
          <li>
            <a
              href="{base}{post.path[locale]}"
              style="--accent: {post.accent}"
              class="tf-card group grid grid-cols-[6rem_1fr] items-center gap-4 p-4 hover:border-[color-mix(in_srgb,var(--accent)_55%,transparent)] sm:grid-cols-[9rem_1fr] sm:p-5"
            >
              <PostThumb post={post} {locale} class="aspect-[1200/630] w-full overflow-hidden rounded-xl border border-line bg-night-3" />
              <span class="flex min-w-0 flex-col">
                <span class="text-balance font-display text-lg font-extrabold leading-snug tracking-tight text-ink sm:text-xl">{text.h1}</span>
                <span class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fog">
                  <span>{post.date ? `${fmt(post.date)} · ` : ''}{t.minutes(text.minutes)}</span>
                  <span class="inline-flex min-h-6 items-center rounded-full border border-[color-mix(in_srgb,var(--accent)_25%,transparent)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] px-2.5 py-0.5 text-xs font-semibold text-[color-mix(in_srgb,var(--accent)_50%,var(--color-ink))]">{t.labels[themeOf(post)]}</span>
                </span>
              </span>
            </a>
          </li>
        {/each}
      </ul>
    {/if}
  </section>
{/if}

{#if !query.trim() && theme === 'all' && seriesEntries.length}
  <section aria-labelledby="series-hub-title" class="pt-14 lg:pt-16">
    <h2 id="series-hub-title" class="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{t.series}</h2>
    <ul class="mt-5 space-y-3">
      {#each seriesEntries as entry (entry.id)}
        {const active = $derived(serie === entry.id)}
        <li class="tf-card p-5 sm:p-6">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div class="min-w-0 max-w-2xl">
              <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 class="font-display text-xl font-extrabold tracking-tight text-ink">{entry.meta.name}</h3>
                <span class="text-sm text-fog">{t.seriesCount(entry.items.length)}</span>
              </div>
              <p class="mt-1.5 leading-relaxed text-fog">{entry.meta.description}</p>
            </div>
            <button
              type="button"
              aria-pressed={active}
              onclick={() => toggleSerie(entry.id)}
              class="tf-press inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors {active
                ? 'border-transparent bg-ink text-night'
                : 'border-line-2 bg-night-3 text-ink hover:border-ink/40'}"
            >
              <span>{t.filterSeries}</span>
            </button>
          </div>
          <ul class="mt-4 divide-y divide-line border-t border-line text-sm sm:text-base">
            {#each entry.items.slice(0, 3) as item (item.key)}
              <li>
                <a href="{base}{item.path[locale]}" class="flex min-h-11 items-center justify-between gap-3 py-2 font-medium text-mist transition-colors hover:text-ink">
                  <span class="underline decoration-line-2 underline-offset-4 hover:decoration-ink">{item.text[locale].h1}</span>
                  {#if item.date}
                    <span class="shrink-0 text-xs text-fog">{fmt(item.date)}</span>
                  {/if}
                </a>
              </li>
            {/each}
          </ul>
        </li>
      {/each}
    </ul>
  </section>
{/if}

<section aria-labelledby="list-title" class="pt-14 lg:pt-20">
  <div class="flex flex-wrap items-baseline justify-between gap-2">
    <h2 id="list-title" class="scroll-mt-24 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.list}</h2>
    <p class="text-sm text-fog" aria-live="polite">{t.count(filtered.length)}</p>
  </div>

  <div role="search" class="mt-8 space-y-5">
    <div class="relative">
      <label for="blog-search" class="sr-only">{t.search}</label>
      <svg aria-hidden="true" viewBox="0 0 24 24" class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-fog"><path d="m21 21-4.3-4.3M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
      <input
        id="blog-search"
        bind:this={input}
        bind:value={query}
        type="search"
        autocomplete="off"
        enterkeyhint="search"
        placeholder={t.placeholder}
        onkeydown={(e) => e.key === 'Escape' && query && (query = '')}
        class="h-14 w-full rounded-full border border-transparent bg-night-3 pl-12 pr-28 text-lg text-ink shadow-[var(--tf-shadow)] transition placeholder:text-fog focus:border-ink focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {#if query}
        <button type="button" onclick={() => ((query = ''), input?.focus())} class="tf-press absolute right-3 top-1/2 inline-flex h-9 -translate-y-1/2 items-center rounded-full bg-night-4 px-4 text-sm font-semibold text-mist hover:text-ink">{t.clear}</button>
      {:else}
        <kbd aria-hidden="true" class="pointer-events-none absolute right-4 top-1/2 hidden h-7 -translate-y-1/2 items-center rounded-md border border-line-2 px-2 font-mono text-sm text-fog sm:inline-flex">/</kbd>
      {/if}
    </div>

    <div class="flex flex-wrap items-center gap-2" role="group" aria-label={t.themes}>
      <button
        type="button"
        aria-pressed={theme === 'all'}
        onclick={() => (theme = 'all')}
        class="tf-press inline-flex min-h-11 items-center gap-2 rounded-full border border-transparent px-4 text-sm font-semibold transition-colors {theme === 'all' ? 'bg-ink text-night' : 'bg-night-3 text-mist hover:text-ink'}"
      >
        {t.all}<span class="text-xs opacity-70">{serieMatching.length}</span>
      </button>
      {#each themes as item (item.id)}
        {const on = $derived(theme === item.id)}
        <button
          type="button"
          aria-pressed={on}
          disabled={item.count === 0 && !on}
          onclick={() => (theme = on ? 'all' : item.id)}
          style="--accent: {ACCENTS[item.id]}"
          class="tf-press inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors disabled:opacity-40 {on
            ? 'border-transparent bg-ink text-night'
            : 'border-[color-mix(in_srgb,var(--accent)_25%,transparent)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-ink hover:bg-[color-mix(in_srgb,var(--accent)_22%,transparent)]'}"
        >
          <span aria-hidden="true" class="h-2.5 w-2.5 rounded-full bg-[var(--accent)]"></span>
          {item.label}<span class="text-xs opacity-70">{item.count}</span>
        </button>
      {/each}
      {#if serie !== 'all'}
        <button
          type="button"
          aria-pressed="true"
          onclick={() => (serie = 'all')}
          class="tf-press inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-night"
        >
          <span>{SERIES[serie][locale].name}</span>
          <span aria-hidden="true">×</span>
        </button>
      {/if}
    </div>
  </div>

  <div class="mt-8">
    {#each groups as group (group.title)}
      <section class="mt-12 first:mt-0">
        <h3 class="border-b border-line pb-3 font-display text-2xl font-extrabold tracking-tight text-ink">{group.title}</h3>
        <ul class="mt-6 grid gap-5 lg:grid-cols-2">
          {#each group.items as post (post.key)}
            {const text = $derived(post.text[locale])}
            <li class="flex">
              <a
                href="{base}{post.path[locale]}"
                style="--accent: {post.accent}"
                class="tf-card group flex w-full flex-col p-6 hover:border-[color-mix(in_srgb,var(--accent)_55%,transparent)]"
              >
                <span class="flex items-center gap-3 text-sm text-fog">
                  <PostThumb
                    {post}
                    {locale}
                    class="aspect-[1200/630] w-20 shrink-0 overflow-hidden rounded-lg border border-line bg-night-3"
                    iconClass="h-9 w-9 shrink-0 rounded-[11px] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] p-1.5 ring-1 ring-[color-mix(in_srgb,var(--accent)_28%,transparent)]"
                  />
                  <span>{post.date ? `${fmt(post.date)} · ` : ''}{t.minutes(text.minutes)}</span>
                </span>
                <span class="mt-4 text-balance font-display text-xl font-extrabold leading-snug tracking-tight text-ink sm:text-2xl">{text.h1}</span>
                <span class="mt-3 leading-relaxed text-fog">{text.description}</span>
                <span class="mt-5 flex flex-wrap items-center gap-3">
                  <span class="inline-flex min-h-6 items-center rounded-full border border-[color-mix(in_srgb,var(--accent)_25%,transparent)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] px-2.5 py-0.5 text-xs font-semibold text-[color-mix(in_srgb,var(--accent)_50%,var(--color-ink))]">{t.labels[themeOf(post)]}</span>
                  <span class="ml-auto font-semibold text-[color-mix(in_srgb,var(--accent)_50%,var(--color-ink))] group-hover:underline">{t.more} →</span>
                </span>
              </a>
            </li>
          {/each}
        </ul>
      </section>
    {:else}
      <div class="tf-card px-6 py-14 text-center">
        <p class="font-display text-2xl font-extrabold text-ink">{t.none}</p>
        <p class="mt-2 text-fog">{t.noneHint}</p>
        <button type="button" onclick={reset} class="tf-press mt-6 inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-semibold text-night">{t.reset}</button>
      </div>
    {/each}
  </div>
</section>

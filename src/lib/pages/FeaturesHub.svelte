<script lang="ts">
  /**
   * L'index des articles, celui qui vise « bot Discord » tout court et ses
   * variantes génériques (tout-en-un, français).
   *
   * Il se lit comme un salon forum de Discord (`articles/ForumBar`) : un sujet
   * par article, l'article staff épinglé en tête (`articles/posts.ts`). Sous
   * la liste, le « pourquoi un seul bot » et la FAQ, qui portent la requête de
   * tête.
   */
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { COMPARE_ROUTE, FEATURES_ROUTE, STAFF_ROUTE, TOOLS_ROUTE, featurePath, homeOf } from '$lib/i18n/routes';
  import { FEATURES, HUB, featureOfModule } from '$lib/data/features';
  import { hubJsonLd } from '$lib/seo/jsonld.js';
  import { CATALOG, MODULE_COUNT } from '$lib/v3/modules';
  import Seo from '$lib/seo/Seo.svelte';
  import Shell from '$lib/v3/Shell.svelte';
  import AddButton from '$lib/v3/AddButton.svelte';
  import FaqList from '$lib/v3/FaqList.svelte';
  import ForumBar from '$lib/articles/ForumBar.svelte';
  import PostList from '$lib/articles/PostList.svelte';
  import { POSTS } from '$lib/articles/posts';

  const TEXT = {
    fr: {
      demo: 'Fouiller la démo du dashboard',
      list: 'Les articles',
      count: (n: number) => `${n} articles`,
      catalogTitle: `Les ${MODULE_COUNT} modules du catalogue`,
      catalogLead: 'Tous activables à la carte depuis le dashboard. Ceux en bleu mènent à leur guide complet.',
      catalog: `Voir l’aperçu interactif sur l’accueil`,
      compare: 'Comparer Kotbo aux autres bots',
      tools: 'Outils Discord gratuits',
      faq: 'Questions fréquentes',
    },
    en: {
      demo: 'Dig through the dashboard demo',
      list: 'Articles',
      count: (n: number) => `${n} articles`,
      catalogTitle: `All ${MODULE_COUNT} modules in the catalog`,
      catalogLead: 'Toggle each module independently in the dashboard. Highlighted modules open their dedicated guide.',
      catalog: `See interactive previews on the home page`,
      compare: 'Compare Kotbo with other bots',
      tools: 'Free Discord tools',
      faq: 'Frequently asked questions',
    },
  };
  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);
  const hub = $derived(HUB[locale]);

  function moduleHref(key: string, frName: string): string | null {
    const byKey = FEATURES.find((f) => f.key === key) ?? featureOfModule(frName);
    return byKey ? `${base}${featurePath(byKey.slug, locale)}` : null;
  }
</script>

<Seo title={hub.title} description={hub.description} path={FEATURES_ROUTE[locale]} jsonLd={hubJsonLd(locale)} />

<Shell>
 <!-- Même langage que le blog, repris de tafac.fr (`.tafac-ui`, layout.css). -->
 <div class="tafac-ui bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-glow)_11%,transparent),transparent_26rem)]">
  <div class="mx-auto max-w-7xl px-4 sm:px-6"><ForumBar /></div>

  <header class="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:pt-16">
    <div class="max-w-4xl">
      <h1 class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">{hub.h1}</h1>
      <p class="mt-6 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">{hub.lead}</p>
      <div class="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
        <AddButton content="features" size="lg" />
        <a href="/demo/" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.demo}</a>
      </div>
    </div>
  </header>

  <section aria-labelledby="list-title" class="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:pb-28 lg:pt-24">
    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <h2 id="list-title" class="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.list}</h2>
      <p class="text-sm text-fog">{t.count(POSTS.length)}</p>
    </div>
    <div class="mt-8"><PostList posts={POSTS} /></div>
  </section>

  <section aria-labelledby="why-title" class="border-t border-line">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20 lg:py-28">
      <h2 id="why-title" class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl">{hub.why.h2}</h2>
      <div>
        <p class="text-lg leading-relaxed text-mist">{hub.why.body}</p>
        {#if hub.why.points}
          <ul class="mt-6 list-disc space-y-3 pl-5 leading-relaxed text-mist marker:text-glow">
            {#each hub.why.points as point (point)}
              <li>{point}</li>
            {/each}
          </ul>
        {/if}
        <div class="mt-8 flex flex-wrap gap-6">
          <a href="{base}{homeOf(locale)}#modules" class="inline-flex min-h-11 items-center font-semibold text-glow underline decoration-glow/30 underline-offset-4 hover:decoration-glow">{t.catalog}</a>
          <a href="{base}{COMPARE_ROUTE[locale]}" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.compare}</a>
          <a href="{base}{TOOLS_ROUTE[locale]}" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.tools}</a>
        </div>
      </div>
    </div>
  </section>

  <section aria-labelledby="catalog-title" class="border-t border-line py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <div class="max-w-3xl">
        <h2 id="catalog-title" class="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.catalogTitle}</h2>
        <p class="mt-3 text-lg text-mist">{t.catalogLead}</p>
      </div>
      <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {#each CATALOG as cat (cat.key)}
          <div class="tf-card p-6">
            <h3 class="font-display text-xl font-extrabold text-ink">
              {#if cat.key === 'staff'}
                <a href="{base}{STAFF_ROUTE[locale]}" class="text-glow underline decoration-glow/30 underline-offset-4 hover:decoration-glow">{cat.label[locale]}</a>
              {:else}
                {cat.label[locale]}
              {/if}
              <span class="ml-2 text-sm font-normal tabular-nums text-fog">{cat.modules.length}</span>
            </h3>
            <ul class="mt-4 flex flex-wrap gap-2">
              {#each cat.modules as mod (mod.key)}
                {const href = $derived(moduleHref(mod.key, mod.name.fr))}
                <li>
                  {#if href}
                    <a {href} class="inline-block rounded-lg border border-glow/40 px-2.5 py-1 text-sm font-medium text-glow transition-colors hover:border-glow hover:bg-glow/10">{mod.name[locale]}</a>
                  {:else}
                    <span class="inline-block rounded-lg border border-line-2 px-2.5 py-1 text-sm text-mist">{mod.name[locale]}</span>
                  {/if}
                </li>
              {/each}
            </ul>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <section id="faq" aria-labelledby="faq-title" class="bg-night-2 py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <div class="max-w-3xl">
        <h2 id="faq-title" class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl">{t.faq}</h2>
        <div class="mt-10"><FaqList items={hub.faq} trackAs="features-q" level="h3" /></div>
      </div>
    </div>
  </section>
 </div>
</Shell>

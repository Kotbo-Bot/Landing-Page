<script lang="ts">
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { COMPARE_ROUTE, TOOLS_ROUTE, homeOf, toolPath } from '$lib/i18n/routes';
  import { TOOLS } from '$lib/tools/data.js';
  import { toolsHubJsonLd } from '$lib/seo/jsonld.js';
  import Seo from '$lib/seo/Seo.svelte';
  import Shell from '$lib/v3/Shell.svelte';
  import AddButton from '$lib/v3/AddButton.svelte';
  import ForumBar from '$lib/articles/ForumBar.svelte';

  const TEXT = {
    fr: {
      title: 'Outils Discord gratuits en ligne : timestamp, permissions, embed, XP | Kotbo',
      description:
        'Outils Discord gratuits sans compte ni inscription : générateur de timestamp dynamique (<t:...:R>), calculateur de permissions bitfield, créateur d’embed et courbe d’XP.',
      forum: 'outils',
      topic: 'utilitaires gratuits pour admins Discord, sans inscription',
      h1: 'Outils Discord gratuits, directement dans ton navigateur',
      lead: 'Pas de compte, pas de pub, aucun traceur : quatre utilitaires rapides pensés pour gagner du temps quand tu gères un serveur Discord.',
      open: 'Ouvrir l’outil',
      compareLink: 'Voir le comparatif Kotbo vs autres bots',
      demo: 'Tester la démo du dashboard',
      finalTitle: 'Envie d’avoir tout ça directement dans ton serveur ?',
      finalBody: 'Kotbo intègre ces fonctions dans un dashboard gratuit, sans demander la permission Administrateur.',
      pricing: 'Voir les tarifs',
    },
    en: {
      title: 'Free online Discord tools: timestamp, permissions, embed, XP | Kotbo',
      description:
        'Free Discord utilities with no sign-up: dynamic timestamp generator (<t:...:R>), 64-bit permissions calculator, live embed builder and XP rank card calculator.',
      forum: 'tools',
      topic: 'free utilities for Discord server admins, no sign-up required',
      h1: 'Free Discord tools, running locally in your browser',
      lead: 'No account, no ads, zero trackers: four fast utilities built to save time while running a Discord community.',
      open: 'Open tool',
      compareLink: 'Compare Kotbo with other bots',
      demo: 'Try the dashboard demo',
      finalTitle: 'Want these workflows built into your server?',
      finalBody: 'Kotbo includes embed builders, level cards and granular permissions inside a free web dashboard.',
      pricing: 'See pricing',
    },
  };

  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);
</script>

<Seo title={t.title} description={t.description} path={TOOLS_ROUTE[locale]} jsonLd={toolsHubJsonLd(locale)} />

<Shell>
  <div class="tafac-ui bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-glow)_11%,transparent),transparent_26rem)]">
    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <ForumBar forum={{ name: t.forum, href: `${base}${TOOLS_ROUTE[locale]}`, topic: t.topic }} />
    </div>

    <header class="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:pt-16">
      <div class="max-w-4xl">
        <h1 class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">{t.h1}</h1>
        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">{t.lead}</p>
        <div class="mt-8 flex flex-wrap items-center gap-5">
          <a href="/demo/" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.demo}</a>
          <a href="{base}{COMPARE_ROUTE[locale]}" class="inline-flex min-h-11 items-center font-semibold text-fog underline decoration-fog/30 underline-offset-4 hover:text-ink hover:decoration-ink">{t.compareLink}</a>
        </div>
      </div>
    </header>

    <section aria-label={t.h1} class="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:pb-28 lg:pt-20">
      <ul class="grid gap-5 md:grid-cols-2">
        {#each TOOLS as tool (tool.key)}
          {const text = $derived(tool.text[locale])}
          <li class="flex">
            <a
              href="{base}{toolPath(tool.slug, locale)}"
              style="--accent: {tool.accent}"
              class="tf-card group flex w-full flex-col p-6 hover:border-[color-mix(in_srgb,var(--accent)_55%,transparent)]"
            >
              <span aria-hidden="true" class="mb-4 block h-1.5 w-10 rounded-full bg-[var(--accent)]"></span>
              <h2 class="font-display text-2xl font-extrabold tracking-tight text-ink">{text.name}</h2>
              <p class="mt-2.5 flex-1 leading-relaxed text-fog">{text.description}</p>
              <span class="mt-5 font-semibold text-glow group-hover:underline">{t.open} →</span>
            </a>
          </li>
        {/each}
      </ul>
    </section>

    <section aria-labelledby="final-title" class="border-t border-line bg-night-2 py-20 sm:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="final-title" class="max-w-3xl text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">{t.finalTitle}</h2>
        <p class="mt-5 max-w-xl text-lg leading-relaxed text-mist">{t.finalBody}</p>
        <div class="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <AddButton content="tools-hub-final" size="lg" />
          <a href="{base}{homeOf(locale)}#prix" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.pricing}</a>
        </div>
      </div>
    </section>
  </div>
</Shell>

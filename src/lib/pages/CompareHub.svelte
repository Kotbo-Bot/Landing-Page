<script lang="ts">
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { COMPARE_ROUTE, FEATURES_ROUTE, alternativePath, homeOf } from '$lib/i18n/routes';
  import { ALTERNATIVES, COMPARE_FAQ, COMPARE_MATRIX } from '$lib/comparisons/data.js';
  import { compareHubJsonLd } from '$lib/seo/jsonld.js';
  import { MODULE_COUNT } from '$lib/v3/modules';
  import Seo from '$lib/seo/Seo.svelte';
  import Shell from '$lib/v3/Shell.svelte';
  import AddButton from '$lib/v3/AddButton.svelte';
  import FaqList from '$lib/v3/FaqList.svelte';
  import ForumBar from '$lib/articles/ForumBar.svelte';

  const TEXT = {
    fr: {
      title: 'Comparatif des bots Discord : Kotbo vs MEE6, DraftBot, Dyno, Carl-bot | Kotbo',
      description:
        'Comparatif détaillé des bots Discord : modération, anti-raid, doubles comptes, tickets, niveaux, gestion du staff et prix. Quand choisir Kotbo ou garder un autre bot.',
      forum: 'comparatif',
      topic: 'Kotbo face aux autres bots Discord, ligne par ligne',
      h1: 'Comparatif des bots Discord : ce que tu as vraiment dans chacun',
      lead: `Plutôt que d’empiler quatre bots payants et un tableur, compare ligne par ligne ce que couvrent Kotbo (${MODULE_COUNT} modules), MEE6, DraftBot, Dyno, Carl-bot, Ticket Tool et RaidProtect.`,
      tldrLabel: 'En bref',
      tldr: 'Kotbo regroupe gratuitement modération, AutoMod, Shield anti-raid, détection de doubles comptes, logs, tickets (avec formulaire web) et niveaux (avec import MEE6/DraftBot). L’offre Plus à 5 € HT/mois (2,50 € HT/mois à l’année) ajoute la gestion du staff, AegisAI, le site web et le serveur MCP.',
      demo: 'Tester la démo du dashboard',
      featuresLink: 'Voir toutes les fonctionnalités',
      matrixTitle: 'Tableau comparatif',
      matrixNote: 'Tarifs concurrents relevés sur leurs pages publiques en septembre 2026, donnés en ordre de grandeur approximatif (« ≈ »).',
      altsTitle: 'Guides de comparaison détaillés',
      altsLead: 'Chaque fiche compare Kotbo face à un bot précis, détaille comment migrer sans perte et indique honnêtement quand garder l’autre bot.',
      compareCta: 'Lire le comparatif',
      faq: 'Questions fréquentes',
      finalTitle: 'Remplace ta pile de bots en cinq minutes',
      finalBody: 'Gratuit sans limite de durée sur l’essentiel. Aucune permission Administrateur demandée.',
      pricing: 'Voir les tarifs',
    },
    en: {
      title: 'Discord bot comparison: Kotbo vs MEE6, DraftBot, Dyno, Carl-bot | Kotbo',
      description:
        'Detailed Discord bot comparison: moderation, anti-raid, alt detection, tickets, levels, staff management and pricing. When to pick Kotbo or keep another bot.',
      forum: 'compare',
      topic: 'Kotbo compared with other Discord bots, feature by feature',
      h1: 'Discord bot comparison: what each bot actually includes',
      lead: `Instead of stacking four paid bots and a spreadsheet, compare Kotbo (${MODULE_COUNT} modules) side by side with MEE6, DraftBot, Dyno, Carl-bot, Ticket Tool and RaidProtect.`,
      tldrLabel: 'In short',
      tldr: 'Kotbo covers moderation, AutoMod, Shield anti-raid, alt detection, logs, tickets (with web form) and levels (with MEE6/DraftBot import) for free. The Plus plan at €5/month excl. VAT (€2.50/month billed yearly) adds staff management, AegisAI, community site and MCP server.',
      demo: 'Try the dashboard demo',
      featuresLink: 'See all features',
      matrixTitle: 'Comparison matrix',
      matrixNote: 'Competitor prices gathered from public pages in September 2026 as approximate orders of magnitude (“≈”).',
      altsTitle: 'Detailed bot comparisons',
      altsLead: 'Each page compares Kotbo against a specific bot, walks through migration steps, and explains when keeping the other bot makes sense.',
      compareCta: 'Read comparison',
      faq: 'Frequently asked questions',
      finalTitle: 'Replace your bot stack in five minutes',
      finalBody: 'Free forever for core modules. No Administrator permission required.',
      pricing: 'See pricing',
    },
  };

  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);
  const matrix = $derived(COMPARE_MATRIX[locale]);
  const faq = $derived(COMPARE_FAQ[locale]);
</script>

<Seo title={t.title} description={t.description} path={COMPARE_ROUTE[locale]} jsonLd={compareHubJsonLd(locale)} />

<Shell>
  <div class="tafac-ui bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-glow)_11%,transparent),transparent_26rem)]">
    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <ForumBar forum={{ name: t.forum, href: `${base}${COMPARE_ROUTE[locale]}`, topic: t.topic }} />
    </div>

    <header class="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:pt-16">
      <div class="max-w-4xl">
        <h1 class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">{t.h1}</h1>
        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">{t.lead}</p>
        <div class="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <AddButton content="compare-hub" size="lg" />
          <a href="/demo/" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.demo}</a>
          <a href="{base}{FEATURES_ROUTE[locale]}" class="inline-flex min-h-11 items-center font-semibold text-fog underline decoration-fog/30 underline-offset-4 hover:text-ink hover:decoration-ink">{t.featuresLink}</a>
        </div>
        <aside aria-label={t.tldrLabel} class="mt-10 max-w-3xl rounded-2xl border border-line-2 bg-night-2 p-5 sm:p-6">
          <p class="text-xs font-semibold uppercase tracking-wider text-glow">{t.tldrLabel}</p>
          <p class="mt-2 leading-relaxed text-ink">{t.tldr}</p>
        </aside>
      </div>
    </header>

    <section aria-labelledby="matrix-title" class="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:pb-24 lg:pt-24">
      <h2 id="matrix-title" class="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.matrixTitle}</h2>
      <div class="mt-8 overflow-x-auto rounded-2xl border border-line-2 bg-night-2">
        <table class="w-full min-w-[56rem] border-collapse text-left text-sm">
          <thead>
            <tr class="border-b border-line-2 text-xs font-semibold uppercase tracking-wider text-fog">
              {#each matrix.headers as header, idx (header)}
                <th scope="col" class="px-4 py-3.5 {idx === 1 ? 'bg-[#4f46e5]/15 text-glow' : ''}">{header}</th>
              {/each}
            </tr>
          </thead>
          <tbody class="divide-y divide-line">
            {#each matrix.rows as row, rIdx (rIdx)}
              <tr>
                {#each row as cell, cIdx (cIdx)}
                  {#if cIdx === 0}
                    <th scope="row" class="px-4 py-3 font-semibold text-ink">{cell}</th>
                  {:else}
                    <td class="px-4 py-3 {cIdx === 1 ? 'bg-[#4f46e5]/10 font-medium text-ink' : 'text-mist'}">{cell}</td>
                  {/if}
                {/each}
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
      <p class="mt-4 text-xs text-fog">{t.matrixNote}</p>
    </section>

    <section aria-labelledby="alts-title" class="border-t border-line py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6">
        <div class="max-w-3xl">
          <h2 id="alts-title" class="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.altsTitle}</h2>
          <p class="mt-3 text-lg leading-relaxed text-mist">{t.altsLead}</p>
        </div>
        <ul class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {#each ALTERNATIVES as alt (alt.slug)}
            {const text = $derived(alt.text[locale])}
            <li class="flex">
              <a
                href="{base}{alternativePath(alt.slug, locale)}"
                style="--accent: {alt.accent}"
                class="tf-card group flex w-full flex-col p-6 hover:border-[color-mix(in_srgb,var(--accent)_55%,transparent)]"
              >
                <div class="flex items-center gap-3">
                  {#if alt.icon}
                    <img src="{base}{alt.icon}" alt="" width="36" height="36" class="h-9 w-9 rounded-full bg-night-3" />
                  {:else}
                    <span aria-hidden="true" class="grid h-9 w-9 place-items-center rounded-full bg-night-3 text-xs font-bold text-ink">{alt.competitor.slice(0, 2).toUpperCase()}</span>
                  {/if}
                  <span class="font-display text-xl font-extrabold text-ink">Kotbo vs {alt.competitor}</span>
                </div>
                <p class="mt-3 flex-1 text-sm leading-relaxed text-fog">{text.description}</p>
                <span class="mt-5 font-semibold text-glow group-hover:underline">{t.compareCta} →</span>
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </section>

    <section id="faq" aria-labelledby="faq-title" class="bg-night-2 py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6">
        <div class="max-w-3xl">
          <h2 id="faq-title" class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl">{t.faq}</h2>
          <div class="mt-10"><FaqList items={faq} trackAs="compare-q" level="h3" /></div>
        </div>
      </div>
    </section>

    <section aria-labelledby="final-title" class="border-t border-line bg-night py-20 sm:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="final-title" class="max-w-3xl text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">{t.finalTitle}</h2>
        <p class="mt-5 max-w-xl text-lg leading-relaxed text-mist">{t.finalBody}</p>
        <div class="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <AddButton content="compare-final" size="lg" />
          <a href="{base}{homeOf(locale)}#prix" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.pricing}</a>
        </div>
      </div>
    </section>
  </div>
</Shell>

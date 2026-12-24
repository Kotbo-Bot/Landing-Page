<script lang="ts">
  import { fromAction } from 'svelte/attachments';
  /**
   * Le prix, en une phrase : Kotbo est gratuit, l'offre complète a un seul
   * prix, quelle que soit la taille du serveur. Le sélecteur ne change que la
   * périodicité.
   *
   * Montants en centimes, recopiés de `PLAN_REGISTRY` (offre `PLUS`, comme
   * `seo/jsonld.js` et `static/llms.txt` : les modifier ensemble).
   */
  import { getLocale } from '$lib/i18n/state.svelte';
  import { trackOnView, track } from '$lib/funnel';
  import { REFERRAL_DISCOUNT_PERCENT, TRIAL_DAYS } from '$lib/product';
  import AddButton from './AddButton.svelte';
  import ChannelHeader from './ChannelHeader.svelte';

  const PLUS = { name: 'Plus', month: 500, year: 3_000 };

  const TEXT = {
    fr: {
      title: 'Gratuit pour démarrer, un seul prix pour tout le reste',
      sentenceA: 'Kotbo est gratuit. L’offre complète coûte',
      sentenceB: 'par mois, quelle que soit la taille de ton serveur',
      billing: 'Facturation',
      monthly: 'Au mois',
      yearly: 'À l’année',
      yearlyHint: '-50 %',
      billedYearly: (n: string) => `Facturé ${n} par an`,
      noCommit: 'Sans engagement, résiliable quand tu veux',
      plan: 'Offre',
      trial: `Avec un code de parrainage, ${TRIAL_DAYS} jours offerts puis -${REFERRAL_DISCOUNT_PERCENT} % sur ta première facture. Sans abonnement, ton serveur reste en gratuit`,
      free: 'Gratuit, sans limite de durée : modération, AutoMod et anti-raid, logs, accueil, tickets, niveaux, giveaways, stats, alertes YouTube et Twitch',
      included:
        'L’offre complète ajoute ce qu’aucun bot gratuit ne fait : toute la gestion du staff, l’IA de modération, le site de ta communauté, saisons, clans, économie et RPG, le serveur MCP, le cross-serveur, et les modules qui sortiront après. Aucun module en option',
      ht: 'Prix HT',
      compare: 'Ce que Plus ajoute au gratuit',
      feature: 'Fonctionnalité',
      freeCol: 'Gratuit',
      yes: 'Inclus',
      no: 'Non inclus',
      // [libellé, gratuit (true, false ou une précision), Plus]
      rows: [
        ['Modération, AutoMod, anti-raid et vérification', true, true],
        ['Logs du serveur', true, true],
        ['Accueil, rôles-réactions, règlement, auto-réponses', true, true],
        ['Tickets, niveaux, giveaways, événements, suggestions', true, true],
        ['Alertes YouTube et Twitch, workflows', true, true],
        ['Annuaire du staff', true, true],
        ['Statistiques', '7 derniers jours, onglets principaux', 'Tout l’historique, tous les onglets'],
        ['Gestion du staff : recrutement, évaluations, absences, planning, tutorat', false, true],
        ['IA de modération (toxicité, climat du serveur)', false, true],
        ['Site de ta communauté', false, true],
        ['Saisons, clans, économie et RPG', false, true],
        ['Serveur MCP et cross-serveur', false, true],
        ['Nom et avatar du bot à ton image', false, true],
        ['Modules qui sortiront après', false, true],
      ] as [string, boolean | string, boolean | string][],
      euro: (cents: number) =>
        `${(cents / 100).toLocaleString('fr-FR', { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })} €`,
    },
    en: {
      title: 'Free to start, one price for everything else',
      sentenceA: 'Kotbo is free. The full plan costs',
      sentenceB: 'a month, whatever the size of your server',
      billing: 'Billing',
      monthly: 'Monthly',
      yearly: 'Yearly',
      yearlyHint: '-50%',
      billedYearly: (n: string) => `Billed ${n} a year`,
      noCommit: 'No commitment, cancel whenever',
      plan: 'Plan',
      trial: `With a referral code, ${TRIAL_DAYS} days free then ${REFERRAL_DISCOUNT_PERCENT}% off your first invoice. Without a subscription, your server stays on free`,
      free: 'Free, forever: moderation, AutoMod and anti-raid, logs, welcome, tickets, levels, giveaways, stats, YouTube and Twitch alerts',
      included:
        'The full plan adds what no free bot does: full staff management, AI moderation, your community website, seasons, clans, economy and RPG, the MCP server, cross-server, and every module that ships later. No add-ons',
      ht: 'Prices excl. VAT',
      compare: 'What Plus adds to free',
      feature: 'Feature',
      freeCol: 'Free',
      yes: 'Included',
      no: 'Not included',
      rows: [
        ['Moderation, AutoMod, anti-raid and verification', true, true],
        ['Server logs', true, true],
        ['Welcome, reaction roles, rules, auto-responses', true, true],
        ['Tickets, levels, giveaways, events, suggestions', true, true],
        ['YouTube and Twitch alerts, workflows', true, true],
        ['Staff directory', true, true],
        ['Stats', 'Last 7 days, main tabs', 'Full history, every tab'],
        ['Staff management: recruitment, reviews, absences, schedule, mentoring', false, true],
        ['AI moderation (toxicity, server mood)', false, true],
        ['Your community website', false, true],
        ['Seasons, clans, economy and RPG', false, true],
        ['MCP server and cross-server', false, true],
        ['Bot name and avatar of your own', false, true],
        ['Modules that ship later', false, true],
      ] as [string, boolean | string, boolean | string][],
      euro: (cents: number) =>
        `€${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })}`,
    },
  };

  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);

  let yearly = $state(true);
  let touched = false;
  const monthCents = $derived(yearly ? Math.round(PLUS.year / 12) : PLUS.month);

  function setYearly(value: boolean) {
    yearly = value;
    if (touched) return;
    touched = true;
    track('playground_started', { content: 'pricing' });
  }
</script>

<section id="prix" aria-labelledby="price-title" {@attach fromAction(trackOnView, () => 'pricing_viewed' as const)} class="mobile-sheet bg-night pb-16 sm:pb-20 lg:pb-32">
  <div class="sticky top-[6.25rem] z-20 rounded-t-[1.5rem] bg-night lg:static lg:rounded-none">
    <div class="mx-auto max-w-7xl px-4 sm:px-6"><ChannelHeader id="prix" /></div>
  </div>
  <div class="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-14 lg:pt-20">
    <div class="max-w-4xl">
      <h2 id="price-title" class="text-balance text-base font-semibold text-mist sm:text-lg">{t.title}</h2>

      <p class="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] text-fog sm:mt-6 sm:text-6xl">
        {t.sentenceA}
        <span class="whitespace-nowrap text-ink tabular-nums">{t.euro(monthCents)}</span>
        {t.sentenceB}
      </p>

      <div class="mt-6 flex flex-col gap-4 border-t border-line pt-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pt-8">
        <div role="group" aria-label={t.billing} class="inline-grid w-fit grid-cols-2 rounded-full border border-line-2 bg-night-2 p-1 text-sm font-semibold">
          <button type="button" aria-pressed={!yearly} onclick={() => setYearly(false)} class="min-h-10 rounded-full px-4 transition-colors {!yearly ? 'bg-ink text-night' : 'text-fog hover:text-ink'}">{t.monthly}</button>
          <button type="button" aria-pressed={yearly} onclick={() => setYearly(true)} class="min-h-10 rounded-full px-4 transition-colors {yearly ? 'bg-ink text-night' : 'text-fog hover:text-ink'}">
            {t.yearly} <span class="ml-1 {yearly ? 'text-[#15803d] in-data-[theme=light]:text-[#4ade80]' : 'text-ok'}">{t.yearlyHint}</span>
          </button>
        </div>
        <p class="text-sm text-fog">
          {t.plan} <span class="font-semibold text-ink">{PLUS.name}</span> · {yearly ? t.billedYearly(t.euro(PLUS.year)) : t.noCommit} · {t.ht}
        </p>
      </div>

      <div class="mt-6 grid gap-3 text-sm leading-relaxed sm:mt-8 sm:grid-cols-2 sm:gap-8 sm:text-base">
        <p class="font-semibold text-ink">{t.free}</p>
        <p class="text-mist">{t.included}</p>
      </div>

      {#snippet cell(value: boolean | string)}
        {#if typeof value === 'string'}
          <span class="text-xs font-medium text-mist sm:text-sm">{value}</span>
        {:else if value}
          <span class="mx-auto grid h-6 w-6 place-items-center rounded-full bg-ok/15 text-ok">
            <svg role="img" aria-label={t.yes} viewBox="0 0 24 24" class="h-3.5 w-3.5"><path fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7" /></svg>
          </span>
        {:else}
          <span class="text-fog/45" aria-label={t.no}>—</span>
        {/if}
      {/snippet}

      <h3 class="mt-10 text-base font-bold text-ink sm:mt-14 sm:text-lg">{t.compare}</h3>
      <table class="mt-3 w-full max-w-3xl border-collapse text-left">
        <thead>
          <tr class="border-b border-line-2 text-xs text-fog sm:text-sm">
            <th scope="col" class="py-3 pr-3 font-semibold sm:pr-4">{t.feature}</th>
            <th scope="col" class="w-16 py-3 text-center font-semibold sm:w-36">{t.freeCol}</th>
            <th scope="col" class="w-20 py-3 text-center font-bold text-glow sm:w-36">{PLUS.name}</th>
          </tr>
        </thead>
        <tbody>
          {#each t.rows as [label, free, plus] (label)}
            <tr class="border-b border-line">
              <th scope="row" class="py-3 pr-3 text-xs font-normal text-mist sm:pr-4 sm:text-sm">{label}</th>
              <td class="py-3 text-center">{@render cell(free)}</td>
              <td class="py-3 text-center">{@render cell(plus)}</td>
            </tr>
          {/each}
        </tbody>
      </table>

      <div class="mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:items-center">
        <AddButton content="pricing" size="lg" />
        <p class="max-w-sm text-xs text-fog sm:text-sm">{t.trial}</p>
      </div>
    </div>
  </div>
</section>

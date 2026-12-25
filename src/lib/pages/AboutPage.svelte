<script lang="ts">
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { ABOUT_ROUTE, COMPARE_ROUTE, FEATURES_ROUTE, TOOLS_ROUTE, homeOf } from '$lib/i18n/routes';
  import { CONTACT_EMAIL, DISCORD_URL, DOCS_URL, TOPGG_URL } from '$lib/product';
  import { aboutJsonLd } from '$lib/seo/jsonld.js';
  import { MODULE_COUNT } from '$lib/v3/modules';
  import Seo from '$lib/seo/Seo.svelte';
  import Shell from '$lib/v3/Shell.svelte';
  import AddButton from '$lib/v3/AddButton.svelte';
  import ForumBar from '$lib/articles/ForumBar.svelte';

  const TEXT = {
    fr: {
      title: 'À propos de Kotbo : équipe, hébergement UE et principes | Kotbo',
      description:
        'Découvre qui développe Kotbo : conçu en France par Elouan Passereau (Klaynight), Nathan Rontey et Victor Godart, hébergé en Union européenne, conforme RGPD et sans traceur.',
      forum: 'a-propos',
      topic: 'l’équipe, l’hébergement européen et nos choix techniques',
      h1: 'À propos de Kotbo',
      lead: `Kotbo est un bot Discord français et un dashboard web de ${MODULE_COUNT} modules, conçu pour permettre aux fondateurs et aux équipes de modération de gérer leur communauté sans empiler cinq abonnements.`,
      teamTitle: 'L’équipe derrière Kotbo',
      teamBody:
        'Kotbo est conçu et développé en France par Elouan Passereau (Klaynight), Nathan Rontey et Victor Godart, exploité par Nathan Rontey EI (Bordeaux, France). Le support sur Discord est assuré directement par ceux qui écrivent le code.',
      founderRole: 'Co-fondateur',
      leadDevRole: 'Lead dev et co-fondateur',
      principlesTitle: 'Nos engagements produit',
      principles: [
        {
          title: 'Gratuit sans limite de durée sur l’essentiel',
          body: 'La sécurité (AutoMod, Shield anti-raid, doubles comptes, vérification), les logs, les tickets, l’accueil, les niveaux et les giveaways restent gratuits.',
        },
        {
          title: 'Aucune permission Administrateur demandée',
          body: 'À l’invitation sur Discord, chaque permission est listée une par une selon les modules que tu utilises.',
        },
        {
          title: 'Hébergement en Union européenne et RGPD',
          body: 'La base de données et l’infrastructure applicative tournent en Allemagne (Contabo GmbH), avec un accord de sous-traitance (DPA) public.',
        },
        {
          title: 'Zéro traceur sur le site vitrine',
          body: 'Aucun cookie publicitaire, aucun script analytique tiers : le site reste dans l’exemption stricte de consentement de la CNIL.',
        },
      ],
      linksTitle: 'Liens officiels',
      docs: 'Documentation officielle',
      github: 'Dépôt GitHub Kotbo-Bot/Kotbo',
      topgg: 'Fiche Top.gg',
      aegis: 'AegisAI (modération IA)',
      discord: 'Serveur Discord d’aide',
      compare: 'Comparatif & alternatives',
      tools: 'Outils gratuits Discord',
      features: `Catalogue des ${MODULE_COUNT} modules`,
      finalTitle: 'Essaie Kotbo sur ton serveur',
      finalBody: 'Gratuit pour démarrer, sans carte bancaire et sans limite de durée.',
      pricing: 'Voir les tarifs',
    },
    en: {
      title: 'About Kotbo: team, EU hosting and product principles | Kotbo',
      description:
        'Meet the team behind Kotbo: built in France by Elouan Passereau (Klaynight), Nathan Rontey and Victor Godart, hosted in the European Union, GDPR compliant with zero site trackers.',
      forum: 'about',
      topic: 'the team, European hosting and product principles',
      h1: 'About Kotbo',
      lead: `Kotbo is a French-built Discord bot and ${MODULE_COUNT}-module web dashboard designed for community owners and moderation teams who want one reliable tool instead of five separate subscriptions.`,
      teamTitle: 'The team behind Kotbo',
      teamBody:
        'Kotbo is designed and built in France by Elouan Passereau (Klaynight), Nathan Rontey and Victor Godart, operated by Nathan Rontey EI (Bordeaux, France). Support on our Discord server is handled directly by the developers.',
      founderRole: 'Co-founder',
      leadDevRole: 'Lead developer and co-founder',
      principlesTitle: 'Our product commitments',
      principles: [
        {
          title: 'Free forever for core essentials',
          body: 'Security (AutoMod, Shield anti-raid, alt detection, verification), logs, tickets, welcome, leveling and giveaways stay free with no time limit.',
        },
        {
          title: 'Never asks for Administrator',
          body: 'Discord’s consent screen lists each permission individually according to the bot’s modules.',
        },
        {
          title: 'Hosted in the European Union & GDPR',
          body: 'Database and application infrastructure run in Germany (Contabo GmbH), backed by a public Data Processing Agreement (DPA).',
        },
        {
          title: 'Zero third-party trackers on this site',
          body: 'No ad cookies and no third-party analytics scripts: kotbo.fr operates strictly without tracking cookies.',
        },
      ],
      linksTitle: 'Official links',
      docs: 'Official documentation',
      github: 'GitHub repository Kotbo-Bot/Kotbo',
      topgg: 'Top.gg listing',
      aegis: 'AegisAI (AI moderation)',
      discord: 'Discord support server',
      compare: 'Comparison & alternatives',
      tools: 'Free Discord tools',
      features: `All ${MODULE_COUNT} modules`,
      finalTitle: 'Try Kotbo on your server',
      finalBody: 'Free to start, no credit card and no time limit.',
      pricing: 'See pricing',
    },
  };

  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);
</script>

<Seo title={t.title} description={t.description} path={ABOUT_ROUTE[locale]} jsonLd={aboutJsonLd(locale)} />

<Shell>
  <div class="tafac-ui bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-glow)_11%,transparent),transparent_26rem)]">
    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <ForumBar forum={{ name: t.forum, href: `${base}${ABOUT_ROUTE[locale]}`, topic: t.topic }} />
    </div>

    <header class="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:pt-16">
      <div class="max-w-4xl">
        <h1 class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">{t.h1}</h1>
        <p class="mt-6 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">{t.lead}</p>
      </div>
    </header>

    <div class="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:pb-28 lg:pt-20">
      <div class="max-w-3xl space-y-16">
        <section aria-labelledby="team-title">
          <h2 id="team-title" class="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.teamTitle}</h2>
          <p class="mt-4 text-lg leading-relaxed text-mist">{t.teamBody}</p>
          <div class="mt-6 grid gap-4 sm:grid-cols-3">
            <div class="tf-card p-5">
              <p class="font-display text-lg font-bold text-ink">Elouan Passereau (Klaynight)</p>
              <p class="mt-0.5 text-sm text-fog">{t.founderRole}</p>
              <a href="https://klaynight.fr/" target="_blank" rel="noopener noreferrer" class="mt-1 inline-block text-sm font-semibold text-glow underline decoration-glow/30 underline-offset-4 hover:decoration-glow">klaynight.fr</a>
            </div>
            <div class="tf-card p-5">
              <p class="font-display text-lg font-bold text-ink">Nathan Rontey</p>
              <p class="mt-0.5 text-sm text-fog">{t.founderRole}</p>
              <a href="https://nathaan.me/" target="_blank" rel="noopener noreferrer" class="mt-1 inline-block text-sm font-semibold text-glow underline decoration-glow/30 underline-offset-4 hover:decoration-glow">nathaan.me</a>
            </div>
            <div class="tf-card p-5">
              <p class="font-display text-lg font-bold text-ink">Victor Godart</p>
              <p class="mt-0.5 text-sm text-fog">{t.leadDevRole}</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="principles-title">
          <h2 id="principles-title" class="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.principlesTitle}</h2>
          <ul class="mt-6 grid gap-4 sm:grid-cols-2">
            {#each t.principles as item (item.title)}
              <li class="tf-card p-5">
                <h3 class="font-display text-lg font-bold text-ink">{item.title}</h3>
                <p class="mt-1.5 leading-relaxed text-fog">{item.body}</p>
              </li>
            {/each}
          </ul>
        </section>

        <section aria-labelledby="links-title">
          <h2 id="links-title" class="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t.linksTitle}</h2>
          <ul class="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            <li><a href="{base}{FEATURES_ROUTE[locale]}" class="font-semibold text-glow underline underline-offset-4">{t.features}</a></li>
            <li><a href="{base}{COMPARE_ROUTE[locale]}" class="font-semibold text-glow underline underline-offset-4">{t.compare}</a></li>
            <li><a href="{base}{TOOLS_ROUTE[locale]}" class="font-semibold text-glow underline underline-offset-4">{t.tools}</a></li>
            <li><a href={DOCS_URL} target="_blank" rel="noopener noreferrer" class="font-semibold text-ink underline underline-offset-4">{t.docs}</a></li>
            <li><a href="https://github.com/Kotbo-Bot/Kotbo" target="_blank" rel="noopener noreferrer" class="font-semibold text-ink underline underline-offset-4">{t.github}</a></li>
            <li><a href={TOPGG_URL} target="_blank" rel="noopener noreferrer" class="font-semibold text-ink underline underline-offset-4">{t.topgg}</a></li>
            <li><a href="https://aegisai.kotbo.fr" target="_blank" rel="noopener noreferrer" class="font-semibold text-ink underline underline-offset-4">{t.aegis}</a></li>
            <li><a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" class="font-semibold text-ink underline underline-offset-4">{t.discord}</a></li>
            <li><a href="mailto:{CONTACT_EMAIL}" class="font-semibold text-ink underline underline-offset-4">{CONTACT_EMAIL}</a></li>
          </ul>
        </section>
      </div>
    </div>

    <section aria-labelledby="final-title" class="border-t border-line bg-night-2 py-20 sm:py-28">
      <div class="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="final-title" class="max-w-3xl text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">{t.finalTitle}</h2>
        <p class="mt-5 max-w-xl text-lg leading-relaxed text-mist">{t.finalBody}</p>
        <div class="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <AddButton content="about-final" size="lg" />
          <a href="{base}{homeOf(locale)}#prix" class="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{t.pricing}</a>
        </div>
      </div>
    </section>
  </div>
</Shell>

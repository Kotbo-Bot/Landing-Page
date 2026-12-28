<script lang="ts">
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { CONTACT_ROUTE } from '$lib/i18n/routes';
  import { CONTACT_EMAIL, DISCORD_URL } from '$lib/product';
  import Seo from '$lib/seo/Seo.svelte';
  import Shell from '$lib/v3/Shell.svelte';
  import ForumBar from '$lib/articles/ForumBar.svelte';

  const PRIVACY_EMAIL = 'privacy@kotbo.fr';

  const TEXT = {
    fr: {
      title: 'Contacter Kotbo : support, facturation et données | Kotbo',
      description: 'Écris à l’équipe Kotbo : aide sur Discord, facturation, partenariats, données personnelles et failles de sécurité.',
      forum: 'contact',
      topic: 'le bon endroit pour chaque demande',
      h1: 'Nous contacter',
      lead: 'Pour le bot ou le dashboard, le serveur Discord est le plus rapide : ce sont les développeurs qui répondent. Le reste se règle par e-mail.',
      discord: { name: 'Aide sur le bot et le dashboard', body: 'Un bug, un réglage, une idée de fonctionnalité.', action: 'Rejoindre le serveur d’aide' },
      mails: [
        { name: 'Facturation et abonnement', body: 'Paiement, facture, résiliation ou rétractation. Indique l’identifiant de ton serveur.', subject: 'Facturation', email: CONTACT_EMAIL },
        { name: 'Partenariat, presse, démo', body: 'Présente ta communauté ou ton média en quelques lignes.', subject: 'Partenariat', email: CONTACT_EMAIL },
        { name: 'Données personnelles', body: 'Accès, rectification, suppression et toute question RGPD.', subject: 'Données personnelles', email: PRIVACY_EMAIL },
        { name: 'Faille de sécurité', body: 'Décris comment la reproduire, et garde-la privée le temps qu’on la corrige.', subject: 'Sécurité', email: CONTACT_EMAIL },
      ],
    },
    en: {
      title: 'Contact Kotbo: support, billing and data requests | Kotbo',
      description: 'Reach the Kotbo team: Discord support, billing, partnerships, personal data and security reports.',
      forum: 'contact',
      topic: 'the right place for each request',
      h1: 'Contact us',
      lead: 'For the bot or the dashboard, our Discord server is the fastest: the developers answer. Everything else goes by email.',
      discord: { name: 'Help with the bot and dashboard', body: 'A bug, a setting, a feature idea.', action: 'Join the support server' },
      mails: [
        { name: 'Billing and subscription', body: 'Payment, invoice, cancellation or withdrawal. Include your server ID.', subject: 'Billing', email: CONTACT_EMAIL },
        { name: 'Partnership, press, demo', body: 'Tell us about your community or outlet in a few lines.', subject: 'Partnership', email: CONTACT_EMAIL },
        { name: 'Personal data', body: 'Access, correction, deletion and any GDPR question.', subject: 'Personal data', email: PRIVACY_EMAIL },
        { name: 'Security issue', body: 'Describe how to reproduce it, and keep it private while we fix it.', subject: 'Security', email: CONTACT_EMAIL },
      ],
    },
  };

  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);
  const action = 'inline-flex min-h-11 items-center font-semibold text-glow underline decoration-glow/30 underline-offset-4 hover:decoration-glow';
</script>

<Seo title={t.title} description={t.description} path={CONTACT_ROUTE[locale]} />

<Shell>
  <div class="mx-auto max-w-7xl px-4 sm:px-6">
    <ForumBar forum={{ name: t.forum, href: `${base}${CONTACT_ROUTE[locale]}`, topic: t.topic }} />
  </div>

  <div class="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:pb-28 lg:pt-16">
    <div class="max-w-3xl">
      <h1 class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">{t.h1}</h1>
      <p class="mt-6 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">{t.lead}</p>

      <ul class="mt-12 divide-y divide-line border-y border-line">
        <li class="py-6">
          <h2 class="font-display text-xl font-bold text-ink">{t.discord.name}</h2>
          <p class="mt-1.5 leading-relaxed text-fog">{t.discord.body}</p>
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" class={action}>{t.discord.action}</a>
        </li>
        {#each t.mails as mail (mail.subject)}
          <li class="py-6">
            <h2 class="font-display text-xl font-bold text-ink">{mail.name}</h2>
            <p class="mt-1.5 leading-relaxed text-fog">{mail.body}</p>
            <a href="mailto:{mail.email}?subject={encodeURIComponent(mail.subject)}" class={action}>{mail.email}</a>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</Shell>

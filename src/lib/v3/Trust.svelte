<script lang="ts">
  /**
   * La confiance, sous forme de conversation : ta co-fondatrice pose les
   * questions qu'on se pose avant d'ajouter un bot de plus, tu réponds.
   *
   * Les quatre peurs viennent des commentaires d'admins sous les tutos de bots
   * (le bot qui nuke le serveur, les données, le support, les niveaux perdus).
   * Chaque réponse est vérifiable : la liste des permissions de l'invitation
   * (`api/hono/routes/public/invite.ts` côté bot, sans Administrateur),
   * l'hébergement et le DPA, l'import des niveaux (voir `faq.js`). La
   * conversation est annoncée fictive.
   *
   * Les serveurs qui utilisent Kotbo sont dans le héros, à côté du bouton.
   */
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { SITE_URL } from '$lib/product';
  import {
    ChannelHeader as DiscordChannelHeader,
    DiscordUI,
    MessageList,
    type MessageAuthor,
    type MessageView,
  } from '@arcscord/discord-ui-svelte';
  import ChannelHeader from './ChannelHeader.svelte';
  import { channelOf } from './channels';

  type Line = { who: 'ines' | 'you'; text: string; link?: { href: string; label: string } };

  const TEXT = {
    fr: {
      title: 'Ta co-fonda va te poser ces questions. Voilà quoi répondre',
      ines: 'Inès',
      inesRole: 'co-fonda',
      you: 'toi',
      today: (m: number) => `Aujourd’hui à 21:${String(14 + m).padStart(2, '0')}`,
      fictiveLong: 'Conversation fictive entre toi et ta co-fondatrice, Inès.',
      lines: [
        { who: 'ines', text: 'attends avant d’ajouter un énième bot. il demande les droits admin ?' },
        { who: 'you', text: 'non. discord affiche chaque permission une par une et y’a pas la case administrateur. chaque perm sert un module' },
        { who: 'ines', text: 'et nos données elles partent où' },
        { who: 'you', text: 'hébergées en UE, RGPD, ils ont un accord de sous-traitance. et leur site pose aucun traceur', link: { href: '/dpa', label: 'le DPA' } },
        { who: 'ines', text: 'si ça bug on parle à qui ? encore un support en anglais qui répond dans 3 jours ?' },
        { who: 'you', text: 'non, c’est l’équipe qui code le bot, en français, sur leur discord' },
        { who: 'ines', text: 'dernier truc. les membres perdent leurs niveaux mee6 ?' },
        { who: 'you', text: 'non on importe le classement. et la courbe d’xp peut être calée sur celle de mee6, les paliers bougent pas' },
        { who: 'ines', text: 'ok vas-y ajoute-le' },
      ] as Line[],
    },
    en: {
      title: 'Your co-founder will ask you these. Here’s what to answer',
      ines: 'Inès',
      inesRole: 'co-founder',
      you: 'you',
      today: (m: number) => `Today at 9:${String(14 + m).padStart(2, '0')} PM`,
      fictiveLong: 'Fictional conversation between you and your co-founder, Inès.',
      lines: [
        { who: 'ines', text: 'wait before we add yet another bot. does it ask for admin?' },
        { who: 'you', text: 'no. discord lists every permission one by one and there’s no administrator box. each perm powers a module' },
        { who: 'ines', text: 'and where does our data go' },
        { who: 'you', text: 'hosted in the EU, GDPR, they have a data processing agreement. and their site runs zero trackers', link: { href: '/dpa', label: 'the DPA' } },
        { who: 'ines', text: 'if it breaks who do we talk to? another english support that answers in 3 days?' },
        { who: 'you', text: 'nah, it’s the team that builds the bot, on their discord' },
        { who: 'ines', text: 'last thing. do members lose their mee6 levels?' },
        { who: 'you', text: 'no we import the leaderboard. and the xp curve can match mee6’s so the tiers don’t move' },
        { who: 'ines', text: 'ok go add it' },
      ] as Line[],
    },
  };

  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);
  const meta = $derived(channelOf(locale, 'confiance'));

  const REFERENCE_TIME = '2026-06-13T22:00:00+02:00';
  const messageTime = (index: number) => {
    const totalMinutes = 21 * 60 + 14 + Math.floor(index / 2);
    const hh = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
    const mm = String(totalMinutes % 60).padStart(2, '0');
    return `2026-06-13T${hh}:${mm}:00+02:00`;
  };

  const inesAuthor: MessageAuthor = $derived({
    id: 'ines',
    displayName: t.ines,
    avatarUrl: `${base}/avatars/ines.jpg`,
    color: '#f9a8d4',
    tag: { text: t.inesRole },
  });

  const youAuthor: MessageAuthor = $derived({
    id: 'you',
    displayName: t.you,
    avatarUrl: `${base}/avatars/you.jpg`,
    color: '#a5b4fc',
  });

  const messages: MessageView[] = $derived(
    t.lines.map((line, i) => ({
      id: `trust-${i}`,
      author: line.who === 'ines' ? inesAuthor : youAuthor,
      timestamp: messageTime(i),
      body: line.link
        ? { kind: 'markdown', content: `${line.text} · [${line.link.label}](${SITE_URL}${line.link.href})` }
        : { kind: 'text', content: line.text },
    })),
  );
</script>

<section id="confiance" aria-labelledby="trust-title" class="mobile-sheet relative bg-night pb-16 sm:pb-24 lg:pb-32">
  <div class="sticky top-[6.25rem] z-20 rounded-t-[1.5rem] bg-night lg:static lg:rounded-none">
    <div class="mx-auto max-w-7xl px-4 sm:px-6"><ChannelHeader id="confiance" /></div>
  </div>
  <div class="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-14 lg:pt-20">
    <h2 id="trust-title" class="max-w-3xl font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-balance text-ink sm:text-5xl">{t.title}</h2>

    <div class="mt-12 max-w-3xl">
      <figure aria-labelledby="trust-fict">
        <figcaption id="trust-fict" class="sr-only">{t.fictiveLong}</figcaption>
        <DiscordUI
          theme="ash"
          locale={locale === 'fr' ? 'fr-FR' : 'en-US'}
          timeZone="Europe/Zurich"
          referenceTime={REFERENCE_TIME}
          class="stay-dark overflow-hidden rounded-3xl"
        >
          <DiscordChannelHeader name={meta.name} topic={meta.topic} />
          <div class="pb-3">
            <MessageList {messages} showDateSeparators={false} />
          </div>
        </DiscordUI>
      </figure>
    </div>
  </div>
</section>

<style>
  /* Le gris d'origine tombe à 4,4:1 sur le fond « ash » à 12 px : sous le seuil AA. */
  section :global(.arcscord-discord-ui[data-theme='ash']) {
    --discord-ui-muted: #a8aeb6;
  }
</style>

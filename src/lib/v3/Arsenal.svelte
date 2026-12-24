<script lang="ts">
  import { fromAction } from 'svelte/attachments';
  /**
   * Les modules : cinq en action, puis le catalogue entier.
   *
   * Cinq onglets montrent un module en marche (le journal de l'anti-raid, un
   * ticket, la carte de rang, un giveaway, les logs), le dernier ouvre le
   * catalogue rangé comme dans le dashboard (`modules.ts`), une catégorie à
   * la fois : les 58 d'un bloc se lisaient comme un mur. Le staff n'a pas d'onglet :
   * le QG, juste au-dessus, montre déjà ses vrais écrans.
   *
   * Chaque aperçu se joue et rien ne bouge sans le visiteur. Le ticket reprend
   * les boutons et les messages du bot (`ticketService.ts`), les logs ses
   * embeds (`advancedLogs.ts`, `logDispatch.ts`), le giveaway ses textes par
   * défaut (`giveawayAppearance.ts`), la carte de rang son code de
   * dessin (`RankCanvas`). Les membres sont fictifs, annoncés comme tels.
   *
   * Un module qui a sa page fonctionnalité y mène : c'est le maillage que
   * Google suit depuis l'accueil. Les liens se cherchent dans `FEATURES`, une
   * page dépubliée disparaît donc d'ici sans lien mort.
   */
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { Button } from '$lib/dash/ui';
  import { swipe } from '$lib/swipe';
  import { featurePath, STAFF_ROUTE } from '$lib/i18n/routes';
  import { FEATURES } from '$lib/data/features';
  import { KOTBO_AVATAR, ktb } from '$lib/playground/discord/theme';
  import { ChannelHeader as DiscordChannelHeader } from '@arcscord/discord-ui-svelte';
  import Surface from '$lib/playground/discord/Surface.svelte';
  import Message from '$lib/playground/discord/Message.svelte';
  import Embed from '$lib/playground/discord/Embed.svelte';
  import GiveawayPreview, { type GiveawayPreviewState } from '$lib/playground/discord/GiveawayPreview.svelte';
  import TicketPreview, { type TicketPreviewState } from '$lib/playground/discord/TicketPreview.svelte';
  import RankCanvas from '$lib/playground/rank/RankCanvas.svelte';
  import ChannelHeader from './ChannelHeader.svelte';
  import { CATALOG, MODULE_COUNT } from './modules';

  type LogKey = 'edit' | 'delete' | 'roles';

  const TEXT = {
    fr: {
      title: `Les ${MODULE_COUNT} modules sont tous dans l’abonnement, et les prochains aussi`,
      intro: 'Tu actives ce dont ton serveur a besoin depuis le dashboard, et tu coupes le reste. Ouvre un module pour le voir tourner',
      clickHint: 'Clique sur un module pour l’essayer en direct',
      mod: {
        title: 'Modération & anti-raid',
        text: 'AutoMod, anti-raid, doubles comptes, sanctions graduées. Kotbo réagit en secondes, ton staff lit le rapport au réveil',
        log: [
          ['02:13:04', 'raid détecté · 38 comptes en 9 s', 'alarm'],
          ['02:13:05', 'mode raid activé, invitations coupées', 'amber'],
          ['02:13:22', '38 comptes expulsés', 'ok'],
          ['02:13:23', 'double compte repéré : @maxou_2 → @maxou', 'amber'],
          ['02:14:00', 'rapport posté dans #staff-logs', 'ok'],
        ],
      },
      tickets: {
        title: 'Tickets',
        text: 'Le membre ouvre un ticket, ton staff le prend en un clic depuis Discord ou le dashboard, et le transcript reste après la fermeture',
      },
      levels: {
        title: 'Niveaux & carte de rang',
        text: 'XP texte et vocal, rôles de niveau, et une carte que tes membres ont envie de poster. Ce rendu-là, c’est le vrai',
        xp: '+ XP',
        cardName: 'Toi',
        cardLabel: (lvl: number) => `Carte de rang Kotbo, niveau ${lvl}`,
      },
      giveaways: {
        title: 'Giveaways',
        text: 'Un bouton pour participer, un deuxième clic pour se retirer, et le tirage tombe tout seul à la fin. Tu peux aussi fermer la porte aux doubles comptes',
      },
      logs: {
        title: 'Logs',
        text: 'Message modifié, message supprimé, rôle retiré : Kotbo note qui l’a fait et quand, avec l’avant et l’après',
        channel: '#logs',
        listLabel: 'Entrées du journal',
        entries: {
          edit: {
            row: 'Zenox a modifié un message',
            title: 'Message modifié',
            color: '#f4a261',
            icon: 'msg',
            fields: [
              { name: 'Salon', value: '#général' },
              { name: 'Auteur', value: '@zenox' },
              { name: 'Avant', value: 'je te file mon compte si tu me passes modo', inline: false },
              { name: 'Après', value: 'ok', inline: false },
            ],
          },
          delete: {
            row: 'Lena a supprimé un message de Kylian',
            title: 'Message supprimé',
            color: '#e63946',
            icon: 'cross',
            fields: [
              { name: 'Salon', value: '#général' },
              { name: 'Auteur', value: '@kylian' },
              { name: 'Supprimé par', value: '@lena' },
              { name: 'Contenu', value: 'NITRO GRATUIT pour les 50 premiers, clique vite', inline: false },
            ],
          },
          roles: {
            row: 'Lena a retiré @VIP à Kylian',
            title: 'Rôles membre modifiés',
            color: '#6d597a',
            icon: 'profile',
            fields: [
              { name: 'Membre', value: '@kylian', inline: false },
              { name: 'Changements', value: 'Rôles ajoutés : Aucun\nRôles retirés : @VIP', inline: false },
            ],
            footer: 'Action réalisée par lena',
          },
        } as Record<LogKey, { row: string; title: string; color: string; icon: string; fields: { name: string; value: string; inline?: boolean }[]; footer?: string }>,
      },
      all: {
        title: `Les ${MODULE_COUNT}, par catégorie`,
        text: 'Rangés comme dans le dashboard. Choisis une catégorie, ceux en bleu ont leur page',
        catsLabel: 'Catégories de modules',
                staffNote: 'leurs écrans sont dans le QG',
        hub: `Voir les fonctionnalités en détail`,
      },
    },
    en: {
      title: `All ${MODULE_COUNT} modules come with the subscription, and so will the next ones`,
      intro: 'Turn on what your server needs from the dashboard and switch off the rest. Open a module to see it run',
      clickHint: 'Click any module to try it live',
      mod: {
        title: 'Moderation & anti-raid',
        text: 'AutoMod, anti-raid, alt accounts, graduated sanctions. Kotbo reacts in seconds, your staff reads the report in the morning',
        log: [
          ['02:13:04', 'raid detected · 38 accounts in 9 s', 'alarm'],
          ['02:13:05', 'raid mode on, invites paused', 'amber'],
          ['02:13:22', '38 accounts kicked', 'ok'],
          ['02:13:23', 'alt spotted: @maxou_2 → @maxou', 'amber'],
          ['02:14:00', 'report posted in #staff-logs', 'ok'],
        ],
      },
      tickets: {
        title: 'Tickets',
        text: 'A member opens a ticket, your staff claim it in one click from Discord or the dashboard, and the transcript stays after it’s closed',
      },
      levels: {
        title: 'Levels & rank card',
        text: 'Text and voice XP, level roles, and a card your members actually want to post. This render is the real one',
        xp: '+ XP',
        cardName: 'You',
        cardLabel: (lvl: number) => `Kotbo rank card, level ${lvl}`,
      },
      giveaways: {
        title: 'Giveaways',
        text: 'One button to enter, a second click to back out, and the draw happens on its own at the end. You can also keep alt accounts out',
      },
      logs: {
        title: 'Logs',
        text: 'Edited message, deleted message, removed role: Kotbo logs who did it and when, with the before and after',
        channel: '#logs',
        listLabel: 'Log entries',
        entries: {
          edit: {
            row: 'Zenox edited a message',
            title: 'Message edited',
            color: '#f4a261',
            icon: 'msg',
            fields: [
              { name: 'Channel', value: '#general' },
              { name: 'Author', value: '@zenox' },
              { name: 'Before', value: 'i’ll give you my account if you make me mod', inline: false },
              { name: 'After', value: 'ok', inline: false },
            ],
          },
          delete: {
            row: 'Lena deleted a message from Kylian',
            title: 'Message deleted',
            color: '#e63946',
            icon: 'cross',
            fields: [
              { name: 'Channel', value: '#general' },
              { name: 'Author', value: '@kylian' },
              { name: 'Deleted by', value: '@lena' },
              { name: 'Content', value: 'FREE NITRO for the first 50, click fast', inline: false },
            ],
          },
          roles: {
            row: 'Lena removed @VIP from Kylian',
            title: 'Member roles updated',
            color: '#6d597a',
            icon: 'profile',
            fields: [
              { name: 'Member', value: '@kylian', inline: false },
              { name: 'Changes', value: 'Roles added: None\nRoles removed: @VIP', inline: false },
            ],
            footer: 'Action taken by lena',
          },
        } as Record<LogKey, { row: string; title: string; color: string; icon: string; fields: { name: string; value: string; inline?: boolean }[]; footer?: string }>,
      },
      all: {
        title: `All ${MODULE_COUNT}, by category`,
        text: 'Sorted the way the dashboard sorts them. Pick a category, the blue ones have their own page',
        catsLabel: 'Module categories',
                staffNote: 'their screens are in the HQ',
        hub: 'See the features in detail',
      },
    },
  };

  const t = $derived(TEXT[getLocale()]);
  const locale = $derived(getLocale());

  /** La page fonctionnalité d'un module, si elle est publiée. */
  function pageOf(key: string, frName?: string): string | null {
    const page = FEATURES.find((f) => f.key === key || (frName !== undefined && f.modules.includes(frName)));
    return page ? `${base}${featurePath(page.slug, locale)}` : null;
  }

  /** Les liens sous chaque onglet : modules du registre, dans l'ordre. */
  const LINKS: Record<Exclude<Key, 'all'>, string[]> = {
    mod: ['automod', 'double_accounts'],
    tickets: ['tickets'],
    levels: ['leveling'],
    giveaways: ['giveaways'],
    logs: ['logs'],
  };
  const nameOf = (key: string) => CATALOG.flatMap((c) => c.modules).find((mod) => mod.key === key)?.name[locale] ?? key;

  // Niveaux : barre animée à chaque clic sur + XP
  let level = $state(7);
  let progress = $state(0.62);
  let displayProgress = $state(0.62);
  let bump = $state(false);
  let xpPulse = $state(false);
  let xpRaf = 0;
  let bumpTimer: ReturnType<typeof setTimeout> | undefined;
  let xpPulseTimer: ReturnType<typeof setTimeout> | undefined;

  function animateProgress(target: number, wrapped: boolean) {
    cancelAnimationFrame(xpRaf);
    const start = wrapped ? 0 : displayProgress;
    const from = start;
    const t0 = performance.now();
    const duration = 360;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      displayProgress = from + (target - from) * eased;
      if (p < 1) xpRaf = requestAnimationFrame(step);
      else displayProgress = target;
    };
    xpRaf = requestAnimationFrame(step);
  }

  function addXp() {
    let next = progress + 0.21;
    let wrapped = false;
    if (next >= 1) {
      next -= 1;
      level += 1;
      wrapped = true;
      bump = true;
      clearTimeout(bumpTimer);
      bumpTimer = setTimeout(() => (bump = false), 700);
    }
    progress = next;
    xpPulse = true;
    clearTimeout(xpPulseTimer);
    xpPulseTimer = setTimeout(() => (xpPulse = false), 260);
    animateProgress(next, wrapped);
  }

  const ticketDemo = $state<TicketPreviewState>({
    ticketState: 'open', claimed: false, events: [], archived: false, locked: false, deleted: false, response: null,
  });

  const giveawayDemo = $state<GiveawayPreviewState>({ entered: false, reply: null });

  // Catalogue : une catégorie à la fois
  let category = $state(CATALOG[0].key);
  function stepCategory(delta: -1 | 1) {
    const idx = CATALOG.findIndex((c) => c.key === category);
    const next = CATALOG[idx + delta];
    if (next) category = next.key;
  }

  // Logs
  let log = $state<LogKey>('edit');
  const LOG_KEYS: LogKey[] = ['edit', 'delete', 'roles'];
  function stepLog(delta: -1 | 1) {
    const next = LOG_KEYS[LOG_KEYS.indexOf(log) + delta];
    if (next) log = next;
  }

  const TONE: Record<string, string> = { alarm: 'text-alarm', amber: 'text-amber', ok: 'text-ok' };

  type Key = 'mod' | 'tickets' | 'levels' | 'giveaways' | 'logs' | 'all';
  const KEYS: Key[] = ['mod', 'tickets', 'levels', 'giveaways', 'logs', 'all'];
  const ICONS: Record<Key, string> = { mod: 'shield', tickets: 'ticket', levels: 'level', giveaways: 'trophy', logs: 'info', all: 'star' };
  let active = $state<Key>('mod');
</script>

<section id="modules" aria-labelledby="arsenal-title" class="mobile-sheet bg-night-2 pb-16 sm:pb-24 lg:pb-32">
  <div class="sticky top-[6.25rem] z-20 rounded-t-[1.5rem] bg-night-2 lg:static lg:rounded-none">
    <div class="mx-auto max-w-7xl px-4 sm:px-6"><ChannelHeader id="modules" /></div>
  </div>
  <div class="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-14 lg:pt-20">
    <div class="max-w-3xl">
      <h2 id="arsenal-title" class="font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-balance text-ink sm:text-5xl lg:text-6xl">{t.title}</h2>
      <p class="mt-6 text-lg text-mist text-pretty">{t.intro}</p>
    </div>

    <div class="mt-10 grid grid-cols-[minmax(0,1fr)] gap-8 sm:mt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
      <div>
        <p class="mb-3 text-xs font-semibold uppercase tracking-wider text-glow">{t.clickHint}</p>
        <ul class="self-start space-y-1.5">
          {#each KEYS as key (key)}
            {const on = $derived(active === key)}
            <li class="rounded-3xl border transition-all duration-200 {on ? 'border-line-2 bg-night-3/80 shadow-[var(--tf-shadow)]' : 'border-transparent hover:border-line hover:bg-night-3/40'}">
              <button
                type="button"
                aria-expanded={on}
                aria-controls="mod-{key}"
                onclick={() => (active = key)}
                class="group flex w-full items-center justify-between gap-4 px-4 py-4 text-left"
              >
                <span class="flex min-w-0 items-center gap-3">
                  <img src={ktb(ICONS[key])} alt="" width="24" height="24" class="h-6 w-6 shrink-0 transition-transform duration-200 {on ? 'scale-110 opacity-100' : 'opacity-55 group-hover:opacity-85'}" />
                  <span class="font-display text-xl font-extrabold tracking-tight transition-colors sm:text-2xl {on ? 'text-ink' : 'text-mist group-hover:text-ink'}">{t[key].title}</span>
                </span>
                <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" class="shrink-0 text-fog transition-transform duration-300 {on ? 'rotate-180 text-glow' : 'group-hover:translate-x-0.5 lg:-rotate-90'}">
                  <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
              <!-- Le texte et les liens de chaque module restent dans la page,
                   masqués tant que l'onglet est fermé : les moteurs les lisent
                   tous. -->
              <div id="mod-{key}" class="px-4 pb-5" hidden={!on}>
                <p class="max-w-lg text-sm leading-relaxed text-mist sm:text-base">{t[key].text}</p>
                {#if on || key === 'all'}
                  {#key active}
                    <div class="arsenal-in mt-5 lg:hidden">{@render preview(key)}</div>
                  {/key}
                {/if}
                {@render links(key)}
              </div>
            </li>
          {/each}
        </ul>
      </div>

      <div class="hidden lg:block">
        <div>
          {#key active}
            <div class="arsenal-in">{@render preview(active)}</div>
          {/key}
        </div>
      </div>
    </div>
  </div>
</section>

{#snippet links(key: Key)}
  {#if key === 'all'}
    <p class="mt-5 text-sm font-semibold">
      <a href="{base}{locale === 'fr' ? '/fonctionnalites' : '/en/features'}" class="text-glow underline decoration-glow/30 underline-offset-4 hover:decoration-glow">{t.all.hub}</a>
    </p>
  {:else}
    {const pages = $derived(LINKS[key].map((k) => ({ k, href: pageOf(k) })).filter((p) => p.href))}
    {#if pages.length > 0}
      <p class="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
        {#each pages as p (p.k)}
          <a href={p.href} class="text-glow underline decoration-glow/30 underline-offset-4 hover:decoration-glow">{nameOf(p.k)}</a>
        {/each}
      </p>
    {/if}
  {/if}
{/snippet}

{#snippet preview(key: Key)}
  {#if key === 'mod'}
    <div class="stay-dark rounded-3xl bg-black p-5 font-mono text-[12.5px] leading-6 sm:text-sm">
      {#each t.mod.log as [time, text, tone] (time)}
        <p class="flex gap-3"><span class="shrink-0 text-fog">[{time}]</span><span class="min-w-0 break-words {TONE[tone]}">{text}</span></p>
      {/each}
    </div>
  {:else if key === 'tickets'}
    <TicketPreview demo={ticketDemo} />
  {:else if key === 'levels'}
    <div>
      <div class="stay-dark rounded-3xl bg-[#1e1f22] p-2.5 transition-shadow duration-300 {bump ? 'ring-2 ring-ok/60' : xpPulse ? 'ring-2 ring-[#4f46e5]/60' : ''}">
        <RankCanvas
          name={t.levels.cardName}
          tag="@{t.levels.cardName.toLowerCase()}"
          {level}
          progress={displayProgress}
          rank={3}
          backgroundId="aurora"
          font="default"
          avatarSrc="{base}/avatars/you.jpg"
          badges={['quests_50']}
          label={t.levels.cardLabel(level)}
        />
      </div>
      <p class="sr-only" role="status">{t.levels.cardLabel(level)}</p>
      <div class="mt-4 flex items-center gap-3">
        <Button variant="primary" onclick={addXp} class="font-mono">
          {t.levels.xp}
        </Button>
        <span class="font-mono text-xs font-semibold tabular-nums text-fog transition-opacity duration-200 {xpPulse ? 'text-ok opacity-100' : 'opacity-70'}">
          Niv. {level} · {Math.round(displayProgress * 100)}%
        </span>
      </div>
    </div>
  {:else if key === 'giveaways'}
    <GiveawayPreview demo={giveawayDemo} />
  {:else if key === 'logs'}
    {const entry = $derived(t.logs.entries[log])}
    <Surface class="overflow-hidden rounded-3xl">
      <DiscordChannelHeader name={t.logs.channel.replace(/^#\s*/, '')} />
      <div role="group" aria-label={t.logs.listLabel} class="flex flex-col gap-1">
        {#each LOG_KEYS as k (k)}
          {const on = $derived(log === k)}
          <button
            type="button"
            aria-pressed={on}
            onclick={() => (log = k)}
            class="flex min-h-11 items-center gap-3 rounded-xl px-3 text-left text-sm transition-colors {on ? 'bg-[var(--discord-ui-row-hover)] text-[var(--discord-ui-strong)]' : 'text-[var(--discord-ui-muted)] hover:bg-[var(--discord-ui-row-hover)] hover:text-[var(--discord-ui-text)]'}"
          >
            <img src={ktb(t.logs.entries[k].icon)} alt="" width="18" height="18" class="h-4.5 w-4.5 shrink-0" />
            <span class="min-w-0 flex-1 truncate">{t.logs.entries[k].row}</span>
          </button>
        {/each}
      </div>
      {#key log}
        <div
          {@attach fromAction(swipe, () => ({ onNext: () => stepLog(1), onPrev: () => stepLog(-1) }))}
          class="arsenal-in touch-pan-y mt-4"
        >
          <Message author="Kotbo" bot avatar={KOTBO_AVATAR} time="02:31">
            <Embed color={entry.color} title={entry.title} fields={entry.fields} footer={entry.footer} />
          </Message>
        </div>
      {/key}
    </Surface>
  {:else}
    <div>
      <div role="group" aria-label={t.all.catsLabel} class="flex flex-wrap gap-2">
        {#each CATALOG as cat (cat.key)}
          {const on = $derived(category === cat.key)}
          <button
            type="button"
            aria-pressed={on}
            onclick={() => (category = cat.key)}
            class="min-h-11 rounded-full px-4 text-sm font-semibold transition-colors {on ? 'bg-ink text-night' : 'bg-night-3 text-mist hover:bg-night-4 hover:text-ink'}"
          >
            {cat.label[locale]} <span class="ml-1 font-normal tabular-nums {on ? 'text-night/60' : 'text-fog'}">{cat.modules.length}</span>
          </button>
        {/each}
      </div>
      <!-- Les six catégories sont dans la page, une seule affichée : les 58
           noms restent lisibles par les moteurs. -->
      {#each CATALOG as cat (cat.key)}
        <div
          {@attach fromAction(swipe, () => ({ onNext: () => stepCategory(1), onPrev: () => stepCategory(-1) }))}
          class="arsenal-in touch-pan-y mt-6 rounded-3xl border border-[var(--tf-edge)] bg-night-3/40 p-5 shadow-[var(--tf-shadow)]"
          hidden={cat.key !== category}
        >
          <h3 class="font-display text-lg font-extrabold text-ink">
            {#if cat.key === 'staff'}
              <a href="{base}{STAFF_ROUTE[locale]}" class="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{cat.label[locale]}</a>
              <span class="ml-2 font-sans text-sm font-normal text-fog">{t.all.staffNote}</span>
            {:else}
              {cat.label[locale]}
            {/if}
          </h3>
          <ul class="mt-4 flex flex-wrap gap-2">
            {#each cat.modules as mod (mod.key)}
              {const href = $derived(pageOf(mod.key, mod.name.fr))}
              <li>
                {#if href}
                  <a {href} class="block rounded-full border border-glow/40 px-3 py-1 text-sm text-glow transition-colors hover:border-glow hover:bg-glow/10">{mod.name[locale]}</a>
                {:else}
                  <span class="block rounded-full border border-line-2 px-3 py-1 text-sm text-mist">{mod.name[locale]}</span>
                {/if}
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  {/if}
{/snippet}

<style>
  .arsenal-in {
    animation: arsenal-in 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  @keyframes arsenal-in {
    from {
      opacity: 0;
      transform: translateY(10px) scale(0.985);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .arsenal-in {
      animation: none;
    }
  }
</style>

<!--
  La fiche membre, à la mise en page de `components/members/MemberProfile.svelte`
  (dashboard, branche `recette`) : identité, actions, risque et dates à gauche ;
  synthèse, chronologie, relations et profil à droite.
-->
<script lang="ts">
  import Papicon from '$lib/dash/Papicon.svelte';
  import { Button, SectionCard, Tabs } from '$lib/dash/ui';
  import { memberAvatarSrc } from '$lib/dash/media';
  import { memberCaseFor, memberTrendFor } from '$lib/dash/fixtures/members';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { dateLocale } from './format';
  import TrendChart from './TrendChart.svelte';

  const { userId, onback, onopencase }: { userId: string; onback: () => void; onopencase: (tab: string) => void } = $props();

  const TEXT = {
    fr: {
      back: 'Tous les membres', onServer: 'Sur le serveur', left: 'Parti', joined: 'Arrivé', created: 'Compte créé', seen: 'Vu', pronouns: 'Pronoms',
      moderate: 'Modérer', file: 'Dossier', messages: 'Messages', history: 'Identité', risk: 'Score de risque', low: 'Faible', medium: 'Moyen', high: 'Élevé',
      riskDetail: (n: number) => `${n} sanction(s) au dossier`, dates: 'Dates à retenir', tabs: ['Synthèse', 'Chronologie', 'Relations', 'Profil'],
      note: 'Note du staff', msg30: 'Messages', voice30: 'Vocal', activeDays: 'Jours actifs', sanctions: 'Sanctions', tickets: 'Salons fréquentés', invite: 'Invité par',
      activity: 'Activité', activityDesc: '30 derniers jours, comparés aux 30 précédents', previous: '30 jours d’avant', timeline: 'Chronologie', empty: 'Rien à signaler',
      where: 'Où il écrit', who: 'Avec qui il parle', linked: 'Comptes liés', roles: 'Rôles', perms: 'Permissions',
    },
    en: {
      back: 'All members', onServer: 'On server', left: 'Left', joined: 'Joined', created: 'Account created', seen: 'Seen', pronouns: 'Pronouns',
      moderate: 'Moderate', file: 'Case file', messages: 'Messages', history: 'Identity', risk: 'Risk score', low: 'Low', medium: 'Medium', high: 'High',
      riskDetail: (n: number) => `${n} sanction(s) on file`, dates: 'Key dates', tabs: ['Summary', 'Timeline', 'Relations', 'Profile'],
      note: 'Staff note', msg30: 'Messages', voice30: 'Voice', activeDays: 'Active days', sanctions: 'Sanctions', tickets: 'Channels used', invite: 'Invited by',
      activity: 'Activity', activityDesc: 'Last 30 days against the 30 before', previous: 'Previous 30 days', timeline: 'Timeline', empty: 'Nothing to report',
      where: 'Where they write', who: 'Who they talk to', linked: 'Linked accounts', roles: 'Roles', perms: 'Permissions',
    },
  };
  const t = $derived(TEXT[getLocale()]);
  const data = $derived(memberCaseFor(userId, getLocale())!);
  const profile = $derived(data.profile!);
  const trend = $derived(memberTrendFor(userId));
  const day = (iso: string | null | undefined) => (iso ? new Date(iso).toLocaleDateString(dateLocale(), { day: 'numeric', month: 'short', year: 'numeric' }) : '—');

  const sum = (key: 'messages' | 'voiceMinutes') => trend.current.reduce((total, d) => total + d[key], 0);
  const risk = $derived(Math.min(100, data.sanctions.length * 22));
  const facts = $derived([
    [t.joined, day(profile.guildJoinedAt)],
    [t.created, day(profile.accountCreatedAt)],
    [t.seen, day(profile.lastSeenAt)],
    ...(profile.pronouns ? [[t.pronouns, profile.pronouns]] : []),
  ]);
  const kpis = $derived([
    [t.msg30, sum('messages').toLocaleString(dateLocale())],
    [t.voice30, `${Math.round(sum('voiceMinutes') / 60)} h`],
    [t.activeDays, String(trend.current.filter((d) => d.messages + d.voiceMinutes > 0).length)],
    [t.sanctions, String(data.sanctions.length)],
    [t.tickets, String(data.messagesByChannel.length)],
    [t.invite, data.invite?.inviterTag ? `@${data.invite.inviterTag}` : '—'],
  ]);
  const peers = $derived((data.interactionGraph?.nodes ?? []).filter((n) => n.id !== userId));
  const timeline = $derived(data.logs.toSorted((a, b) => b.dateIso.localeCompare(a.dateIso)));

  let section = $state('0');
</script>

<div class="grid h-full grid-cols-[18rem_minmax(0,1fr)] gap-4 p-6">
  <aside class="no-scrollbar flex min-h-0 flex-col gap-4 overflow-y-auto">
    <Button variant="ghost" size="sm" icon="arrow-left" onclick={onback} class="shrink-0 self-start">{t.back}</Button>

    <div class="shrink-0 overflow-hidden rounded-xl border border-outline-variant/40 bg-surface-container-lowest">
      <div class="h-16 bg-gradient-to-r from-indigo-500/50 to-violet-500/40"></div>
      <div class="px-4 pb-4">
        <img src={memberAvatarSrc(profile.avatarUrl, profile.displayName, userId)} alt="" class="-mt-8 h-16 w-16 rounded-full border-4 border-surface-container-lowest object-cover" />
        <h2 class="mt-2 truncate text-lg font-semibold text-on-surface">{profile.displayName}</h2>
        <p class="text-xs text-on-surface-variant">@{profile.username}</p>
        <div class="mt-2 flex flex-wrap gap-1.5 text-2xs font-medium">
          <span class="rounded-full bg-success/10 px-2 py-0.5 {profile.isOnServer ? 'text-success' : 'text-on-surface-variant'}">{profile.isOnServer ? t.onServer : t.left}</span>
          {#if profile.staffGrade}<span class="rounded-full bg-primary/10 px-2 py-0.5 text-primary">{profile.staffGrade}</span>{/if}
        </div>
        <dl class="mt-3 space-y-1.5 text-xs">
          {#each facts as [label, value] (label)}
            <div class="flex justify-between gap-3"><dt class="text-on-surface-variant">{label}</dt><dd class="text-right text-on-surface">{value}</dd></div>
          {/each}
        </dl>
      </div>
    </div>

    <div class="grid shrink-0 grid-cols-2 gap-2">
      <Button size="sm" variant="primary" icon="shield" onclick={() => onopencase('resume')} class="col-span-2 justify-center">{t.moderate}</Button>
      <Button size="sm" icon="folder" onclick={() => onopencase('resume')}>{t.file}</Button>
      <Button size="sm" icon="message-square" onclick={() => onopencase('messages')}>{t.messages}</Button>
      <Button size="sm" icon="history" onclick={() => onopencase('identite')} class="col-span-2 justify-center">{t.history}</Button>
    </div>

    <div class="shrink-0 space-y-2 rounded-xl border border-outline-variant/40 bg-surface-container-lowest p-4">
      <p class="text-sm font-semibold text-on-surface">{t.risk}</p>
      <div class="flex items-baseline justify-between">
        <span class="text-xl font-semibold tabular-nums text-on-surface">{risk}/100</span>
        <span class="text-2xs font-medium {risk >= 60 ? 'text-error' : risk >= 30 ? 'text-warning' : 'text-success'}">{risk >= 60 ? t.high : risk >= 30 ? t.medium : t.low}</span>
      </div>
      <div class="h-1.5 overflow-hidden rounded-full bg-surface-container"><div class="h-full bg-warning" style="width: {risk}%"></div></div>
      <p class="text-2xs text-on-surface-variant">{t.riskDetail(data.sanctions.length)}</p>
    </div>
  </aside>

  <div class="no-scrollbar flex min-h-0 min-w-0 flex-col gap-4 overflow-y-auto">
    <Tabs tabs={t.tabs.map((label, i) => ({ id: String(i), label }))} active={section} onchange={(id) => (section = id)} label={profile.displayName ?? ''} class="shrink-0 self-start" />

    {#if section === '0'}
      {#if profile.moderatorNote}
        <div class="flex shrink-0 gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
          <Papicon icon="edit" size={16} />
          <div><p class="text-sm font-semibold text-on-surface">{t.note}</p><p class="mt-1 whitespace-pre-line text-sm text-on-surface-variant">{profile.moderatorNote}</p></div>
        </div>
      {/if}
      <section class="grid shrink-0 grid-cols-3 gap-3">
        {#each kpis as [label, value] (label)}
          <div class="rounded-xl border border-outline-variant/40 bg-surface-container-lowest p-4">
            <p class="text-2xs text-on-surface-variant">{label}</p>
            <p class="mt-1 truncate text-xl font-semibold tabular-nums text-on-surface">{value}</p>
          </div>
        {/each}
      </section>
      <div class="shrink-0">
        <SectionCard title={t.activity} description={t.activityDesc}>
          <div class="px-5 pb-5 pt-3">
            <TrendChart
              labels={trend.current.map((d) => d.dateKey.slice(5))}
              main={{ label: t.msg30, values: trend.current.map((d) => d.messages), color: '#6366f1' }}
              previous={{ label: t.previous, values: trend.previous.map((d) => d.messages) }}
            />
          </div>
        </SectionCard>
      </div>
    {:else if section === '1'}
      <SectionCard title={t.timeline}>
        <ol class="space-y-3 px-5 pb-5 pt-3">
          {#each timeline as item (item.id)}
            <li class="flex items-baseline justify-between gap-3 border-l-2 border-primary/40 pl-3">
              <span class="min-w-0"><span class="block text-sm text-on-surface">{item.action}</span>{#if item.details}<span class="block text-xs text-on-surface-variant">{item.details}</span>{/if}</span>
              <time class="shrink-0 text-2xs tabular-nums text-on-surface-variant" datetime={item.dateIso}>{day(item.dateIso)}</time>
            </li>
          {:else}
            <li class="text-sm text-on-surface-variant">{t.empty}</li>
          {/each}
        </ol>
      </SectionCard>
    {:else if section === '2'}
      <div class="grid grid-cols-2 items-start gap-4">
        <SectionCard title={t.where}>
          <ul class="space-y-2 px-5 pb-5 pt-3 text-sm">
            {#each data.messagesByChannel as c (c.channelId)}
              <li class="flex justify-between gap-3"><span class="text-on-surface">#{c.channelName}</span><span class="tabular-nums text-on-surface-variant">{c.count.toLocaleString(dateLocale())}</span></li>
            {/each}
          </ul>
        </SectionCard>
        <SectionCard title={t.who}>
          <ul class="space-y-2 px-5 pb-5 pt-3 text-sm">
            {#each peers as peer (peer.id)}
              <li class="flex items-center gap-2.5 text-on-surface"><img src={memberAvatarSrc(peer.avatar, peer.label, peer.id)} alt="" class="h-6 w-6 rounded-full" />{peer.label}</li>
            {:else}
              <li class="text-on-surface-variant">{t.empty}</li>
            {/each}
          </ul>
        </SectionCard>
        {#if data.linkedAccounts.length > 0}
          <SectionCard title={t.linked}>
            <ul class="space-y-2 px-5 pb-5 pt-3 text-sm">
              {#each data.linkedAccounts as account (account.userId)}
                <li class="flex items-center gap-2.5 text-on-surface"><img src={memberAvatarSrc(account.avatarUrl, account.userTag, account.userId)} alt="" class="h-6 w-6 rounded-full" />@{account.userTag}</li>
              {/each}
            </ul>
          </SectionCard>
        {/if}
      </div>
    {:else}
      <div class="grid grid-cols-2 items-start gap-4">
        {#each [[t.roles, data.roles.map((r) => r.name)], [t.perms, data.effectivePermissions]] as const as [title, list] (title)}
          <SectionCard {title}>
            <div class="flex flex-wrap gap-1.5 px-5 pb-5 pt-3">
              {#each list as name (name)}
                <span class="rounded-full border border-outline-variant px-2 py-0.5 text-xs text-on-surface">{name}</span>
              {/each}
            </div>
          </SectionCard>
        {/each}
      </div>
    {/if}
  </div>
</div>

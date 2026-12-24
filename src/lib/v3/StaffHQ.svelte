<script lang="ts">
  import { fromAction } from 'svelte/attachments';
  /**
   * Le QG : ce qui distingue Kotbo des bots de modération.
   *
   * Les écrans sont ceux du dashboard, recopiés de `Kotbo/recette` dans
   * `dash/screens` et jouables sur des membres fictifs (`dash/cast.ts`). Un
   * onglet par écran plutôt que quatre captures empilées : le visiteur choisit
   * ce qu'il veut voir, et la page reste courte. Sous la fenêtre, la liste de
   * ce que le module staff fait réellement (vérifiée dans le registre des
   * modules, voir `faq.js`).
   */
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { Button, Tabs } from '$lib/dash/ui';
  import { STAFF_ROUTE } from '$lib/i18n/routes';
  import { ktb } from '$lib/playground/discord/theme';
  import MembersScreen from '$lib/dash/screens/members/MembersScreen.svelte';
  import StaffScreen from '$lib/dash/screens/staff/StaffScreen.svelte';
  import SanctionsScreen from '$lib/dash/screens/sanctions/SanctionsScreen.svelte';
  import TicketsScreen from '$lib/dash/screens/tickets/TicketsScreen.svelte';
  import ChannelHeader from './ChannelHeader.svelte';
  import DashStage from './DashStage.svelte';
  import { swipe } from '$lib/swipe';

  type Tab = 'profile' | 'staff' | 'sanctions' | 'tickets';

  const TEXT = {
    fr: {
      title: 'Ton staff a enfin un QG, et il est dans le dashboard',
      intro:
        'Tout ce que Kotbo fait dans Discord atterrit dans le dashboard. Ton staff y retrouve la fiche de n’importe quel membre, le suivi de chaque modo et le dossier derrière chaque ban',
      tabsLabel: 'Écrans du dashboard',
      tabs: {
        profile: { label: 'Fiche membre', caption: 'Toute l’histoire d’un membre sur une page : messages, vocal, sanctions, notes du staff, score de risque' },
        staff: { label: 'Équipe', caption: 'Tu vois qui bosse vraiment, qui est en période d’essai et qui a pris un avertissement. Les grades suivent les rôles Discord' },
        sanctions: { label: 'Sanctions', caption: 'Chaque sanction garde son motif, son auteur et ses preuves. Six mois plus tard, tu sais encore pourquoi il a été ban' },
        tickets: { label: 'Tickets', caption: 'Les tickets tombent dans le dashboard, se prennent en un clic et gardent leur transcript' },
      } as Record<Tab, { label: string; caption: string }>,
      erpTitle: 'Le module staff, en vrai',
      erp: [
        { icon: 'news', title: 'Recrutement', text: 'Un formulaire de candidature, et les réponses arrivent triées dans le dashboard au lieu de tes MP' },
        { icon: 'cal', title: 'Absences', text: 'Demandées dans Discord, validées par un supérieur, visibles par toute l’équipe' },
        { icon: 'clock', title: 'Réunions et tâches', text: 'Kotbo les planifie, envoie le rappel et note qui est venu' },
        { icon: 'stats', title: 'Évaluations', text: 'L’activité réelle de chaque modo à côté de la note de son responsable, pour promouvoir les bonnes personnes' },
        { icon: 'crown', title: 'Hiérarchie', text: 'Grades reliés aux rôles Discord, droits du dashboard qui suivent' },
        { icon: 'shield', title: 'Discipline staff', text: 'Les modos ont leurs propres avertissements, datés, et la rétrogradation peut tomber toute seule' },
      ],
      more: 'Tout sur la gestion du staff',
      demo: 'Fouiller le vrai dashboard, sans compte',
      mobilePreviewLabel: 'Aperçu fictif adapté mobile',
      mobileCards: {
        profile: [
          { k: 'Activité 30 j', v: '412 messages · 14 h vocal' },
          { k: 'Sanctions', v: '1 avertissement · 0 ban' },
          { k: 'Score de risque', v: 'Faible (notes staff à jour)' },
        ],
        staff: [
          { k: 'En service', v: 'Lena (Admin), Yanis (Modo)' },
          { k: 'En absence', v: 'Zoé · validée jusqu’à jeudi' },
          { k: 'Suivi', v: '1 période d’essai · 0 avertissement' },
        ],
        sanctions: [
          { k: 'Dernier ban', v: '@maxou_2 · double compte' },
          { k: 'Preuves', v: '2 captures + log message conservés' },
          { k: 'Appel de ban', v: 'En attente de validation' },
        ],
        tickets: [
          { k: 'Ouverts', v: '3 tickets · 1 assigné à Lena' },
          { k: 'Temps médian', v: '14 min de première réponse' },
          { k: 'Transcripts', v: 'Archivés automatiquement' },
        ],
      } as Record<Tab, { k: string; v: string }[]>,
    },
    en: {
      title: 'Your staff finally gets an HQ, and it lives in the dashboard',
      intro:
        'Everything Kotbo does in Discord lands in the dashboard. Your staff can pull up any member’s profile, every mod’s track record and the file behind each ban',
      tabsLabel: 'Dashboard screens',
      tabs: {
        profile: { label: 'Member profile', caption: 'A member’s whole story on one page: messages, voice, sanctions, staff notes, risk score' },
        staff: { label: 'Team', caption: 'See who actually works, who’s on probation and who got a warning. Ranks follow Discord roles' },
        sanctions: { label: 'Sanctions', caption: 'Every sanction keeps its reason, its author and its proof. Six months later, you still know why he got banned' },
        tickets: { label: 'Tickets', caption: 'Tickets land in the dashboard, get claimed in one click and keep their transcript' },
      } as Record<Tab, { label: string; caption: string }>,
      erpTitle: 'The staff module, for real',
      erp: [
        { icon: 'news', title: 'Recruitment', text: 'One application form, and answers land sorted in the dashboard instead of your DMs' },
        { icon: 'cal', title: 'Time off', text: 'Requested in Discord, approved by a superior, visible to the whole team' },
        { icon: 'clock', title: 'Meetings and tasks', text: 'Kotbo schedules them, sends the reminder and logs who showed up' },
        { icon: 'stats', title: 'Reviews', text: 'Each mod’s real activity next to their lead’s rating, so the right people get promoted' },
        { icon: 'crown', title: 'Hierarchy', text: 'Ranks tied to Discord roles, dashboard permissions that follow' },
        { icon: 'shield', title: 'Staff discipline', text: 'Mods get their own dated warnings, and demotion can kick in on its own' },
      ],
      more: 'Everything about staff management',
      demo: 'Dig through the real dashboard, no account',
      mobilePreviewLabel: 'Fictional mobile-friendly preview',
      mobileCards: {
        profile: [
          { k: '30d activity', v: '412 messages · 14h voice' },
          { k: 'Sanctions', v: '1 warning · 0 bans' },
          { k: 'Risk score', v: 'Low (staff notes up to date)' },
        ],
        staff: [
          { k: 'Active', v: 'Lena (Admin), Yanis (Mod)' },
          { k: 'Time off', v: 'Zoé · approved until Thursday' },
          { k: 'Tracking', v: '1 probation · 0 warnings' },
        ],
        sanctions: [
          { k: 'Latest ban', v: '@maxou_2 · alt account' },
          { k: 'Evidence', v: '2 screenshots + message log saved' },
          { k: 'Ban appeal', v: 'Pending review' },
        ],
        tickets: [
          { k: 'Open', v: '3 tickets · 1 claimed by Lena' },
          { k: 'Median reply', v: '14 min first response' },
          { k: 'Transcripts', v: 'Archived automatically' },
        ],
      } as Record<Tab, { k: string; v: string }[]>,
    },
  };

  const t = $derived(TEXT[getLocale()]);
  const TABS: Tab[] = ['profile', 'staff', 'sanctions', 'tickets'];
  let active = $state<Tab>('profile');
  let slideDir = $state<1 | -1>(1);
  let hasSwitched = $state(false);
  // Un écran visité reste monté : revenir sur un onglet retrouve ce qu'on y a fait.
  let seen = $state<Record<Tab, boolean>>({ profile: true, staff: false, sanctions: false, tickets: false });
  $effect(() => {
    seen[active] = true;
  });

  function selectTab(next: Tab) {
    if (next === active) return;
    slideDir = TABS.indexOf(next) >= TABS.indexOf(active) ? 1 : -1;
    hasSwitched = true;
    active = next;
  }

  function stepTab(delta: -1 | 1) {
    const next = TABS[TABS.indexOf(active) + delta];
    if (!next) return;
    slideDir = delta;
    hasSwitched = true;
    active = next;
  }
</script>

<section id="qg" aria-labelledby="hq-title" class="mobile-sheet relative bg-night-2 pb-16 sm:pb-24 lg:pb-32">
  <div class="sticky top-[6.25rem] z-20 rounded-t-[1.5rem] bg-night-2 lg:static lg:rounded-none">
    <div class="mx-auto max-w-7xl px-4 sm:px-6"><ChannelHeader id="qg" /></div>
  </div>
  <div class="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-14 lg:pt-20">
    <div class="max-w-4xl">
      <h2 id="hq-title" class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">{t.title}</h2>
      <p class="mt-5 hidden max-w-2xl text-lg leading-relaxed text-mist sm:mt-6 sm:block">{t.intro}</p>
    </div>

    <div class="mt-8 sm:mt-14">
      <Tabs
        tabs={TABS.map((id) => ({ id, label: t.tabs[id].label }))}
        {active}
        onchange={(id) => selectTab(id as Tab)}
        label={t.tabsLabel}
        class="mb-3 w-full sm:w-fit"
      />

      <div
        id="hq-panel"
        role="tabpanel"
        {@attach fromAction(swipe, () => ({ onNext: () => stepTab(1), onPrev: () => stepTab(-1) }))}
        class="touch-pan-y rounded-3xl border border-line-2 bg-night-3 p-3 sm:p-3"
      >
        <p id="hq-cap" class="hidden px-3 pb-3 pt-1 text-base text-mist sm:block">{t.tabs[active].caption}</p>

        <!-- Version mobile lisible et tactile (évite la miniature illisible à 0,28x). -->
        <div class="stay-dark overflow-hidden rounded-2xl border border-line bg-night p-4 md:hidden">
          <p class="text-xs font-semibold text-fog">{t.mobilePreviewLabel}</p>
          {#key active}
            <dl class="mt-3 divide-y divide-line {hasSwitched ? (slideDir > 0 ? 'hq-slide-next' : 'hq-slide-prev') : ''}">
              {#each t.mobileCards[active] as row (row.k)}
                <div class="flex items-baseline justify-between gap-4 py-2.5">
                  <dt class="text-xs font-medium text-fog">{row.k}</dt>
                  <dd class="text-right text-sm font-semibold text-ink">{row.v}</dd>
                </div>
              {/each}
            </dl>
          {/key}
          <Button variant="primary" href="/demo/" fullWidth class="mt-4">
            {t.demo}
          </Button>
        </div>

        <div class="hidden md:block">
          <DashStage>
            {#each TABS as tab (tab)}
              {#if seen[tab]}
                <div class="h-full" hidden={active !== tab}>
                  {#if tab === 'profile'}
                    <MembersScreen />
                  {:else if tab === 'staff'}
                    <StaffScreen />
                  {:else if tab === 'sanctions'}
                    <SanctionsScreen />
                  {:else}
                    <TicketsScreen />
                  {/if}
                </div>
              {/if}
            {/each}
          </DashStage>
        </div>
      </div>
    </div>

    <div class="mt-12 grid gap-8 sm:mt-20 sm:gap-12 lg:grid-cols-[18rem_1fr]">
      <div>
        <h3 class="font-display text-3xl font-extrabold tracking-tight text-ink">{t.erpTitle}</h3>
        <div class="mt-6 flex flex-col gap-3">
          <a href="{base}{STAFF_ROUTE[getLocale()]}" class="inline-flex min-h-11 items-center gap-2 font-semibold text-glow underline decoration-glow/30 underline-offset-4 hover:decoration-glow">
            {t.more}
          </a>
          <a href="/demo/" class="inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ink">
            {t.demo}
          </a>
        </div>
      </div>
      <ul class="grid gap-x-10 sm:grid-cols-2">
        {#each t.erp as item (item.title)}
          <li class="flex gap-4 border-t border-line py-3.5 sm:py-5">
            <img src={ktb(item.icon)} alt="" width="22" height="22" class="mt-0.5 h-5.5 w-5.5 shrink-0" />
            <div>
              <p class="font-display text-lg font-bold text-ink">{item.title}</p>
              <p class="mt-1 leading-relaxed text-fog">{item.text}</p>
            </div>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>

<style>
  .hq-slide-next {
    animation: hq-from-right 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .hq-slide-prev {
    animation: hq-from-left 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  @keyframes hq-from-right {
    from {
      opacity: 0;
      transform: translateX(18px);
    }
  }
  @keyframes hq-from-left {
    from {
      opacity: 0;
      transform: translateX(-18px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .hq-slide-next,
    .hq-slide-prev {
      animation: none;
    }
  }
</style>

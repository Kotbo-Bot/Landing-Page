<script lang="ts">
  import { fromAction } from 'svelte/attachments';
  /**
   * Le problème, dit comme le fondateur le vit : son téléphone à 2 h 47.
   *
   * À droite, un écran verrouillé d'iPhone le plus fidèle possible (barre
   * d'état, notifications groupées, raccourcis du bas). Les notifications
   * suivent le défilement : chacune tombe quand le visiteur descend, et le
   * téléphone vibre, comme chez lui. Les phrases reprennent la façon dont les
   * admins l'écrivent sous les tutos Discord.
   *
   * À gauche, le salon du staff, dans Discord : sans Kotbo, les modos pingent
   * le fondateur et personne ne répond ; avec Kotbo, le rapport de la nuit que
   * Kotbo poste dans #staff-logs. Chaque ligne du rapport vient d'un module
   * qui existe dans le bot (anti-raid, appels de ban, prise en charge des
   * tickets, absences et planning du staff). Le téléphone passe en mode
   * Sommeil et ne garde que le compte rendu de Kotbo.
   *
   * C'est une scène, annoncée comme telle : les pseudos sont fictifs et aucun
   * bot concurrent n'y est nommé. Avec moins de mouvement demandé, tout est
   * affiché d'un coup, sans vibration.
   */
  import { onMount } from 'svelte';
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { FilterPills } from '$lib/dash/ui';
  import { swipe } from '$lib/swipe';
  import ChannelHeader from './ChannelHeader.svelte';
  import { ChannelHeader as DiscordChannelHeader, Mention } from '@arcscord/discord-ui-svelte';
  import Surface from '$lib/playground/discord/Surface.svelte';
  import Message from '$lib/playground/discord/Message.svelte';
  import Embed from '$lib/playground/discord/Embed.svelte';
  import { KOTBO_AVATAR, ktb } from '$lib/playground/discord/theme';

  type App = 'discord' | 'tickets' | 'sheet' | 'kotbo';
  type Notif = { app: App; title: string; sub?: string; body: string; min: number };
  type Shown = Notif & { key: string };
  type Chat = { author: string; time: string; text: string; ping?: boolean };
  type Line = { icon: string; module: string; text: string };

  const TEXT = {
    fr: {
      title: 'Tu voulais un serveur pour traîner avec ta commu. T’as fini SAV de six bots.',
      intro:
        'Plus ton serveur grossit, plus tu tiens seul tout ce qui se passe derrière : le staff, les sanctions, les tickets. Et ça tombe toujours la nuit',
      without: 'Sans Kotbo',
      with: 'Avec Kotbo',
      switchLabel: 'Comparer la nuit sans et avec Kotbo',
      viewPhone: 'Téléphone',
      viewChat: 'Salon #staff',
      viewLabel: 'Vue sur mobile',
      staffChannel: 'staff',
      logsChannel: 'staff-logs',
      fonda: '@Fonda',
      lockDate: 'samedi 13 juin',
      torch: 'Lampe torche',
      focus: 'Sommeil',
      sceneChaos: 'Scène fictive : l’écran verrouillé d’un fondateur à 2 h 47, sans Kotbo.',
      sceneCalm: 'Scène fictive : le même écran, avec Kotbo.',
      more: (n: number) => `${n} autres notifications`,
      ago: (m: number) => (m < 1 ? 'maintenant' : `il y a ${m} min`),
      sleep: 'Rendors-toi',
      staffChat: [
        { author: 'Inès (modo)', time: '02:11', text: 'j’ai refait le planning sur le sheet, checkez svp' },
        { author: 'Enzo (modo)', time: '02:26', text: 'jsuis pas là ce we, qqn me remplace ?' },
        { author: 'Inès (modo)', time: '02:38', text: 'qqn peut prendre le ticket 148 ?? il attend depuis 3h' },
        { author: 'Lucas (modo)', time: '02:47', text: 'RAID SUR #général', ping: true },
        { author: 'Lucas (modo)', time: '02:47', text: 'allô ???', ping: true },
      ] as Chat[],
      reportTitle: 'Rapport de la nuit',
      report: [
        { icon: 'shield', module: 'Anti-raid', text: 'raid bloqué à 02:13, 38 comptes sortis' },
        { icon: 'ban', module: 'Appels de ban', text: 'Maxou a fait appel, à trancher' },
        { icon: 'ticket', module: 'Tickets', text: '#148 pris par Lena à 01:52' },
        { icon: 'cal', module: 'Absences', text: 'Enzo absent ce week-end, à valider' },
        { icon: 'clock', module: 'Planning', text: 'planning du staff régénéré' },
      ] as Line[],
      reportFooter: '2 choses à valider dans le dashboard',
      after: { author: 'Lucas (modo)', time: '02:48', text: 'ah bah c’est géré. bonne nuit' } as Chat,
      chaos: [
        { app: 'discord', title: 'Lucas (modo)', sub: '#général', body: 'frr y’a un raid là je fais quoi ?? @Fonda', min: 0 },
        { app: 'discord', title: 'Maxou', sub: 'Message privé', body: 'pk j’suis ban ?? j’ai rien fait, c’est un abus de pouvoir', min: 3 },
        { app: 'tickets', title: 'Ticket #148', body: 'Toujours sans réponse depuis 3 h', min: 9 },
        { app: 'discord', title: 'Enzo (modo)', sub: 'Message privé', body: 'jsuis pas là ce week-end, dis-le aux autres stp', min: 21 },
        { app: 'sheet', title: 'planning_staff_FINAL_v3', body: 'Inès a modifié 14 cellules', min: 38 },
      ] as Notif[],
      // Le flux de la nuit : une nouvelle notification toutes les quelques secondes.
      extra: [
        { app: 'discord', title: 'Sofia (modo)', sub: '#général', body: 'y’a 12 nouveaux comptes avec le même avatar, c’est normal ??', min: 0 },
        { app: 'discord', title: 'Théo', sub: 'Message privé', body: 'jsuis mute pourquoi ?? réponds stp', min: 0 },
        { app: 'tickets', title: 'Ticket #151', body: 'Nouveau ticket : « je me suis fait hacker »', min: 0 },
        { app: 'sheet', title: 'planning_staff_FINAL_v3', body: 'Lucas a modifié 3 cellules', min: 0 },
        { app: 'discord', title: 'Inès (modo)', sub: '#staff', body: 'quelqu’un a vu le ticket 148 ?', min: 0 },
        { app: 'discord', title: 'Maxou', sub: 'Message privé', body: 'je fais un thread sur twitter sur ton serveur', min: 0 },
        { app: 'tickets', title: 'Ticket #152', body: 'Toujours sans réponse depuis 1 h', min: 0 },
        { app: 'discord', title: 'Lucas (modo)', sub: '#général', body: 'ils spamment des liens, je les ban ou pas ??', min: 0 },
      ] as Notif[],
      calm: [
        { app: 'kotbo', title: 'Raid bloqué à 02:13', sub: '#staff-logs', body: '38 comptes sortis automatiquement. Le rapport t’attend dans le dashboard.', min: 34 },
        { app: 'kotbo', title: 'Résumé de la nuit', sub: '#staff-logs', body: '1 ticket pris par Lena · 1 appel de ban · 1 absence à valider', min: 7 },
      ] as Notif[],
    },
    en: {
      title: 'You wanted a server to hang out with your people. You ended up as tech support for six bots.',
      intro:
        'The bigger your server gets, the more you hold everything behind the scenes alone: the staff, the sanctions, the tickets. And it always hits at night',
      without: 'Without Kotbo',
      with: 'With Kotbo',
      switchLabel: 'Compare the night without and with Kotbo',
      viewPhone: 'Phone',
      viewChat: '#staff channel',
      viewLabel: 'Mobile view',
      staffChannel: 'staff',
      logsChannel: 'staff-logs',
      fonda: '@Owner',
      lockDate: 'Saturday, June 13',
      torch: 'Flashlight',
      focus: 'Sleep',
      sceneChaos: 'Fictional scene: a server owner’s lock screen at 2:47 a.m., without Kotbo.',
      sceneCalm: 'Fictional scene: the same screen, with Kotbo.',
      more: (n: number) => `${n} more notifications`,
      ago: (m: number) => (m < 1 ? 'now' : `${m}m ago`),
      sleep: 'Go back to sleep',
      staffChat: [
        { author: 'Inès (mod)', time: '02:11', text: 'redid the schedule in the sheet, pls check' },
        { author: 'Enzo (mod)', time: '02:26', text: 'i’m out this weekend, can someone cover?' },
        { author: 'Inès (mod)', time: '02:38', text: 'can someone take ticket 148?? it’s been waiting 3h' },
        { author: 'Lucas (mod)', time: '02:47', text: 'RAID IN #general', ping: true },
        { author: 'Lucas (mod)', time: '02:47', text: 'hello???', ping: true },
      ] as Chat[],
      reportTitle: 'Night report',
      report: [
        { icon: 'shield', module: 'Anti-raid', text: 'raid blocked at 02:13, 38 accounts removed' },
        { icon: 'ban', module: 'Ban appeals', text: 'Maxou filed an appeal, your call' },
        { icon: 'ticket', module: 'Tickets', text: '#148 claimed by Lena at 01:52' },
        { icon: 'cal', module: 'Time off', text: 'Enzo is out this weekend, to approve' },
        { icon: 'clock', module: 'Schedule', text: 'staff schedule regenerated' },
      ] as Line[],
      reportFooter: '2 things to approve in the dashboard',
      after: { author: 'Lucas (mod)', time: '02:48', text: 'oh it’s handled. good night' } as Chat,
      chaos: [
        { app: 'discord', title: 'Lucas (mod)', sub: '#general', body: 'bro we’re getting raided what do i do?? @Owner', min: 0 },
        { app: 'discord', title: 'Maxou', sub: 'Direct message', body: 'why am i banned?? i did nothing, this is power abuse', min: 3 },
        { app: 'tickets', title: 'Ticket #148', body: 'Still unanswered after 3 hours', min: 9 },
        { app: 'discord', title: 'Enzo (mod)', sub: 'Direct message', body: 'i’m out this weekend, tell the others pls', min: 21 },
        { app: 'sheet', title: 'staff_schedule_FINAL_v3', body: 'Inès edited 14 cells', min: 38 },
      ] as Notif[],
      // The night's feed: a new notification every few seconds.
      extra: [
        { app: 'discord', title: 'Sofia (mod)', sub: '#general', body: 'there are 12 new accounts with the same avatar, is that normal??', min: 0 },
        { app: 'discord', title: 'Theo', sub: 'Direct message', body: 'why am i muted?? answer me pls', min: 0 },
        { app: 'tickets', title: 'Ticket #151', body: 'New ticket: “i got hacked”', min: 0 },
        { app: 'sheet', title: 'staff_schedule_FINAL_v3', body: 'Lucas edited 3 cells', min: 0 },
        { app: 'discord', title: 'Inès (mod)', sub: '#staff', body: 'did anyone see ticket 148?', min: 0 },
        { app: 'discord', title: 'Maxou', sub: 'Direct message', body: 'i’m making a twitter thread about your server', min: 0 },
        { app: 'tickets', title: 'Ticket #152', body: 'Still unanswered after 1 hour', min: 0 },
        { app: 'discord', title: 'Lucas (mod)', sub: '#general', body: 'they’re spamming links, do i ban them or not??', min: 0 },
      ] as Notif[],
      calm: [
        { app: 'kotbo', title: 'Raid blocked at 02:13', sub: '#staff-logs', body: '38 accounts removed automatically. The report is waiting in the dashboard.', min: 34 },
        { app: 'kotbo', title: 'Night recap', sub: '#staff-logs', body: '1 ticket claimed by Lena · 1 ban appeal · 1 time-off request', min: 7 },
      ] as Notif[],
    },
  };

  const t = $derived(TEXT[getLocale()]);
  const HIDDEN_COUNT = 37;

  let calm = $state(false);
  // Clin d'œil : la lampe de l'écran verrouillé éclaire la page autour du téléphone.
  let torch = $state(false);
  let mobileView = $state<'phone' | 'chat'>('phone');
  // Combien de notifications de la nuit sont arrivées. Elles arrivent de la
  // plus ancienne à la plus récente, la plus récente en haut.
  let arrived = $state(0);
  let buzz = $state(0);
  let phone = $state<HTMLElement | null>(null);
  let frame = $state<HTMLElement | null>(null);

  // Chaque notification fait vibrer le téléphone, comme posé sur une table.
  $effect(() => {
    if (buzz === 0 || !frame) return;
    frame.animate(
      [
        { transform: 'translate(0, 0) rotate(0)' },
        { transform: 'translate(-2px, 0) rotate(-0.6deg)' },
        { transform: 'translate(2px, 0) rotate(0.6deg)' },
        { transform: 'translate(-2px, 0) rotate(-0.4deg)' },
        { transform: 'translate(2px, 0) rotate(0.4deg)' },
        { transform: 'translate(0, 0) rotate(0)' },
      ],
      { duration: 360, easing: 'linear' },
    );
  });

  const chaosShown = $derived(t.chaos.slice(t.chaos.length - arrived));
  const night = $derived(!calm && arrived === t.chaos.length);

  // Le flux : une fois la nuit installée, de nouvelles notifications tombent en
  // haut, les plus anciennes sortent par le bas et tout vieillit de STEP minutes.
  const STEP = 2;
  const MAX = 5;
  let streamed = $state(0);
  let inView = $state(false);

  const list = $derived.by((): Shown[] => {
    if (calm) return t.calm.map((n, i) => ({ ...n, key: `k${i}` }));
    const fresh = Array.from({ length: Math.min(streamed, MAX) }, (_, i) => {
      const n = streamed - 1 - i;
      return { ...t.extra[n % t.extra.length], key: `s${n}`, min: i * STEP };
    });
    const base = chaosShown.map((n, i) => ({ ...n, key: `c${n.title}${i}`, min: n.min + streamed * STEP }));
    return [...fresh, ...base].slice(0, MAX);
  });

  // Les notifications suivent le défilement : elles tombent pendant que le
  // téléphone traverse l'écran, et remontent si le visiteur remonte.
  function target(): number {
    if (!phone) return 0;
    const rect = phone.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = (vh * 0.95 - rect.top) / (vh * 0.75);
    return Math.max(0, Math.min(t.chaos.length, Math.floor(progress * t.chaos.length)));
  }

  function sync() {
    if (calm) return;
    const next = target();
    if (next > arrived) buzz += 1;
    arrived = next;
  }

  // Moins de mouvement demandé : toute la nuit d'un coup, sans vibration.
  let still = false;

  function choose(next: boolean) {
    calm = next;
    streamed = 0;
    if (!next) arrived = still ? t.chaos.length : target();
  }

  let viewSwitched = $state(false);
  function setMobileView(next: 'phone' | 'chat') {
    if (next === mobileView) return;
    viewSwitched = true;
    mobileView = next;
  }

  // Le flux ne tourne que de nuit, avec le téléphone à l'écran et l'onglet visible.
  $effect(() => {
    if (!night || !inView || still) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      streamed += 1;
      buzz += 1;
    }, 3200);
    return () => clearInterval(id);
  });

  // Remonter dans la page rejoue la nuit depuis le début.
  $effect(() => {
    if (!night) streamed = 0;
  });

  onMount(() => {
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.4 });
    if (phone) io.observe(phone);
    still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) {
      arrived = t.chaos.length;
      return () => io.disconnect();
    }
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  });
</script>

{#snippet appIcon(app: App)}
  {#if app === 'discord'}
    <span class="grid h-[2.15rem] w-[2.15rem] shrink-0 place-items-center rounded-[0.6rem] bg-[#5865f2]">
      <svg viewBox="0 0 24 24" class="h-5 w-5 fill-white"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.3 18.3 0 0 0-5.49 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.7 19.7 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-1.99a.08.08 0 0 0-.04-.1 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.13l.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08 0l.37.3a.08.08 0 0 1 0 .13c-.6.35-1.22.65-1.87.9a.08.08 0 0 0-.04.1c.36.7.77 1.36 1.22 1.99a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.94 2.42-2.16 2.42Z" /></svg>
    </span>
  {:else if app === 'tickets'}
    <span class="grid h-[2.15rem] w-[2.15rem] shrink-0 place-items-center rounded-[0.6rem] bg-[#3f3f46]">
      <svg viewBox="0 0 24 24" class="h-[1.1rem] w-[1.1rem]"><path fill="none" stroke="white" stroke-width="2" stroke-linejoin="round" d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4V8Z" /><path stroke="white" stroke-width="2" stroke-dasharray="2 2" d="M15 7v10" /></svg>
    </span>
  {:else if app === 'sheet'}
    <span class="grid h-[2.15rem] w-[2.15rem] shrink-0 place-items-center rounded-[0.6rem] bg-[#16a34a]">
      <svg viewBox="0 0 24 24" class="h-[1.1rem] w-[1.1rem]"><rect x="4" y="3" width="16" height="18" rx="2" fill="white" /><path stroke="#16a34a" stroke-width="1.6" d="M4 9h16M4 15h16M11 3v18" /></svg>
    </span>
  {:else}
    <img src="{base}/favicon.svg" alt="" width="34" height="34" class="h-[2.15rem] w-[2.15rem] shrink-0 rounded-[0.6rem]" />
  {/if}
{/snippet}

<section id="nuit" aria-labelledby="night-title" class="mobile-sheet relative overflow-x-clip bg-night pb-16 sm:pb-24 lg:pb-32">
  <div class="sticky top-[6.25rem] z-20 rounded-t-[1.5rem] bg-night lg:static lg:rounded-none">
    <div class="mx-auto max-w-7xl px-4 sm:px-6"><ChannelHeader id="nuit" /></div>
  </div>

  <div class="mx-auto grid max-w-7xl gap-8 px-4 pt-8 sm:gap-10 sm:px-6 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-x-20 lg:gap-y-8 lg:pt-20">
    <div class="lg:col-start-1 lg:row-start-1 lg:self-end">
      <h2 id="night-title" class="text-balance font-display text-[1.75rem] font-black leading-[1.06] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.4rem]">
        {t.title}
      </h2>
      <p class="mt-4 hidden max-w-xl text-lg leading-relaxed text-mist sm:mt-6 sm:block">{t.intro}</p>

      <!-- La bascule : le seul geste de la zone. La pastille glisse d'un côté à l'autre. -->
      <div role="group" aria-label={t.switchLabel} class="relative mt-6 grid max-w-sm grid-cols-2 rounded-full border border-line-2 bg-night-2 p-1 text-sm font-semibold sm:mt-10">
        <span
          aria-hidden="true"
          class="thumb absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full {calm ? 'translate-x-full bg-[#4f46e5]' : 'bg-alarm'}"
        ></span>
        <button type="button" aria-pressed={!calm} onclick={() => choose(false)} class="relative min-h-11 rounded-full transition-colors {!calm ? 'text-night' : 'text-fog hover:text-ink'}">{t.without}</button>
        <button type="button" aria-pressed={calm} onclick={() => choose(true)} class="relative min-h-11 rounded-full transition-colors {calm ? 'text-ink' : 'text-fog hover:text-ink'}">{t.with}</button>
      </div>

      <!-- Sur mobile, un sélecteur compact évite d'empiler téléphone + chat sur deux écrans. -->
      <div class="mt-4 lg:hidden">
        <FilterPills
          label={t.viewLabel}
          value={mobileView}
          onchange={setMobileView}
          options={[
            { value: 'phone', label: t.viewPhone },
            { value: 'chat', label: t.viewChat },
          ]}
        />
      </div>
    </div>

    <div
      {@attach fromAction(swipe, () => ({ onNext: () => setMobileView('chat') }))}
      class="touch-pan-y mx-auto w-full max-w-[20rem] sm:max-w-[22.5rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block lg:self-center {mobileView === 'phone' ? (viewSwitched ? 'block night-slide-prev' : 'block') : 'hidden'}"
    >
      <!-- Le téléphone : une scène, annoncée comme telle avant son contenu. -->
      <figure bind:this={phone} aria-labelledby="night-scene" class="relative select-none [-webkit-touch-callout:none]">
        <figcaption id="night-scene" class="sr-only">{calm ? t.sceneCalm : t.sceneChaos}</figcaption>

        <div aria-hidden="true" class="halo pointer-events-none absolute -inset-x-32 -inset-y-24 transition-opacity duration-500 {torch ? 'opacity-100' : 'opacity-0'}"></div>

        <!-- Les boutons de la tranche. -->
        <span aria-hidden="true" class="absolute -left-[3px] top-[18%] h-7 w-[3px] rounded-l bg-[#3a3a40]"></span>
        <span aria-hidden="true" class="absolute -left-[3px] top-[26%] h-12 w-[3px] rounded-l bg-[#3a3a40]"></span>
        <span aria-hidden="true" class="absolute -left-[3px] top-[34%] h-12 w-[3px] rounded-l bg-[#3a3a40]"></span>
        <span aria-hidden="true" class="absolute -right-[3px] top-[28%] h-16 w-[3px] rounded-r bg-[#3a3a40]"></span>

          <div bind:this={frame} class="relative rounded-[3.4rem] bg-gradient-to-b from-[#4a4a50] via-[#2a2a2e] to-[#3a3a3f] p-[3px] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]">
            <div class="stay-dark rounded-[3.25rem] bg-black p-[10px]">
              <div class="screen relative aspect-[9/19.5] overflow-hidden rounded-[2.6rem] text-ink">
                <!-- Fonds d'écran : la nuit rouge, puis la nuit calme. -->
                <div aria-hidden="true" class="absolute inset-0 transition-opacity duration-700" style="background: radial-gradient(120% 70% at 50% 0%, #4a1212 0%, #1c0808 50%, #0b0505 100%); opacity: {calm ? 0 : 1}"></div>
                <div aria-hidden="true" class="absolute inset-0 transition-opacity duration-700" style="background: radial-gradient(120% 70% at 50% 0%, #25215e 0%, #0e0c24 52%, #05050c 100%); opacity: {calm ? 1 : 0}"></div>

                <div class="relative flex h-full flex-col">
                  <!-- Barre d'état et Dynamic Island. -->
                  <div aria-hidden="true" class="relative flex h-12 shrink-0 items-center justify-end gap-1.5 px-7 pt-1">
                    <span class="absolute left-1/2 top-2.5 h-[1.55rem] w-[6.2rem] -translate-x-1/2 rounded-full bg-black"></span>
                    <svg viewBox="0 0 18 12" class="h-[0.7rem] w-[1.05rem] fill-white"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" opacity=".35" /></svg>
                    <svg viewBox="0 0 16 12" class="h-[0.7rem] w-[0.95rem] fill-white"><path d="M8 2.3c2.4 0 4.6.9 6.2 2.5l1.1-1.1A10.3 10.3 0 0 0 8 .7 10.3 10.3 0 0 0 .7 3.7l1.1 1.1A8.7 8.7 0 0 1 8 2.3Zm0 3.2c1.5 0 2.9.6 3.9 1.6L13 6a7 7 0 0 0-10 0l1.1 1.1c1-1 2.4-1.6 3.9-1.6Zm0 3.2c-.7 0-1.3.3-1.8.7L8 11.2l1.8-1.8c-.5-.4-1.1-.7-1.8-.7Z" /></svg>
                    <span class="ml-0.5 flex items-center gap-[1px]">
                      <span class="relative h-[0.72rem] w-[1.45rem] rounded-[0.25rem] border border-white/45 p-[1.5px]">
                        <span class="block h-full rounded-[0.12rem] transition-[width,background] duration-700 {calm ? 'w-[78%] bg-white' : 'w-[12%] bg-alarm'}"></span>
                      </span>
                      <span class="h-1 w-[1.5px] rounded-r bg-white/45"></span>
                    </span>
                  </div>

                  <!-- Cadenas, date, heure, mode de concentration. -->
                  <div class="shrink-0 text-center">
                    <svg aria-hidden="true" viewBox="0 0 24 24" class="mx-auto h-4 w-4 fill-white/85"><path d="M7 10V7a5 5 0 0 1 10 0v3h.5A1.5 1.5 0 0 1 19 11.5v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-8A1.5 1.5 0 0 1 6.5 10H7Zm2 0h6V7a3 3 0 0 0-6 0v3Z" /></svg>
                    <p class="mt-1.5 text-[0.95rem] font-semibold text-ink/80">{t.lockDate}</p>
                    <p class="clock -mt-1 font-display text-[5.4rem] font-bold leading-none tracking-[-0.02em] tabular-nums text-ink/95">2:47</p>
                    <div class="mt-2 flex h-6 justify-center">
                      {#if calm}
                        <span class="focus inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 text-[0.75rem] font-semibold text-[#c7c2ff] backdrop-blur-md">
                          <svg aria-hidden="true" viewBox="0 0 24 24" class="h-3.5 w-3.5 fill-current"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a.6.6 0 0 0-.8-.7A9.5 9.5 0 1 0 21.2 15.4a.6.6 0 0 0-.7-.8Z" /></svg>
                          {t.focus}
                        </span>
                      {/if}
                    </div>
                  </div>

                  <!-- Les notifications. -->
                  <ul class="mt-auto space-y-1.5 px-2.5 pb-2">
                    {#each list as n (n.key)}
                      <li class="notif flex gap-2.5 rounded-[1.35rem] bg-white/[0.13] px-3 py-2.5 backdrop-blur-xl">
                        {@render appIcon(n.app)}
                        <div class="min-w-0 flex-1">
                          <p class="flex items-baseline justify-between gap-2">
                            <span class="truncate text-[0.82rem] font-semibold leading-tight">{n.title}</span>
                            <span class="shrink-0 text-[0.7rem] text-ink/55">{t.ago(n.min)}</span>
                          </p>
                          {#if n.sub}<p class="truncate text-[0.72rem] leading-tight text-ink/60">{n.sub}</p>{/if}
                          <p class="line-clamp-2 text-[0.8rem] leading-snug text-ink/90">{n.body}</p>
                        </div>
                      </li>
                    {/each}
                  </ul>

                  <!-- La pile repliée : le reste de la nuit. -->
                  <div class="h-10 shrink-0 px-2.5">
                    {#if night}
                      <div class="stack relative">
                        <div class="mx-2 h-2.5 rounded-b-[1rem] bg-white/[0.09]"></div>
                        <div class="mx-5 h-2 rounded-b-[0.9rem] bg-white/[0.05]"></div>
                        <p class="mt-1 text-center text-[0.7rem] font-medium text-ink/55">{t.more(HIDDEN_COUNT + streamed)}</p>
                      </div>
                    {:else if calm}
                      <p class="sleep text-center font-display text-2xl font-extrabold">{t.sleep}</p>
                    {/if}
                  </div>

                  <!-- Lampe, appareil photo, barre d'accueil. -->
                  <div class="flex shrink-0 items-center justify-between px-10 pb-2 pt-1">
                    <button type="button" aria-label={t.torch} aria-pressed={torch} onclick={() => (torch = !torch)} class="grid h-11 w-11 place-items-center rounded-full backdrop-blur-md transition-colors {torch ? 'bg-white' : 'bg-white/12'}">
                      <svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5 {torch ? 'fill-black' : 'fill-white'}"><path d="M8 2h8v4l-2 3v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V9L8 6V2Zm4 9.5a1 1 0 0 0-1 1v1.5a1 1 0 0 0 2 0v-1.5a1 1 0 0 0-1-1Z" /></svg>
                    </button>
                    <span aria-hidden="true" class="grid h-11 w-11 place-items-center rounded-full bg-white/12 backdrop-blur-md">
                      <svg viewBox="0 0 24 24" class="h-5 w-5 fill-white"><path d="M9.2 4h5.6l1.5 2H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.7l1.5-2ZM12 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" /></svg>
                    </span>
                  </div>
                  <span aria-hidden="true" class="mx-auto mb-2 h-[5px] w-32 shrink-0 rounded-full bg-white/85"></span>
                </div>
              </div>
            </div>
          </div>
      </figure>
    </div>

    <!-- Le salon du staff, dans Discord : la même nuit, vue de l'intérieur. -->
    <div
      {@attach fromAction(swipe, () => ({ onPrev: () => setMobileView('phone') }))}
      class="touch-pan-y lg:col-start-1 lg:row-start-2 lg:block lg:self-start {mobileView === 'chat' ? (viewSwitched ? 'block night-slide-next' : 'block') : 'hidden'}"
    >
      <Surface class="max-w-xl overflow-hidden rounded-3xl shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]">
        <DiscordChannelHeader name={calm ? t.logsChannel : t.staffChannel} />
        {#key calm}
          <div class="chat flex min-h-[22rem] flex-col justify-end py-3">
            {#if calm}
              <Message author="Kotbo" bot avatar={KOTBO_AVATAR} time="02:40" color="#a5b4fc">
                <Embed color="#5865f2" title={t.reportTitle} icon={ktb('stats')} footer={t.reportFooter}
                  description={t.report.map((line) => `**${line.module}** · ${line.text}`).join('\n')}
                />
              </Message>
              <Message author={t.after.author} time={t.after.time} color="#f8a491">{t.after.text}</Message>
            {:else}
              {#each t.staffChat as msg, i (i)}
                <!-- Comme dans Discord : un message qui te mentionne est surligné. -->
                <Message author={msg.author} time={msg.time} color="#f8a491" mentioned={msg.ping}>
                    {#if msg.ping}<Mention name={t.fonda.replace(/^@/, '')} />{' '}{/if}{msg.text}
                </Message>
              {/each}
            {/if}
          </div>
        {/key}
      </Surface>
    </div>
  </div>
</section>

<style>
  .halo {
    background: radial-gradient(closest-side, rgb(255 236 190 / 0.85), rgb(255 226 160 / 0.42) 45%, rgb(255 220 150 / 0.14) 72%, transparent);
  }
  .thumb {
    transition:
      transform 420ms cubic-bezier(0.16, 1, 0.3, 1),
      background-color 420ms ease;
  }
  .notif {
    animation: notif-in 520ms cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  .chat {
    animation: line-in 380ms cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  .stack,
  .focus,
  .sleep {
    animation: line-in 500ms ease both 200ms;
  }
  @media (max-width: 1023px) {
    .night-slide-next {
      animation: night-from-right 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .night-slide-prev {
      animation: night-from-left 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
  }
  @keyframes night-from-right {
    from {
      opacity: 0;
      transform: translateX(18px);
    }
  }
  @keyframes night-from-left {
    from {
      opacity: 0;
      transform: translateX(-18px);
    }
  }
  @keyframes notif-in {
    from {
      opacity: 0;
      transform: translateY(-14px) scale(0.96);
    }
  }
  @keyframes line-in {
    from {
      opacity: 0;
      transform: translateY(4px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .notif,
    .chat,
    .stack,
    .focus,
    .sleep,
    .night-slide-next,
    .night-slide-prev {
      animation: none;
    }
  }
</style>

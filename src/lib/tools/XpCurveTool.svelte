<script lang="ts">
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { BACKGROUNDS, FONTS, xpForLevel, type FontId } from '$lib/playground/rank/draw';
  import RankCanvas from '$lib/playground/rank/RankCanvas.svelte';

  function mee6XpForLevel(level: number): number {
    if (level <= 0) return 0;
    return Math.round((5 / 6) * level * (2 * level * level + 27 * level + 91));
  }

  const TIERS = [5, 10, 20, 30, 50, 75, 100];

  const TEXT = {
    fr: {
      levelLabel: (n: number) => `Niveau cible : ${n}`,
      xpPerMsgLabel: (n: number) => `XP moyenne par message : ${n}`,
      kotboTotal: 'XP totale Kotbo',
      mee6Total: 'XP totale MEE6',
      messagesEst: 'Messages estimés (Kotbo)',
      tierTableTitle: 'Comparatif des paliers clés',
      colLevel: 'Niveau',
      colKotbo: 'XP Kotbo',
      colMee6: 'XP MEE6',
      colMsgs: 'Messages (Kotbo)',
      cardTitle: 'Atelier carte de rang (rendu local)',
      nameLabel: 'Pseudo affiché',
      bgLabel: 'Fond',
      fontLabel: 'Police',
      download: 'Télécharger en PNG',
      cardLabel: (n: number) => `Aperçu carte de rang, niveau ${n}`,
    },
    en: {
      levelLabel: (n: number) => `Target level: ${n}`,
      xpPerMsgLabel: (n: number) => `Average XP per message: ${n}`,
      kotboTotal: 'Kotbo total XP',
      mee6Total: 'MEE6 total XP',
      messagesEst: 'Estimated messages (Kotbo)',
      tierTableTitle: 'Key level milestones',
      colLevel: 'Level',
      colKotbo: 'Kotbo XP',
      colMee6: 'MEE6 XP',
      colMsgs: 'Messages (Kotbo)',
      cardTitle: 'Rank card preview (rendered locally)',
      nameLabel: 'Display name',
      bgLabel: 'Background',
      fontLabel: 'Font',
      download: 'Download PNG',
      cardLabel: (n: number) => `Rank card preview, level ${n}`,
    },
  };

  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);
  const numLocale = $derived(locale === 'fr' ? 'fr-FR' : 'en-US');

  let targetLevel = $state(25);
  let xpPerMsg = $state(20);
  let cardName = $state('Klay');
  let bgId = $state('aurora');
  let fontId = $state<FontId>('default');
  let canvas = $state<HTMLCanvasElement | null>(null);

  const kotboTotal = $derived(xpForLevel(targetLevel));
  const mee6Total = $derived(mee6XpForLevel(targetLevel));
  const estMessages = $derived(Math.ceil(kotboTotal / xpPerMsg));

  function downloadPng() {
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `kotbo-rank-level-${targetLevel}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }
</script>

<div class="space-y-8">
  <div class="tf-card p-5 sm:p-8">
    <div class="grid gap-6 md:grid-cols-2">
      <div>
        <div class="flex items-center justify-between">
          <label for="xp-level" class="text-sm font-semibold text-ink">{t.levelLabel(targetLevel)}</label>
        </div>
        <input id="xp-level" type="range" min="1" max="100" bind:value={targetLevel} class="kotbo-range mt-3 w-full" />
      </div>
      <div>
        <div class="flex items-center justify-between">
          <label for="xp-rate" class="text-sm font-semibold text-ink">{t.xpPerMsgLabel(xpPerMsg)}</label>
        </div>
        <input id="xp-rate" type="range" min="15" max="25" bind:value={xpPerMsg} class="kotbo-range mt-3 w-full" />
      </div>
    </div>

    <div class="mt-6 grid gap-4 sm:grid-cols-3">
      <div class="rounded-2xl border border-line bg-night-3 p-4">
        <p class="text-xs font-semibold uppercase tracking-wider text-fog">{t.kotboTotal}</p>
        <p class="mt-1 font-mono text-2xl font-bold tabular-nums text-glow">{kotboTotal.toLocaleString(numLocale)}</p>
      </div>
      <div class="rounded-2xl border border-line bg-night-3 p-4">
        <p class="text-xs font-semibold uppercase tracking-wider text-fog">{t.mee6Total}</p>
        <p class="mt-1 font-mono text-2xl font-bold tabular-nums text-ink">{mee6Total.toLocaleString(numLocale)}</p>
      </div>
      <div class="rounded-2xl border border-line bg-night-3 p-4">
        <p class="text-xs font-semibold uppercase tracking-wider text-fog">{t.messagesEst}</p>
        <p class="mt-1 font-mono text-2xl font-bold tabular-nums text-ok">{estMessages.toLocaleString(numLocale)}</p>
      </div>
    </div>

    <h3 class="mt-8 text-base font-bold text-ink">{t.tierTableTitle}</h3>
    <div class="mt-3 overflow-x-auto rounded-2xl border border-line bg-night-3">
      <table class="w-full min-w-[26rem] border-collapse text-left text-sm">
        <thead>
          <tr class="border-b border-line text-xs font-semibold uppercase tracking-wider text-fog">
            <th scope="col" class="px-4 py-3">{t.colLevel}</th>
            <th scope="col" class="px-4 py-3">{t.colKotbo}</th>
            <th scope="col" class="px-4 py-3">{t.colMee6}</th>
            <th scope="col" class="px-4 py-3">{t.colMsgs}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-line">
          {#each TIERS as lvl (lvl)}
            {const kXp = $derived(xpForLevel(lvl))}
            <tr>
              <th scope="row" class="px-4 py-2.5 font-mono font-semibold text-ink">{lvl}</th>
              <td class="px-4 py-2.5 font-mono tabular-nums text-glow">{kXp.toLocaleString(numLocale)}</td>
              <td class="px-4 py-2.5 font-mono tabular-nums text-mist">{mee6XpForLevel(lvl).toLocaleString(numLocale)}</td>
              <td class="px-4 py-2.5 font-mono tabular-nums text-mist">{Math.ceil(kXp / xpPerMsg).toLocaleString(numLocale)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>

  <div class="tf-card p-5 sm:p-8">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h3 class="font-display text-xl font-extrabold text-ink">{t.cardTitle}</h3>
      <button type="button" onclick={downloadPng} class="btn btn-primary btn-sm">{t.download}</button>
    </div>

    <div class="mt-5 grid gap-4 sm:grid-cols-3">
      <div>
        <label for="rc-name" class="block text-xs font-semibold uppercase tracking-wider text-fog">{t.nameLabel}</label>
        <input id="rc-name" type="text" maxlength="24" bind:value={cardName} class="mt-1.5 h-11 w-full rounded-xl border border-line-2 bg-night-3 px-3.5 text-sm text-ink focus:border-glow focus:outline-none" />
      </div>
      <div>
        <label for="rc-bg" class="block text-xs font-semibold uppercase tracking-wider text-fog">{t.bgLabel}</label>
        <select id="rc-bg" bind:value={bgId} class="mt-1.5 h-11 w-full rounded-xl border border-line-2 bg-night-3 px-3.5 text-sm text-ink focus:border-glow focus:outline-none">
          {#each BACKGROUNDS as bg (bg.id)}
            <option value={bg.id}>{bg.label[locale]}</option>
          {/each}
        </select>
      </div>
      <div>
        <label for="rc-font" class="block text-xs font-semibold uppercase tracking-wider text-fog">{t.fontLabel}</label>
        <select id="rc-font" bind:value={fontId} class="mt-1.5 h-11 w-full rounded-xl border border-line-2 bg-night-3 px-3.5 text-sm text-ink focus:border-glow focus:outline-none">
          {#each FONTS as f (f.id)}
            <option value={f.id}>{f.label[locale]}</option>
          {/each}
        </select>
      </div>
    </div>

    <div class="stay-dark mt-6 rounded-2xl bg-[#1e1f22] p-2.5">
      <RankCanvas
        bind:canvas
        name={cardName || 'Kotbo'}
        tag="@{(cardName || 'kotbo').toLowerCase().replace(/\s+/g, '')}"
        level={targetLevel}
        progress={0.62}
        rank={1}
        backgroundId={bgId}
        font={fontId}
        avatarSrc="{base}/avatars/you.jpg"
        badges={['quests_50']}
        label={t.cardLabel(targetLevel)}
      />
    </div>
  </div>
</div>

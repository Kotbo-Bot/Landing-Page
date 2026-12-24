<script lang="ts">
  import { getLocale } from '$lib/i18n/state.svelte';

  const TEXT = {
    fr: {
      dateLabel: 'Date et heure locales',
      presetsLabel: 'Raccourcis rapides',
      now: 'Maintenant',
      in1h: '+1 heure',
      tomorrow21: 'Demain 21 h',
      in7d: '+7 jours',
      unixLabel: 'Timestamp Unix (secondes)',
      copy: 'Copier',
      copied: 'Copié',
      copiedAnnounce: (code: string) => `Code copié : ${code}`,
      formats: [
        { code: 'R', label: 'Relatif (compte à rebours)', example: 'il y a / dans…' },
        { code: 'F', label: 'Date et heure complètes', example: 'jour, date et heure' },
        { code: 'f', label: 'Date et heure courtes', example: 'date et heure' },
        { code: 'D', label: 'Date longue', example: 'date complète' },
        { code: 'd', label: 'Date courte', example: 'JJ/MM/AAAA' },
        { code: 'T', label: 'Heure avec secondes', example: 'HH:MM:SS' },
        { code: 't', label: 'Heure courte', example: 'HH:MM' },
      ],
    },
    en: {
      dateLabel: 'Local date and time',
      presetsLabel: 'Quick presets',
      now: 'Now',
      in1h: '+1 hour',
      tomorrow21: 'Tomorrow 9 PM',
      in7d: '+7 days',
      unixLabel: 'Unix timestamp (seconds)',
      copy: 'Copy',
      copied: 'Copied',
      copiedAnnounce: (code: string) => `Copied: ${code}`,
      formats: [
        { code: 'R', label: 'Relative (live countdown)', example: 'in / ago…' },
        { code: 'F', label: 'Full date and time', example: 'weekday, date and time' },
        { code: 'f', label: 'Short date and time', example: 'date and time' },
        { code: 'D', label: 'Long date', example: 'month day, year' },
        { code: 'd', label: 'Short date', example: 'MM/DD/YYYY' },
        { code: 'T', label: 'Long time', example: 'HH:MM:SS' },
        { code: 't', label: 'Short time', example: 'HH:MM' },
      ],
    },
  };

  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);
  const intlLocale = $derived(locale === 'fr' ? 'fr-FR' : 'en-US');

  function toInputValue(d: Date): string {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  // Date par défaut stable au prérendu, puis réglable à la main ou par raccourci.
  let dateValue = $state('2026-12-31T21:00');
  let copiedKey = $state<string | null>(null);
  let copyTimer: ReturnType<typeof setTimeout> | undefined;

  const unix = $derived.by(() => {
    const parsed = new Date(dateValue);
    return Number.isFinite(parsed.getTime()) ? Math.floor(parsed.getTime() / 1000) : 1798747200;
  });

  function applyPreset(kind: 'now' | '1h' | 'tomorrow21' | '7d') {
    const d = new Date();
    if (kind === '1h') d.setHours(d.getHours() + 1);
    else if (kind === 'tomorrow21') {
      d.setDate(d.getDate() + 1);
      d.setHours(21, 0, 0, 0);
    } else if (kind === '7d') {
      d.setDate(d.getDate() + 7);
    }
    dateValue = toInputValue(d);
  }

  function formatPreview(code: string, ts: number, loc: string): string {
    const d = new Date(ts * 1000);
    if (code === 't') return d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
    if (code === 'T') return d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    if (code === 'd') return d.toLocaleDateString(loc);
    if (code === 'D') return d.toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' });
    if (code === 'f') return d.toLocaleString(loc, { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    if (code === 'F') return d.toLocaleString(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    const diffSec = ts - Math.floor(Date.now() / 1000);
    const rtf = new Intl.RelativeTimeFormat(loc, { numeric: 'auto' });
    const abs = Math.abs(diffSec);
    if (abs < 60) return rtf.format(diffSec, 'second');
    if (abs < 3600) return rtf.format(Math.round(diffSec / 60), 'minute');
    if (abs < 86400) return rtf.format(Math.round(diffSec / 3600), 'hour');
    return rtf.format(Math.round(diffSec / 86400), 'day');
  }

  async function copyCode(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      copiedKey = key;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => (copiedKey = null), 1800);
    } catch {
      /* Presse-papiers indisponible : le code reste sélectionnable au clavier. */
    }
  }
</script>

<div class="tf-card p-5 sm:p-8">
  <div class="grid gap-6 md:grid-cols-2">
    <div>
      <label for="ts-input" class="block text-sm font-semibold text-ink">{t.dateLabel}</label>
      <input
        id="ts-input"
        type="datetime-local"
        bind:value={dateValue}
        class="mt-2 h-12 w-full rounded-xl border border-line-2 bg-night-3 px-4 font-mono text-sm text-ink focus:border-glow focus:outline-none"
      />
      <div class="mt-3 flex flex-wrap gap-2" role="group" aria-label={t.presetsLabel}>
        <button type="button" onclick={() => applyPreset('now')} class="min-h-10 rounded-lg border border-line-2 bg-night-3 px-3 text-xs font-semibold text-mist hover:border-glow hover:text-ink">{t.now}</button>
        <button type="button" onclick={() => applyPreset('1h')} class="min-h-10 rounded-lg border border-line-2 bg-night-3 px-3 text-xs font-semibold text-mist hover:border-glow hover:text-ink">{t.in1h}</button>
        <button type="button" onclick={() => applyPreset('tomorrow21')} class="min-h-10 rounded-lg border border-line-2 bg-night-3 px-3 text-xs font-semibold text-mist hover:border-glow hover:text-ink">{t.tomorrow21}</button>
        <button type="button" onclick={() => applyPreset('7d')} class="min-h-10 rounded-lg border border-line-2 bg-night-3 px-3 text-xs font-semibold text-mist hover:border-glow hover:text-ink">{t.in7d}</button>
      </div>
    </div>

    <div>
      <p class="text-sm font-semibold text-ink">{t.unixLabel}</p>
      <div class="mt-2 flex h-12 items-center justify-between gap-3 rounded-xl border border-line-2 bg-night-3 px-4">
        <code class="font-mono text-base font-bold tabular-nums text-glow">{unix}</code>
        <button
          type="button"
          onclick={() => copyCode('unix', String(unix))}
          class="min-h-9 rounded-lg border border-line-2 bg-night-2 px-3 text-xs font-semibold text-ink hover:border-glow"
        >
          {copiedKey === 'unix' ? t.copied : t.copy}
        </button>
      </div>
    </div>
  </div>

  <ul class="mt-8 divide-y divide-line border-t border-line">
    {#each t.formats as fmt (fmt.code)}
      {const tag = $derived(`<t:${unix}:${fmt.code}>`)}
      <li class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="min-w-0">
          <p class="text-sm font-semibold text-ink">{fmt.label}</p>
          <p class="mt-0.5 text-sm text-mist">{formatPreview(fmt.code, unix, intlLocale)}</p>
        </div>
        <div class="flex shrink-0 items-center gap-2">
          <code class="rounded-lg border border-line-2 bg-night-3 px-3 py-2 font-mono text-xs text-ink">{tag}</code>
          <button
            type="button"
            onclick={() => copyCode(fmt.code, tag)}
            class="min-h-10 rounded-lg border border-line-2 bg-night-3 px-3.5 text-xs font-semibold text-ink transition-colors hover:border-glow hover:text-glow"
          >
            {copiedKey === fmt.code ? t.copied : t.copy}
          </button>
        </div>
      </li>
    {/each}
  </ul>

  <p class="sr-only" aria-live="polite">{copiedKey ? t.copiedAnnounce(copiedKey) : ''}</p>
</div>

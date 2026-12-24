<script lang="ts">
  /**
   * Des articles en liste, comme les sujets d'un salon forum Discord : le
   * pictogramme du module (ou sa vignette si `covers`), le titre de l'article,
   * son résumé, puis son étiquette et le temps de lecture.
   */
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { ktb } from '$lib/playground/discord/theme';
  import PostThumb from './PostThumb.svelte';
  import type { Post } from './posts';

  const { posts, covers = false }: { posts: Post[]; covers?: boolean } = $props();

  const TEXT = {
    fr: { pinned: 'Épinglé', minutes: (n: number) => `${n} min de lecture` },
    en: { pinned: 'Pinned', minutes: (n: number) => `${n} min read` },
  };
  const t = $derived(TEXT[getLocale()]);
  const locale = $derived(getLocale());
</script>

<ul class="space-y-3">
  {#each posts as post (post.key)}
    {const text = $derived(post.text[locale])}
    <li>
      <!-- La couleur de la famille du module : le pictogramme, l'étiquette et le survol la prennent. -->
      <a
        href="{base}{post.path[locale]}"
        style="--accent: {post.accent}"
        class="tf-card group grid gap-4 p-5 hover:border-[color-mix(in_srgb,var(--accent)_55%,transparent)] sm:p-6 {covers
          ? 'sm:grid-cols-[9rem_1fr] sm:items-center'
          : 'grid-cols-[2.5rem_1fr] sm:grid-cols-[3rem_1fr]'}"
      >
        {#if covers}
          <PostThumb {post} {locale} class="aspect-[1200/630] w-36 shrink-0 overflow-hidden rounded-xl border border-line bg-night-3 sm:w-full" />
        {:else}
          <img
            src={ktb(post.icon)}
            alt=""
            width="40"
            height="40"
            class="mt-1 h-9 w-9 rounded-[11px] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] p-1.5 ring-1 ring-[color-mix(in_srgb,var(--accent)_28%,transparent)] transition-colors group-hover:bg-[color-mix(in_srgb,var(--accent)_26%,transparent)] sm:h-11 sm:w-11 sm:p-2"
          />
        {/if}
        <span class="flex min-w-0 flex-col">
          {#if post.pinned}
            <span class="mb-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-glow">
              <svg aria-hidden="true" viewBox="0 0 24 24" class="h-4 w-4"><path fill="currentColor" d="M15.1 2.3a1 1 0 0 0-1.6.3L11.4 7 7 8.1a1 1 0 0 0-.47 1.68l3.07 3.07-4.9 4.9a1 1 0 1 0 1.42 1.42l4.9-4.9 3.07 3.07a1 1 0 0 0 1.68-.47l1.1-4.4 4.4-2.1a1 1 0 0 0 .3-1.6Z" /></svg>
              {t.pinned}
            </span>
          {/if}
          <span class="text-balance font-display text-xl font-extrabold leading-snug tracking-tight text-ink sm:text-2xl">{text.h1}</span>
          <span class="mt-2 max-w-3xl leading-relaxed text-fog">{text.description}</span>
          <span class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-fog">
            <!-- L'étiquette du sujet, comme celles des forums Discord. -->
            <span class="inline-flex min-h-6 items-center rounded-full border border-[color-mix(in_srgb,var(--accent)_25%,transparent)] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] px-2.5 py-0.5 text-xs font-semibold text-[color-mix(in_srgb,var(--accent)_50%,var(--color-ink))]">{text.name}</span>
            <span>{t.minutes(text.minutes)}</span>
          </span>
        </span>
      </a>
    </li>
  {/each}
</ul>

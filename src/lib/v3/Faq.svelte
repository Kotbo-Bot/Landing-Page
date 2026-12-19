<script lang="ts">
  /**
   * La FAQ de l'accueil. Le texte vit dans `seo/faq.js` parce qu'il nourrit
   * aussi le JSON-LD `FAQPage`. Les ouvertures sont mesurées par rang
   * (`q0`, `q1`…) : ajouter à la fin, ne pas réordonner.
   */
  import { getLocale } from '$lib/i18n/state.svelte';
  import { HOME_FAQ } from '$lib/seo/faq.js';
  import { DISCORD_URL } from '$lib/product';
  import ChannelHeader from './ChannelHeader.svelte';
  import FaqList from './FaqList.svelte';

  const TEXT = {
    fr: { title: 'T’as encore un doute ? Normal, on te répond', support: 'Le nouveau serveur de support est ouvert', line: 'Pose ta question, signale un bug ou propose une idée.', join: 'Rejoindre le serveur', newTab: '(nouvel onglet)' },
    en: { title: 'Still got a doubt? Fair, here are the answers', support: 'Our new support server is open', line: 'Ask your question, report a bug or suggest an idea.', join: 'Join the server', newTab: '(new tab)' },
  };
  const t = $derived(TEXT[getLocale()]);
  const items = $derived(HOME_FAQ[getLocale()]);
</script>

<section id="faq" aria-labelledby="faq-title" class="mobile-sheet bg-night-2 pb-16 sm:pb-24 lg:pb-32">
  <div class="sticky top-[6.25rem] z-20 rounded-t-[1.5rem] bg-night-2 lg:static lg:rounded-none">
    <div class="mx-auto max-w-7xl px-4 sm:px-6"><ChannelHeader id="faq" /></div>
  </div>
  <div class="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-14 lg:pt-20">
    <div class="max-w-3xl">
    <div>
      <h2 id="faq-title" class="text-balance font-display text-4xl font-black leading-[1.02] tracking-[-0.02em] text-ink sm:text-5xl">{t.title}</h2>
    </div>
    <div class="mt-10"><FaqList {items} /></div>
    <div class="mt-10 flex flex-col gap-4 rounded-3xl border-2 border-[#5865f2] bg-night p-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 class="font-display text-xl font-extrabold text-ink">{t.support}</h3>
        <p class="mt-1 text-sm text-mist">{t.line}</p>
      </div>
      <a href={DISCORD_URL} target="_blank" rel="noopener" class="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-[#5865f2] px-5 text-sm font-bold text-white transition-colors hover:bg-[#4752c4]">{t.join}<span class="sr-only"> {t.newTab}</span></a>
    </div>
    </div>
  </div>
</section>

<script lang="ts">
  /**
   * Le dernier appel. Un aplat indigo plein cadre, la seule fois où la page
   * quitte la nuit : c'est la décision, elle doit se voir de loin. La phrase
   * reprend la promesse du héros (la pile de bots qui s'en va).
   */
  import { base } from '$app/paths';
  import { onMount } from 'svelte';
  import { getLocale } from '$lib/i18n/state.svelte';
  import AddButton from './AddButton.svelte';

  const TEXT = {
    fr: {
      logo: 'Kotbo',
      title: 'Allez, kick les six autres',
      sub: `Gratuit, sans carte bancaire, sans limite de durée. Ton serveur est prêt avant que t’aies fini ton kebab`,
      demo: 'Ou fouille d’abord la démo du dashboard',
    },
    en: {
      logo: 'Kotbo',
      title: 'Go on, kick the other six',
      sub: `Free with no credit card and no time limit. Your server is ready before your food gets cold`,
      demo: 'Or dig through the dashboard demo first',
    },
  };
  const t = $derived(TEXT[getLocale()]);

  /**
   * La signature : le K et son point s'ouvrent en « Kotbo. », une seule fois,
   * quand elle passe à l'écran. La vidéo est rendue sur l'aplat de la section
   * (#4f46e5) pour s'y fondre. Mouvement réduit : l'image finale, sans lecture.
   */
  let video = $state<HTMLVideoElement>();
  let still = $state(false);

  onMount(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      still = true;
      return;
    }
    if (!video) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        video?.play().catch(() => {});
      },
      { threshold: 0.6 },
    );
    watch.observe(video);
    return () => watch.disconnect();
  });
</script>

<section aria-labelledby="final-title" class="mobile-sheet relative overflow-x-clip bg-[#4f46e5]">
  <div class="relative mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:py-36">
    {#if still}
      <img src="{base}/media/kotbo-logo-final.webp" alt={t.logo} width="1200" height="300" class="logo-sign mx-auto mb-4 aspect-[4/1] w-full max-w-2xl sm:mb-8" />
    {:else}
      <div role="img" aria-label={t.logo}>
        <video
          bind:this={video}
          aria-hidden="true"
          class="logo-sign mx-auto mb-4 aspect-[4/1] w-full max-w-2xl sm:mb-8"
          poster="{base}/media/kotbo-logo-poster.webp"
          width="1200"
          height="300"
          muted
          playsinline
          preload="auto"
        >
          <source src="{base}/media/kotbo-logo.webm" type="video/webm" />
          <source src="{base}/media/kotbo-logo.mp4" type="video/mp4" />
        </video>
      </div>
    {/if}
    <h2 id="final-title" class="mx-auto max-w-5xl font-display text-5xl font-black leading-[0.95] tracking-[-0.03em] text-white sm:text-7xl lg:text-8xl">{t.title}</h2>
    <p class="mx-auto mt-6 max-w-xl text-lg text-indigo-100 sm:text-xl">{t.sub}</p>
    <div class="mt-10 flex flex-col items-center gap-5">
      <AddButton content="final" size="lg" tone="white" />
      <a href="/demo/" class="text-base font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">{t.demo}</a>
    </div>
  </div>
</section>

<style>
  /* Un écart de 1 à 2 sur 255 entre la vidéo et l'aplat de la page : on adoucit les bords. */
  .logo-sign {
    mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
  }
</style>

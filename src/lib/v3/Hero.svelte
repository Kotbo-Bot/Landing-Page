<script lang="ts">
  /**
   * Le héros de l'accueil v3. Trois secondes pour répondre à quatre questions :
   *
   * - c'est quoi ? un bot Discord avec un dashboard (dans le H1, c'est aussi la
   *   requête que Google doit lire) ;
   * - pour qui ? les serveurs qui ont un staff à faire tourner ;
   * - pourquoi lui ? il remplace la pile de bots et le tableur, et il gère le
   *   staff, ce que les autres ne font pas ;
   * - je fais quoi ? l'ajouter, ou ouvrir le vrai dashboard en démo.
   *
   * Le texte reste court et parle comme la cible (des admins de serveur, jeunes,
   * qui vivent sur Discord) : le film montre le produit. Sous le film et
   * le texte, sur toute la largeur, les serveurs clients nommés, lus sur l'API
   * (masqués si elle ne répond pas), et la note Top.gg relevée à la main ;
   * près des boutons, les trois
   * réponses aux peurs d'avant l'invitation (prix, carte, droits admin), puis
   * une ligne vers le billet du blog mis en avant (`articles/blog.js`).
   */
  import { onMount } from 'svelte';
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { blogPath } from '$lib/i18n/routes';
  import { publicStats } from '$lib/data/stats.svelte';
  import { TOPGG_RATING, TOPGG_URL } from '$lib/product';
  import AddButton from './AddButton.svelte';
  import HeroVideo from './HeroVideo.svelte';
  import Papicon from '$lib/dash/Papicon.svelte';
  import { Button } from '$lib/dash/ui';
  import { MODULE_COUNT } from './modules';

  const TEXT = {
    fr: {
      h1a: 'Le bot Discord qui gère ton serveur',
      h1b: 'pendant que tu dors',
      sub: `Modo, tickets, niveaux et ton staff, tout au même endroit. Avec ${MODULE_COUNT} modules, ce que tu cherches est sûrement déjà dedans`,
      demo: 'Tester le dashboard',
      blogLabel: 'Blog',
      proof: 'Ils sont déjà dessus',
      loadingServers: 'Chargement des serveurs…',
      members: (n: string) => `${n} membres`,
      newTab: '(nouvel onglet)',
      rating: (n: number) => `Noté ${n}/5 sur Top.gg`,
    },
    en: {
      h1a: 'The Discord bot that runs your server',
      h1b: 'while you sleep',
      sub: `Mod, tickets, levels and your staff, all in one place. With ${MODULE_COUNT} modules, whatever you need is probably already in there`,
      demo: 'Try the dashboard',
      blogLabel: 'Blog',
      proof: 'Already running it',
      loadingServers: 'Loading servers…',
      members: (n: string) => `${n} members`,
      newTab: '(new tab)',
      rating: (n: number) => `Rated ${n}/5 on Top.gg`,
    },
  };

  const t = $derived(TEXT[getLocale()]);
  const locale = $derived(getLocale());
  // Le billet annoncé sous les boutons se choisit dans `vite.config.ts`.
  const teaser = $derived(__HERO_POST__.teaser[locale]);
  const servers = $derived((publicStats.data?.servers ?? []).slice(0, 3));
  const fmt = (n: number) => n.toLocaleString(getLocale() === 'fr' ? 'fr-FR' : 'en-US').replace(/\u202f/g, '\u00a0');

  onMount(() => void publicStats.load());
</script>

<section id="bienvenue" aria-labelledby="hero-title" class="relative bg-night">
  <!-- Le film à gauche, le texte à droite : le produit se voit dès
       l'arrivée, sans défiler. Sur téléphone : titre, film, puis le reste. -->
  <div class="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-12">
    <div class="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-6 sm:gap-y-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:grid-rows-[auto_auto] lg:items-center xl:gap-x-16">
      <h1 id="hero-title" class="font-display text-[2rem] font-black leading-[1.04] tracking-[-0.03em] text-balance text-ink sm:text-6xl lg:col-start-2 lg:row-start-1 lg:self-end lg:text-[2.6rem] xl:text-[3.1rem]">
        {t.h1a}
        {t.h1b}
      </h1>

      <div class="lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <HeroVideo />
      </div>

      <div class="lg:col-start-2 lg:row-start-2 lg:self-start">
        <p class="max-w-md text-base leading-relaxed text-mist text-pretty sm:text-lg">{t.sub}</p>

        <div class="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center">
          <AddButton content="hero" size="lg" />
          <Button variant="secondary" href="/demo/" iconRight="ArrowRight" class="min-h-12 justify-center px-5 text-base sm:min-h-14">
            {t.demo}
          </Button>
        </div>

        <a
          href="{base}{blogPath(__HERO_POST__.slug[locale], locale)}"
          class="group mt-5 inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-2xl border border-line bg-night-2/80 px-3.5 py-2 text-sm transition-colors hover:border-line-2 hover:bg-night-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow sm:rounded-full"
        >
          <span class="shrink-0 rounded-full border border-line-2 bg-night-3 px-2 py-0.5 text-[11px] font-semibold text-glow">{t.blogLabel}</span>
          <span class="min-w-0 font-medium text-ink text-pretty">{teaser}</span>
          <span aria-hidden="true" class="shrink-0 text-fog transition-transform group-hover:translate-x-0.5 group-hover:text-ink">
            <Papicon name="ArrowRight" size={14} />
          </span>
        </a>
      </div>
    </div>

    <!-- Sous la ligne de flottaison : serveurs clients et note Top.gg, bien aérés. -->
    <div class="mt-14 flex flex-col gap-5 border-t border-line/60 pt-8 sm:mt-16 sm:pt-10 lg:flex-row lg:items-center lg:justify-between lg:gap-8">

      {#if publicStats.status === 'loading'}
        <div class="flex items-center justify-between gap-3 sm:hidden" role="status">
          <span class="sr-only">{t.loadingServers}</span>
          <div class="flex min-w-0 items-center gap-3" aria-hidden="true">
            <div class="flex shrink-0 -space-x-2">
              {#each [0, 1, 2] as i (i)}
                <span class="h-8 w-8 rounded-full border-2 border-night bg-night-3 motion-safe:animate-pulse"></span>
              {/each}
            </div>
            <div class="min-w-0 space-y-1.5">
              <span class="block h-3 w-32 rounded-full bg-night-3 motion-safe:animate-pulse"></span>
              <span class="block h-2.5 w-20 rounded-full bg-night-3 motion-safe:animate-pulse"></span>
            </div>
          </div>
          <a href={TOPGG_URL} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-9 shrink-0 items-center rounded-full border border-line-2 bg-night-2 px-3 text-xs font-bold text-ink">
            ★ {TOPGG_RATING}/5<span class="sr-only"> Top.gg {t.newTab}</span>
          </a>
        </div>
      {:else if servers.length}
        <div class="flex items-center justify-between gap-3 sm:hidden">
          <div class="flex min-w-0 items-center gap-3">
            <div class="flex shrink-0 -space-x-2" aria-hidden="true">
              {#each servers as server (server.name)}
                {#if server.iconUrl}
                  <img src={server.iconUrl} alt="" width="32" height="32" class="h-8 w-8 rounded-full border-2 border-night bg-night-3 object-cover" onerror={(e) => ((e.currentTarget as HTMLImageElement).src = `${base}/favicon.svg`)} />
                {:else}
                  <span class="grid h-8 w-8 place-items-center rounded-full border-2 border-night bg-night-4 text-[10px] font-bold text-mist">{server.name.slice(0, 2)}</span>
                {/if}
              {/each}
            </div>
            <div class="min-w-0">
              <p class="truncate text-xs font-semibold text-ink">{servers.map((s) => s.name).join(', ')}</p>
              <p class="text-[11px] text-fog">{t.proof}</p>
            </div>
          </div>
          <a href={TOPGG_URL} target="_blank" rel="noopener noreferrer" class="inline-flex min-h-9 shrink-0 items-center rounded-full border border-line-2 bg-night-2 px-3 text-xs font-bold text-ink">
            ★ {TOPGG_RATING}/5<span class="sr-only"> Top.gg {t.newTab}</span>
          </a>
        </div>
      {/if}

      <div class="hidden w-full flex-col gap-5 sm:flex lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        {#if publicStats.status === 'loading'}
          <p class="shrink-0 text-xs font-semibold uppercase tracking-wide text-fog">{t.proof}</p>
          <ul class="grid gap-4 sm:grid-cols-3 lg:flex lg:flex-1 lg:justify-around lg:gap-6" role="status" aria-label={t.loadingServers}>
            {#each [0, 1, 2] as i (i)}
              <li class="flex min-w-0 items-center gap-3" aria-hidden="true">
                <span class="h-11 w-11 shrink-0 rounded-2xl bg-night-3 motion-safe:animate-pulse"></span>
                <span class="min-w-0 space-y-2">
                  <span class="block h-4 w-24 rounded-full bg-night-3 motion-safe:animate-pulse"></span>
                  <span class="block h-3.5 w-16 rounded-full bg-night-3 motion-safe:animate-pulse"></span>
                </span>
              </li>
            {/each}
          </ul>
        {:else if servers.length}
          <p class="shrink-0 text-xs font-semibold uppercase tracking-wide text-fog">{t.proof}</p>
          <ul class="grid gap-4 sm:grid-cols-3 lg:flex lg:flex-1 lg:justify-around lg:gap-6">
            {#each servers as server (server.name)}
              <li class="flex min-w-0 items-center gap-3">
                {#if server.iconUrl}
                  <img src={server.iconUrl} alt="" width="44" height="44" class="h-11 w-11 shrink-0 rounded-2xl bg-night-3 object-cover" onerror={(e) => ((e.currentTarget as HTMLImageElement).src = `${base}/favicon.svg`)} />
                {:else}
                  <span aria-hidden="true" class="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-night-4 text-sm font-bold text-mist">{server.name.slice(0, 2)}</span>
                {/if}
                <span class="min-w-0">
                  <span class="block truncate font-semibold text-ink">{server.name}</span>
                  <span class="block text-sm tabular-nums text-fog">{t.members(fmt(server.memberCount))}</span>
                </span>
              </li>
            {/each}
          </ul>
        {/if}
        <a href={TOPGG_URL} target="_blank" rel="noopener noreferrer" class="shrink-0 text-sm font-semibold text-ink underline decoration-line-2 underline-offset-4 hover:decoration-ink">{t.rating(TOPGG_RATING)}<span class="sr-only"> {t.newTab}</span></a>
      </div>
    </div>
  </div>
</section>


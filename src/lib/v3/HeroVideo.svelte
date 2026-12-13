<script lang="ts">
  /**
   * Le film de 20 s du héros, hébergé sur Vimeo.
   *
   * Lu en mode `background` : lecture auto, muette, en boucle, sans le lecteur
   * de Vimeo. Nos deux boutons (pause, son) le pilotent par `postMessage`, sans
   * charger le script de Vimeo : la règle « aucun script tiers » tient pour la
   * page, et `dnt=1` empêche le lecteur de poser ses cookies de mesure (la page
   * reste dans l'exemption de la CNIL, voir `funnel.ts`).
   *
   * Le bouton pause est obligatoire (WCAG 2.2.2 : une animation de plus de
   * 5 s doit pouvoir s'arrêter), et le film part en pause quand le visiteur a
   * demandé moins de mouvement. Le cadre reste masqué tant que le film ne joue
   * pas : ni le chargement noir du lecteur, ni son écran « connectez-vous »
   * si la vidéo n'est pas publique sur Vimeo (elle doit être « non
   * répertoriée » ou publique, intégrable sur kotbo.fr). Les boutons
   * n'apparaissent qu'avec elle.
   */
  import { onMount } from 'svelte';
  import { base } from '$app/paths';
  import { getLocale } from '$lib/i18n/state.svelte';
  import { Button } from '$lib/dash/ui';

  const ORIGIN = 'https://player.vimeo.com';
  const SRC = `${ORIGIN}/video/1235376117?background=1&dnt=1&autopause=0&app_id=58479`;

  const TEXT = {
    fr: { title: 'Kotbo en 20 secondes', pause: 'Mettre le film en pause', play: 'Lancer le film', mute: 'Couper le son', unmute: 'Activer le son', volume: 'Volume' },
    en: { title: 'Kotbo in 20 seconds', pause: 'Pause the film', play: 'Play the film', mute: 'Mute', unmute: 'Turn sound on', volume: 'Volume' },
  };
  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);

  let frame = $state<HTMLIFrameElement | null>(null);
  let ready = $state(false);
  let playing = $state(true);
  let muted = $state(true);

  function send(method: string, value?: unknown) {
    // Un objet, pas du JSON en texte : le lecteur ignore les abonnements en texte.
    frame?.contentWindow?.postMessage(value === undefined ? { method } : { method, value }, ORIGIN);
  }

  function togglePlay() {
    playing = !playing;
    send(playing ? 'play' : 'pause');
  }

  let volume = $state(1);

  function toggleSound() {
    muted = !muted;
    if (!muted && volume === 0) volume = 1;
    send('setMuted', muted);
    if (!muted) send('setVolume', volume);
    if (!muted && !playing) togglePlay();
  }

  function setVolume(value: number) {
    volume = value;
    send('setVolume', value);
    // Le curseur à zéro coupe le son ; le monter le rallume.
    if ((value === 0) !== muted) {
      muted = value === 0;
      send('setMuted', muted);
      if (!muted && !playing) togglePlay();
    }
  }

  // Le lecteur peut annoncer `ready` avant que la page n'écoute : on
  // s'abonne aussi au chargement du cadre (par `addEventListener` : un
  // `onload` Svelte deviendrait un gestionnaire en ligne, bloqué par la CSP).
  // S'abonner deux fois est sans effet.
  function listen() {
    send('addEventListener', 'timeupdate');
  }

  onMount(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== ORIGIN || e.source !== frame?.contentWindow) return;
      let data: { event?: string };
      try {
        data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      if (data.event === 'ready') {
        listen();
      } else if (data.event === 'timeupdate' && !ready) {
        // Première image : le film tourne vraiment.
        ready = true;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
          playing = false;
          send('pause');
        }
      }
    };
    window.addEventListener('message', onMessage);
    frame?.addEventListener('load', listen);
    listen();
    return () => {
      window.removeEventListener('message', onMessage);
      frame?.removeEventListener('load', listen);
    };
  });
</script>

<figure class="group relative overflow-hidden rounded-3xl border border-line-2 bg-night-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
  <div class="relative aspect-video">
    <div aria-hidden="true" class="absolute inset-0 transition-opacity duration-500 {ready ? 'opacity-0' : 'opacity-100'}">
      <img
        src="{base}/media/kotbo-film-{locale}-poster.jpg"
        srcset="{base}/media/kotbo-film-{locale}-poster-720.webp 720w, {base}/media/kotbo-film-{locale}-poster-1280.webp 1280w"
        sizes="(min-width: 80rem) 77rem, 100vw"
        alt={t.title}
        width="1280"
        height="720"
        fetchpriority="high"
        class="h-full w-full object-cover"
      />
    </div>
    <iframe
      bind:this={frame}
      src={SRC}
      title={t.title}
      allow="autoplay; fullscreen; picture-in-picture"
      referrerpolicy="strict-origin-when-cross-origin"
      loading="eager"
      tabindex="-1"
      class="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 {ready ? 'opacity-100' : 'opacity-0'}"
    ></iframe>
  </div>

  {#if ready}
    <div class="absolute bottom-2 right-2 flex items-center gap-2 sm:bottom-3 sm:right-3">
      <label class="flex h-11 items-center rounded-full border border-line-2 bg-night/85 px-3 backdrop-blur-md">
        <span class="sr-only">{t.volume}</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={muted ? 0 : volume}
          oninput={(e) => setVolume(Number((e.currentTarget as HTMLInputElement).value))}
          class="kotbo-range w-20 sm:w-24"
        />
      </label>
      <Button
        variant="secondary"
        size="sm"
        icon={muted ? 'VolumeX' : 'Volume2'}
        onclick={toggleSound}
        aria-label={muted ? t.unmute : t.mute}
        class="!rounded-full !bg-night/85 backdrop-blur-md"
      />
      <Button
        variant="secondary"
        size="sm"
        icon={playing ? 'Pause' : 'Play'}
        onclick={togglePlay}
        aria-label={playing ? t.pause : t.play}
        class="!rounded-full !bg-night/85 backdrop-blur-md"
      />
    </div>
  {/if}
</figure>

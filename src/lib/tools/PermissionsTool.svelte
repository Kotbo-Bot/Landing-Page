<script lang="ts">
  import { getLocale } from '$lib/i18n/state.svelte';

  type Perm = { key: string; bit: number; label: { fr: string; en: string }; danger?: boolean };
  type Group = { key: string; label: { fr: string; en: string }; perms: Perm[] };

  const GROUPS: Group[] = [
    {
      key: 'mod',
      label: { fr: 'Modération & membres', en: 'Moderation & members' },
      perms: [
        { key: 'kick', bit: 1, label: { fr: 'Expulser des membres', en: 'Kick Members' } },
        { key: 'ban', bit: 2, label: { fr: 'Bannir des membres', en: 'Ban Members' } },
        { key: 'timeout', bit: 40, label: { fr: 'Exclure temporairement (Timeout)', en: 'Moderate Members (Timeout)' } },
        { key: 'manage_nicknames', bit: 27, label: { fr: 'Gérer les pseudos', en: 'Manage Nicknames' } },
        { key: 'manage_roles', bit: 28, label: { fr: 'Gérer les rôles', en: 'Manage Roles' }, danger: true },
        { key: 'view_audit', bit: 7, label: { fr: 'Voir le journal d’audit', en: 'View Audit Log' } },
      ],
    },
    {
      key: 'text',
      label: { fr: 'Salons textuels & messages', en: 'Text channels & messages' },
      perms: [
        { key: 'view_channel', bit: 10, label: { fr: 'Voir les salons', en: 'View Channels' } },
        { key: 'send_messages', bit: 11, label: { fr: 'Envoyer des messages', en: 'Send Messages' } },
        { key: 'send_threads', bit: 38, label: { fr: 'Envoyer dans les fils', en: 'Send Messages in Threads' } },
        { key: 'manage_threads', bit: 34, label: { fr: 'Gérer les fils', en: 'Manage Threads' } },
        { key: 'manage_messages', bit: 13, label: { fr: 'Gérer les messages', en: 'Manage Messages' } },
        { key: 'embed_links', bit: 14, label: { fr: 'Intégrer des liens (embeds)', en: 'Embed Links' } },
        { key: 'attach_files', bit: 15, label: { fr: 'Joindre des fichiers', en: 'Attach Files' } },
        { key: 'read_history', bit: 16, label: { fr: 'Lire l’historique des messages', en: 'Read Message History' } },
        { key: 'add_reactions', bit: 6, label: { fr: 'Ajouter des réactions', en: 'Add Reactions' } },
        { key: 'use_ext_emojis', bit: 18, label: { fr: 'Utiliser des emojis externes', en: 'Use External Emojis' } },
        { key: 'send_polls', bit: 46, label: { fr: 'Créer des sondages', en: 'Send Polls' } },
      ],
    },
    {
      key: 'server',
      label: { fr: 'Serveur & salons', en: 'Server & channels' },
      perms: [
        { key: 'manage_channels', bit: 4, label: { fr: 'Gérer les salons', en: 'Manage Channels' } },
        { key: 'manage_webhooks', bit: 29, label: { fr: 'Gérer les webhooks', en: 'Manage Webhooks' } },
        { key: 'create_invite', bit: 0, label: { fr: 'Créer une invitation', en: 'Create Instant Invite' } },
        { key: 'manage_events', bit: 33, label: { fr: 'Gérer les événements', en: 'Manage Events' } },
        { key: 'manage_guild', bit: 5, label: { fr: 'Gérer le serveur', en: 'Manage Server' }, danger: true },
        { key: 'administrator', bit: 3, label: { fr: 'Administrateur (déconseillé)', en: 'Administrator (not recommended)' }, danger: true },
      ],
    },
    {
      key: 'voice',
      label: { fr: 'Vocal', en: 'Voice' },
      perms: [
        { key: 'connect', bit: 20, label: { fr: 'Se connecter', en: 'Connect' } },
        { key: 'speak', bit: 21, label: { fr: 'Parler', en: 'Speak' } },
        { key: 'mute_members', bit: 22, label: { fr: 'Couper le micro des membres', en: 'Mute Members' } },
        { key: 'deafen_members', bit: 23, label: { fr: 'Mettre en sourdine des membres', en: 'Deafen Members' } },
        { key: 'move_members', bit: 24, label: { fr: 'Déplacer des membres', en: 'Move Members' } },
      ],
    },
  ];

  const ALL_PERMS = GROUPS.flatMap((g) => g.perms);
  const MOD_PRESET = ['view_channel', 'send_messages', 'send_threads', 'manage_messages', 'embed_links', 'read_history', 'kick', 'ban', 'timeout', 'view_audit'];
  const EVENTS_PRESET = ['view_channel', 'send_messages', 'send_threads', 'embed_links', 'attach_files', 'add_reactions', 'read_history', 'manage_events', 'send_polls'];
  const MINIMAL_PRESET = ['view_channel', 'send_messages', 'embed_links', 'read_history'];

  const TEXT = {
    fr: {
      presets: 'Profils rapides',
      mod: 'Modérateur',
      events: 'Animateur',
      minimal: 'Minimal',
      clear: 'Tout décocher',
      bitfieldLabel: 'Entier de permissions (Bitfield)',
      bitfieldHint: 'Modifiable dans les deux sens : colle un entier existant pour le décoder.',
      clientIdLabel: 'Client ID du bot (facultatif, pour le lien OAuth2)',
      oauthLabel: 'Lien d’invitation OAuth2 généré',
      copy: 'Copier',
      copied: 'Copié',
      adminWarn: 'Administrateur donne accès à tout le serveur, même dans les salons privés.',
    },
    en: {
      presets: 'Quick presets',
      mod: 'Moderator',
      events: 'Events',
      minimal: 'Minimal',
      clear: 'Clear all',
      bitfieldLabel: 'Permissions integer (Bitfield)',
      bitfieldHint: 'Two-way input: paste any existing integer to decode its permissions.',
      clientIdLabel: 'Bot Client ID (optional, to build an OAuth2 link)',
      oauthLabel: 'Generated OAuth2 invite URL',
      copy: 'Copy',
      copied: 'Copied',
      adminWarn: 'Administrator grants full access across the entire server, bypassing channel restrictions.',
    },
  };

  const locale = $derived(getLocale());
  const t = $derived(TEXT[locale]);

  function computeMask(keys: string[]): bigint {
    return keys.reduce((acc, k) => {
      const p = ALL_PERMS.find((x) => x.key === k);
      return p ? acc | (1n << BigInt(p.bit)) : acc;
    }, 0n);
  }

  let mask = $state<bigint>(computeMask(MOD_PRESET));
  let clientId = $state('');
  let copiedWhich = $state<string | null>(null);
  let timer: ReturnType<typeof setTimeout> | undefined;

  const maskStr = $derived(mask.toString());
  const hasAdmin = $derived((mask & (1n << 3n)) !== 0n);
  const oauthUrl = $derived.by(() => {
    const clean = clientId.replace(/\D/g, '');
    if (!clean) return '';
    return `https://discord.com/oauth2/authorize?client_id=${clean}&permissions=${maskStr}&scope=bot%20applications.commands`;
  });

  function hasBit(bit: number): boolean {
    return (mask & (1n << BigInt(bit))) !== 0n;
  }

  function toggleBit(bit: number) {
    mask = mask ^ (1n << BigInt(bit));
  }

  function setFromInput(raw: string) {
    const clean = raw.replace(/\D/g, '');
    try {
      mask = clean ? BigInt(clean) : 0n;
    } catch {
      /* Ignore saisie invalide */
    }
  }

  async function copy(which: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      copiedWhich = which;
      clearTimeout(timer);
      timer = setTimeout(() => (copiedWhich = null), 1800);
    } catch {
      /* Presse-papiers bloqué */
    }
  }
</script>

<div class="tf-card p-5 sm:p-8">
  <div class="flex flex-wrap items-center gap-2" role="group" aria-label={t.presets}>
    <span class="mr-1 text-xs font-semibold uppercase tracking-wider text-fog">{t.presets}</span>
    <button type="button" onclick={() => (mask = computeMask(MOD_PRESET))} class="min-h-10 rounded-lg border border-line-2 bg-night-3 px-3 text-xs font-semibold text-mist hover:border-glow hover:text-ink">{t.mod}</button>
    <button type="button" onclick={() => (mask = computeMask(EVENTS_PRESET))} class="min-h-10 rounded-lg border border-line-2 bg-night-3 px-3 text-xs font-semibold text-mist hover:border-glow hover:text-ink">{t.events}</button>
    <button type="button" onclick={() => (mask = computeMask(MINIMAL_PRESET))} class="min-h-10 rounded-lg border border-line-2 bg-night-3 px-3 text-xs font-semibold text-mist hover:border-glow hover:text-ink">{t.minimal}</button>
    <button type="button" onclick={() => (mask = 0n)} class="min-h-10 rounded-lg border border-line bg-night-3 px-3 text-xs font-semibold text-fog hover:text-ink">{t.clear}</button>
  </div>

  <div class="mt-6 grid gap-5 md:grid-cols-2">
    <div>
      <label for="perm-bitfield" class="block text-sm font-semibold text-ink">{t.bitfieldLabel}</label>
      <div class="mt-2 flex gap-2">
        <input
          id="perm-bitfield"
          type="text"
          inputmode="numeric"
          value={maskStr}
          oninput={(e) => setFromInput((e.currentTarget as HTMLInputElement).value)}
          class="h-12 min-w-0 flex-1 rounded-xl border border-line-2 bg-night-3 px-4 font-mono text-base font-bold text-glow focus:border-glow focus:outline-none"
        />
        <button
          type="button"
          onclick={() => copy('mask', maskStr)}
          class="min-h-12 rounded-xl border border-line-2 bg-night-3 px-4 text-xs font-semibold text-ink hover:border-glow"
        >
          {copiedWhich === 'mask' ? t.copied : t.copy}
        </button>
      </div>
      <p class="mt-1.5 text-xs text-fog">{t.bitfieldHint}</p>
    </div>

    <div>
      <label for="perm-client-id" class="block text-sm font-semibold text-ink">{t.clientIdLabel}</label>
      <input
        id="perm-client-id"
        type="text"
        inputmode="numeric"
        placeholder="1481651387317354598"
        bind:value={clientId}
        class="mt-2 h-12 w-full rounded-xl border border-line-2 bg-night-3 px-4 font-mono text-sm text-ink placeholder:text-fog/60 focus:border-glow focus:outline-none"
      />
      {#if oauthUrl}
        <div class="mt-2 flex items-center gap-2 rounded-xl border border-line-2 bg-night-3 px-3 py-2">
          <code class="min-w-0 flex-1 truncate font-mono text-xs text-mist">{oauthUrl}</code>
          <button type="button" onclick={() => copy('oauth', oauthUrl)} class="min-h-9 shrink-0 rounded-lg border border-line-2 bg-night-2 px-3 text-xs font-semibold text-ink hover:border-glow">
            {copiedWhich === 'oauth' ? t.copied : t.copy}
          </button>
        </div>
      {/if}
    </div>
  </div>

  {#if hasAdmin}
    <p class="mt-4 rounded-xl border border-alarm/40 bg-alarm/10 px-4 py-3 text-sm font-medium text-alarm">{t.adminWarn}</p>
  {/if}

  <div class="mt-8 grid gap-6 md:grid-cols-2">
    {#each GROUPS as group (group.key)}
      <fieldset class="rounded-2xl border border-line bg-night-3/60 p-4">
        <legend class="px-1 text-xs font-semibold uppercase tracking-wider text-fog">{group.label[locale]}</legend>
        <ul class="mt-2 space-y-1">
          {#each group.perms as perm (perm.key)}
            {const checked = $derived(hasBit(perm.bit))}
            <li>
              <label class="flex min-h-10 cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-night-4">
                <input
                  type="checkbox"
                  {checked}
                  onchange={() => toggleBit(perm.bit)}
                  class="h-4 w-4 rounded accent-[#4f46e5]"
                />
                <span class="{perm.danger && checked ? 'font-semibold text-alarm' : 'text-ink'}">{perm.label[locale]}</span>
              </label>
            </li>
          {/each}
        </ul>
      </fieldset>
    {/each}
  </div>
</div>

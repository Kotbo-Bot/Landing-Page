/**
 * Données des comparatifs et pages « Alternatives » (`/comparatif`, `/alternatives/<slug>`).
 *
 * JavaScript simple plutôt que TypeScript : `seo/jsonld.js` l'importe au build
 * pour la CSP (Node pur sans Vite ni alias `$lib`). `llms-full.txt` et les
 * pages Svelte le lisent aussi.
 *
 * Les prix concurrents sont des ordres de grandeur relevés sur leurs pages
 * publiques en septembre 2026 (alignés sur `v3/Receipt.svelte`) : toujours
 * datés et annoncés approximatifs.
 */

/** @typedef {{ label: string, kotbo: string, other: string }} CompareRow */
/** @typedef {{ title: string, body: string }} CompareItem */
/**
 * @typedef {{
 *   title: string,
 *   description: string,
 *   h1: string,
 *   lead: string,
 *   tldr: string,
 *   rows: CompareRow[],
 *   whySwitch: CompareItem[],
 *   whenKeep: string[],
 *   steps: CompareItem[],
 *   faq: { q: string, a: string }[],
 * }} AlternativeText
 */
/** @typedef {{ slug: string, competitor: string, icon: string | null, accent: string, text: { fr: AlternativeText, en: AlternativeText } }} Alternative */

export const COMPARE_MATRIX = {
  fr: {
    headers: ['Fonctionnalité', 'Kotbo', 'MEE6', 'DraftBot', 'Dyno', 'Carl-bot', 'Ticket Tool', 'RaidProtect'],
    rows: [
      ['Modération & AutoMod', 'Gratuit', 'Gratuit (limité)', 'Gratuit', 'Gratuit', 'Gratuit', 'Non', 'Gratuit'],
      ['Anti-raid & anti-nuke', 'Gratuit (Shield)', 'Payant', 'Basique', 'Limité', 'Basique', 'Non', 'Gratuit'],
      ['Détection doubles comptes', 'Gratuit', 'Non', 'Non', 'Non', 'Non', 'Non', 'Partiel (anti-spam)'],
      ['Tickets avec formulaire web & e-mail', 'Gratuit', 'Payant', 'Non', 'Non', 'Non', 'Payant (limites en gratuit)', 'Non'],
      ['Niveaux & XP sans pub', 'Gratuit + import MEE6/DraftBot', 'Payant (rôles bloqués)', 'Gratuit', 'Non', 'Non', 'Non', 'Non'],
      ['Gestion du staff (hiérarchies, absences, évaluations)', 'Inclus (Plus)', 'Non', 'Non', 'Non', 'Non', 'Non', 'Non'],
      ['Modération IA (toxicité & climat)', 'Inclus (Plus, AegisAI)', 'Payant (IA générative)', 'Non', 'Non', 'Non', 'Non', 'Non'],
      ['Serveur MCP (Claude, ChatGPT, Gemini)', 'Inclus (Plus, 300+ outils)', 'Non', 'Non', 'Non', 'Non', 'Non', 'Non'],
      ['Site communautaire & boutique', 'Inclus (Plus)', 'Non', 'Non', 'Non', 'Non', 'Non', 'Non'],
      ['Interface & support en français', 'Natifs (conçu en France)', 'Traduit', 'Natifs (France)', 'Anglais surtout', 'Anglais', 'Anglais', 'Natifs (France)'],
      ['Offre complète (ordre de grandeur, sept. 2026)', '5 €/mois HT (2,50 €/mois à l’an)', '≈ 12 €/mois', '≈ 5 €/mois', '≈ 5 €/mois', '≈ 5 €/mois', '≈ 7 €/mois', 'Gratuit (avec options)'],
    ],
  },
  en: {
    headers: ['Feature', 'Kotbo', 'MEE6', 'DraftBot', 'Dyno', 'Carl-bot', 'Ticket Tool', 'RaidProtect'],
    rows: [
      ['Moderation & AutoMod', 'Free', 'Free (limited)', 'Free', 'Free', 'Free', 'No', 'Free'],
      ['Anti-raid & anti-nuke', 'Free (Shield)', 'Paid', 'Basic', 'Limited', 'Basic', 'No', 'Free'],
      ['Alt account detection', 'Free', 'No', 'No', 'No', 'No', 'No', 'Partial (anti-spam)'],
      ['Tickets with web form & email', 'Free', 'Paid', 'No', 'No', 'No', 'Paid (caps on free)', 'No'],
      ['Levels & XP without ads', 'Free + MEE6/DraftBot import', 'Paid (role rewards locked)', 'Free', 'No', 'No', 'No', 'No'],
      ['Staff management (ranks, absences, reviews)', 'Included (Plus)', 'No', 'No', 'No', 'No', 'No', 'No'],
      ['AI moderation (toxicity & server mood)', 'Included (Plus, AegisAI)', 'Paid (generative AI)', 'No', 'No', 'No', 'No', 'No'],
      ['MCP server (Claude, ChatGPT, Gemini)', 'Included (Plus, 300+ tools)', 'No', 'No', 'No', 'No', 'No', 'No'],
      ['Community website & shop', 'Included (Plus)', 'No', 'No', 'No', 'No', 'No', 'No'],
      ['French & English support', 'Native FR & EN', 'EN + translations', 'FR & EN', 'English-first', 'English', 'English', 'FR & EN'],
      ['Full plan (approx., Sept 2026)', '€5/mo excl. VAT (€2.50/mo yearly)', '≈ €12/mo', '≈ €5/mo', '≈ €5/mo', '≈ €5/mo', '≈ €7/mo', 'Free (with paid extras)'],
    ],
  },
};

export const COMPARE_FAQ = {
  fr: [
    {
      q: 'Quel est le meilleur bot Discord tout-en-un gratuit en français ?',
      a: 'Kotbo couvre gratuitement et sans limite de durée la modération, AutoMod, Shield (anti-raid), la détection de doubles comptes, les logs, l’accueil, les tickets, les niveaux, les giveaways, les suggestions et les alertes Twitch/YouTube. Le bot, le dashboard et le support sont conçus en français et hébergés dans l’Union européenne.',
    },
    {
      q: 'Peut-on remplacer plusieurs bots (MEE6, Dyno, Ticket Tool, Wick) par Kotbo ?',
      a: 'Oui. Kotbo regroupe 58 modules dans un même dashboard et un seul jeu de permissions sans demander le droit Administrateur. Les sanctions, les tickets, les niveaux et les dossiers doubles comptes d’un membre se consultent sur une même fiche.',
    },
    {
      q: 'Mes membres perdent-ils leurs niveaux si je quitte MEE6 ou DraftBot ?',
      a: 'Non. L’onglet Importer du module Niveaux récupère les classements publics de MEE6, DraftBot et Lurkr, ainsi que Tatsu par clé API ou un fichier JSON. Kotbo permet aussi de caler sa courbe d’XP sur celle de MEE6 (à moins de 6 % près).',
    },
    {
      q: 'Quand vaut-il mieux garder un bot spécialisé à côté de Kotbo ?',
      a: 'Si ton serveur dépend d’une fonction très spécifique d’un bot existant (par exemple une économie inter-serveurs publique comme Dank Memer ou des habitudes bien ancrées), tu peux garder les deux bots ensemble en coupant simplement les modules en double.',
    },
  ],
  en: [
    {
      q: 'What is the best free all-in-one Discord bot?',
      a: 'Kotbo covers moderation, AutoMod, Shield anti-raid, alt account detection, logs, welcome messages, tickets, levels, giveaways, suggestions, and Twitch/YouTube alerts for free with no time limit. The bot and web dashboard run in English and French, hosted in the European Union.',
    },
    {
      q: 'Can Kotbo replace MEE6, Dyno, Ticket Tool and Wick at once?',
      a: 'Yes. Kotbo packs 58 modules into one web dashboard and one permission set without asking for Administrator. Sanctions, tickets, levels and alt account links for a member live on the same profile.',
    },
    {
      q: 'Do members lose their levels when switching from MEE6 or DraftBot?',
      a: 'No. The Import tab in Kotbo’s Leveling module reads public leaderboards from MEE6, DraftBot and Lurkr, Tatsu via API key, or a JSON file. Kotbo can also align its XP curve with MEE6 (within 6%).',
    },
    {
      q: 'When should I keep a specialized bot alongside Kotbo?',
      a: 'If your server relies on a niche mechanic from a specialist bot (for example a global cross-server economy like Dank Memer), you can run both bots side by side by disabling overlapping modules.',
    },
  ],
};

/** @type {Alternative[]} */
export const ALTERNATIVES = [
  {
    slug: 'mee6',
    competitor: 'MEE6',
    icon: '/bots/mee6.png',
    accent: '#60a5fa',
    text: {
      fr: {
        title: 'Alternative à MEE6 gratuite et en français : Kotbo vs MEE6',
        description:
          'Comparer Kotbo et MEE6 : niveaux et rôles de récompense gratuits, import du classement MEE6 sans perte d’XP, modération, tickets et gestion du staff dès 0 €.',
        h1: 'Alternative à MEE6 : garder les niveaux, débloquer ce que MEE6 verrouille',
        lead: 'Beaucoup de serveurs gardent MEE6 par peur de perdre leurs niveaux, tout en payant environ 12 €/mois pour des fonctions basiques. Kotbo importe ton classement MEE6 et offre gratuitement les rôles de niveau, les tickets, l’AutoMod et l’anti-raid.',
        tldr: 'Kotbo est une alternative directe à MEE6 : les niveaux, rôles de récompense, AutoMod, logs et tickets sont inclus dans l’offre gratuite sans limite de durée, l’import du classement MEE6 se fait en quelques clics sans perdre la progression, et l’offre complète Plus (staff, IA AegisAI, serveur MCP, site web) coûte 5 € HT/mois ou 30 € HT/an.',
        rows: [
          { label: 'Rôles de récompense par niveau', kotbo: 'Gratuit, sans limite', other: 'Payant (Premium)' },
          { label: 'Import des niveaux existants', kotbo: 'Import natif depuis classement public MEE6', other: 'Verrouillé sur MEE6' },
          { label: 'Courbe d’XP', kotbo: 'Calable sur celle de MEE6 (< 6 %)', other: 'Propriétaire' },
          { label: 'Tickets support & formulaire web', kotbo: 'Gratuit', other: 'Payant' },
          { label: 'Protection anti-raid & doubles comptes', kotbo: 'Gratuit (Shield)', other: 'Limité / Payant' },
          { label: 'Gestion du staff (absences, grades, évaluations)', kotbo: 'Inclus dans Plus', other: 'Absent' },
          { label: 'Serveur MCP (Claude, ChatGPT, Gemini)', kotbo: 'Inclus dans Plus (300+ outils)', other: 'Absent' },
          { label: 'Prix de l’offre complète (sept. 2026)', kotbo: '5 €/mois HT (2,50 €/mois à l’an)', other: '≈ 12 €/mois' },
        ],
        whySwitch: [
          { title: 'Rôles de niveau et messages personnalisés gratuits', body: 'Sur Kotbo, le module Niveaux ne cache pas les rôles de récompense ni la carte de rang derrière un abonnement.' },
          { title: 'Import direct sans repartir de zéro', body: 'Rends le classement MEE6 public cinq minutes, importe les niveaux et l’avancement dans Kotbo, puis coupe les annonces MEE6.' },
          { title: 'Plus qu’un bot de niveaux', body: 'Kotbo remplace aussi ton bot de tickets, ton anti-raid et ton tableur de modération.' },
        ],
        whenKeep: [
          'Si tu as déjà payé un abonnement MEE6 à vie (Lifetime) et que tu n’as besoin ni de tickets, ni de doubles comptes, ni de gestion du staff.',
          'Si tu utilises des plugins très spécifiques de MEE6 liés au Web3/NFT que Kotbo ne propose pas.',
        ],
        steps: [
          { title: 'Ajoute Kotbo sans couper MEE6', body: 'Laisse d’abord les annonces de niveau éteintes sur Kotbo pour éviter les doubles messages.' },
          { title: 'Rends le classement MEE6 public', body: 'Dans les réglages Levels de MEE6, active temporairement le classement public.' },
          { title: 'Importe dans Kotbo', body: 'Dashboard Kotbo → Niveaux → Importer → MEE6. Vérifie quelques membres puis recrée les rôles de niveau.' },
          { title: 'Désactive MEE6 puis retire-le', body: 'Coupe les modules MEE6 un par un en activant leurs équivalents dans Kotbo.' },
        ],
        faq: [
          { q: 'L’import des niveaux MEE6 dans Kotbo est-il gratuit ?', a: 'Oui. Le module Niveaux et son onglet d’import font partie de l’offre gratuite de Kotbo.' },
          { q: 'Kotbo demande-t-il la permission Administrateur comme beaucoup de bots ?', a: 'Non. Chaque permission Discord demandée est listée une par une selon les modules.' },
          { q: 'Combien économise un serveur qui remplace MEE6 par Kotbo ?', a: 'En offre gratuite, 100 % de la facture MEE6. Avec Kotbo Plus à l’année (2,50 €/mois HT), tu économises environ 9,50 €/mois par rapport à MEE6 Premium (≈ 12 €/mois).' },
        ],
      },
      en: {
        title: 'Free MEE6 alternative: Kotbo vs MEE6 comparison',
        description:
          'Compare Kotbo and MEE6: free level role rewards, one-click MEE6 leaderboard import without losing XP, moderation, tickets, and staff management from €0.',
        h1: 'MEE6 alternative: keep your levels, unlock what MEE6 paywalls',
        lead: 'Most servers stay on MEE6 out of fear of resetting member XP, while paying roughly €12/month for core features. Kotbo imports your MEE6 leaderboard and keeps level roles, tickets, AutoMod and anti-raid free.',
        tldr: 'Kotbo is a direct MEE6 alternative: leveling, role rewards, AutoMod, logs and tickets are free with no time limit, public MEE6 leaderboards import cleanly without resetting levels, and the full Plus plan (staff tools, AegisAI, MCP server, community site) is €5/month excl. VAT or €30/year.',
        rows: [
          { label: 'Level role rewards', kotbo: 'Free, unlimited', other: 'Paid (Premium)' },
          { label: 'Import existing levels', kotbo: 'Native import from public MEE6 leaderboard', other: 'Locked in MEE6' },
          { label: 'XP curve', kotbo: 'Can match MEE6 curve (< 6%)', other: 'Proprietary' },
          { label: 'Support tickets & web form', kotbo: 'Free', other: 'Paid' },
          { label: 'Anti-raid & alt detection', kotbo: 'Free (Shield)', other: 'Limited / Paid' },
          { label: 'Staff management (absences, ranks, reviews)', kotbo: 'Included in Plus', other: 'Not available' },
          { label: 'MCP server (Claude, ChatGPT, Gemini)', kotbo: 'Included in Plus (300+ tools)', other: 'Not available' },
          { label: 'Full plan price (Sept 2026)', kotbo: '€5/mo excl. VAT (€2.50/mo yearly)', other: '≈ €12/mo' },
        ],
        whySwitch: [
          { title: 'Free level roles and rank cards', body: 'Kotbo does not paywall role rewards or rank card customization.' },
          { title: 'Direct import without resetting XP', body: 'Make your MEE6 leaderboard public for five minutes, import levels and progress into Kotbo, then turn off MEE6.' },
          { title: 'More than a leveling bot', body: 'Kotbo also replaces your ticket bot, anti-raid bot and staff spreadsheets.' },
        ],
        whenKeep: [
          'If you already bought a MEE6 Lifetime plan and do not need tickets, alt detection, or staff management.',
          'If your community relies on MEE6-specific Web3/NFT plugins that Kotbo does not offer.',
        ],
        steps: [
          { title: 'Add Kotbo alongside MEE6', body: 'Keep level-up announcements off in Kotbo at first to avoid duplicate messages.' },
          { title: 'Set MEE6 leaderboard to public', body: 'Enable the public leaderboard option in MEE6 Levels settings.' },
          { title: 'Import into Kotbo', body: 'Dashboard → Leveling → Import → MEE6. Check a few members and bind role rewards.' },
          { title: 'Turn off MEE6 and remove it', body: 'Switch features over one by one, then kick the unused bot.' },
        ],
        faq: [
          { q: 'Is importing MEE6 levels into Kotbo free?', a: 'Yes. The Leveling module and its importer are included in Kotbo’s free plan.' },
          { q: 'Does Kotbo ask for Administrator permission?', a: 'No. Permissions are requested individually per module.' },
          { q: 'How much does switching from MEE6 save?', a: 'Up to 100% on the free tier, or roughly €9.50/month when using Kotbo Plus billed yearly (€2.50/month excl. VAT vs ≈ €12/month).' },
        ],
      },
    },
  },
  {
    slug: 'draftbot',
    competitor: 'DraftBot',
    icon: '/bots/draftbot.png',
    accent: '#2dd4bf',
    text: {
      fr: {
        title: 'Alternative à DraftBot : Kotbo vs DraftBot, bot français',
        description:
          'Comparer Kotbo et DraftBot : deux bots Discord français, mais Kotbo ajoute tickets, gestion du staff complète, doubles comptes, serveur MCP et import DraftBot.',
        h1: 'Alternative à DraftBot : tout le communautaire, plus les tickets et le staff',
        lead: 'DraftBot est une référence francophone pour l’accueil, les niveaux et les rôles à réaction. Quand ton serveur grossit et qu’il faut des tickets, un vrai suivi du staff et une protection anti-raid poussée, Kotbo prend le relais et importe tes niveaux DraftBot.',
        tldr: 'Kotbo est une alternative française à DraftBot : il reprend gratuitement la modération, les niveaux (avec import direct du classement DraftBot), l’accueil et les rôles à réaction, tout en ajoutant les tickets support, la détection de doubles comptes, la gestion complète du staff et un serveur MCP IA.',
        rows: [
          { label: 'Origine et langue', kotbo: 'France, FR/EN natif, hébergé UE', other: 'France, FR/EN natif' },
          { label: 'Import des niveaux DraftBot', kotbo: 'Natif depuis le classement public', other: 'Source d’origine' },
          { label: 'Tickets support & formulaire web', kotbo: 'Gratuit', other: 'Absent' },
          { label: 'Détection des doubles comptes', kotbo: 'Gratuit', other: 'Absent' },
          { label: 'Gestion du staff (hiérarchies, absences, évaluations)', kotbo: 'Inclus (Plus)', other: 'Absent' },
          { label: 'Modération IA & serveur MCP', kotbo: 'Inclus (Plus)', other: 'Absent' },
          { label: 'Site communautaire & boutique', kotbo: 'Inclus (Plus)', other: 'Absent' },
          { label: 'Offre payante (sept. 2026)', kotbo: '5 €/mois HT (2,50 €/mois à l’an)', other: '≈ 5 €/mois' },
        ],
        whySwitch: [
          { title: 'Un seul bot français au lieu de trois', body: 'Plus besoin d’ajouter Ticket Tool pour le support ou Wick pour la sécurité à côté de DraftBot.' },
          { title: 'Import natif des niveaux DraftBot', body: 'Kotbo lit le classement web public de DraftBot pour reprendre les niveaux atteints par tes membres.' },
          { title: 'Gestion de l’équipe de modération', body: 'Fiches modérateurs, absences validées, réunions, tâches et candidatures directement dans le dashboard.' },
        ],
        whenKeep: [
          'Si ton serveur tourne déjà très bien avec DraftBot pour un petit groupe sans tickets ni équipe de modération à coordonner.',
        ],
        steps: [
          { title: 'Invite Kotbo sur le serveur', body: 'Sans retirer DraftBot immédiatement.' },
          { title: 'Importe le classement DraftBot', body: 'Dashboard Kotbo → Niveaux → Importer → DraftBot.' },
          { title: 'Active les tickets et la sécurité', body: 'Configure tes panneaux de tickets, AutoMod et Shield avant de couper les doublons sur DraftBot.' },
        ],
        faq: [
          { q: 'Kotbo sait-il reprendre les niveaux depuis DraftBot ?', a: 'Oui, l’onglet Importer du module Niveaux lit directement le classement public de ton serveur sur DraftBot.' },
          { q: 'Les données restent-elles en Europe comme avec un bot français ?', a: 'Oui, la base et l’infrastructure applicative de Kotbo sont hébergées en Allemagne (Union européenne) avec un DPA RGPD public.' },
        ],
      },
      en: {
        title: 'DraftBot alternative: Kotbo vs DraftBot comparison',
        description:
          'Compare Kotbo and DraftBot: native DraftBot leaderboard import, support tickets, alt account detection, staff management and MCP server.',
        h1: 'DraftBot alternative: keep levels, add tickets, alt detection and staff tools',
        lead: 'DraftBot handles welcome messages, levels and reaction roles well. When your server outgrows that and needs support tickets, alt detection and real staff workflows, Kotbo imports your DraftBot levels and covers all 58 modules.',
        tldr: 'Kotbo is a full DraftBot alternative: it covers moderation, leveling (with direct DraftBot leaderboard import), welcome messages and reaction roles for free, while adding support tickets, alt account detection, staff management, AI moderation and an MCP server.',
        rows: [
          { label: 'Languages & hosting', kotbo: 'Native EN/FR, EU-hosted', other: 'Native FR/EN' },
          { label: 'DraftBot level import', kotbo: 'Native from public leaderboard', other: 'Original source' },
          { label: 'Support tickets & web form', kotbo: 'Free', other: 'Not available' },
          { label: 'Alt account detection', kotbo: 'Free', other: 'Not available' },
          { label: 'Staff management', kotbo: 'Included (Plus)', other: 'Not available' },
          { label: 'AI moderation & MCP server', kotbo: 'Included (Plus)', other: 'Not available' },
          { label: 'Paid plan (Sept 2026)', kotbo: '€5/mo excl. VAT (€2.50/mo yearly)', other: '≈ €5/mo' },
        ],
        whySwitch: [
          { title: 'No extra bot for tickets or security', body: 'Replace DraftBot plus your ticket and anti-raid bots with one dashboard.' },
          { title: 'Direct DraftBot level import', body: 'Keep member level progression using DraftBot’s public leaderboard.' },
          { title: 'Built for growing mod teams', body: 'Staff absences, evaluations, recruitment forms and sanction dossiers stay in one place.' },
        ],
        whenKeep: [
          'If your server is small, already set up on DraftBot, and does not need tickets, alt detection or staff workflows.',
        ],
        steps: [
          { title: 'Add Kotbo first', body: 'Keep DraftBot active until import is verified.' },
          { title: 'Import DraftBot leaderboard', body: 'Go to Leveling → Import → DraftBot in Kotbo’s dashboard.' },
          { title: 'Enable tickets and moderation', body: 'Switch off overlapping DraftBot modules once tested.' },
        ],
        faq: [
          { q: 'Can Kotbo import levels from DraftBot?', a: 'Yes. Kotbo reads your server’s public DraftBot leaderboard directly from the Leveling Import tab.' },
          { q: 'Are tickets free on Kotbo?', a: 'Yes, support tickets with transcripts and web forms are included in the free plan.' },
        ],
      },
    },
  },
  {
    slug: 'dyno',
    competitor: 'Dyno',
    icon: '/bots/dyno.png',
    accent: '#fb923c',
    text: {
      fr: {
        title: 'Alternative à Dyno en français : Kotbo vs Dyno',
        description:
          'Comparer Kotbo et Dyno : modération, AutoMod, logs détaillés, plus tickets, anti-raid Shield, détection doubles comptes et gestion du staff en français.',
        h1: 'Alternative à Dyno : modération complète, tickets et staff en français',
        lead: 'Dyno est un classique de la modération Discord, mais son interface reste centrée sur l’anglais et ne couvre ni les tickets avancés, ni les doubles comptes, ni la gestion du staff. Kotbo reprend la configuration de base au démarrage et va beaucoup plus loin.',
        tldr: 'Kotbo remplace Dyno avec un dashboard 100 % en français, des sanctions avec preuves, AutoMod, Shield anti-raid, logs avant/après, tickets support et niveaux gratuits. À l’installation, Kotbo repère la présence de Dyno pour proposer de reprendre le salon de logs et les rôles visibles.',
        rows: [
          { label: 'Langue du bot et dashboard', kotbo: 'Français & Anglais natifs', other: 'Anglais principalement' },
          { label: 'Modération, AutoMod, logs détaillés', kotbo: 'Gratuit', other: 'Gratuit (options en Premium)' },
          { label: 'Reprise config à l’installation', kotbo: 'Détecte Dyno (salon de logs, rôles)', other: 'Configuration manuelle' },
          { label: 'Tickets & appels de ban par formulaire', kotbo: 'Gratuit (tickets) / Inclus (appels)', other: 'Modules limités / absents' },
          { label: 'Détection de doubles comptes', kotbo: 'Gratuit', other: 'Absent' },
          { label: 'Niveaux, économie, giveaways', kotbo: 'Inclus', other: 'Limité / absent' },
          { label: 'Gestion du staff & serveur MCP', kotbo: 'Inclus (Plus)', other: 'Absent' },
          { label: 'Prix Premium (sept. 2026)', kotbo: '5 €/mois HT (2,50 €/mois à l’an)', other: '≈ 5 €/mois' },
        ],
        whySwitch: [
          { title: 'Casier membre et preuves archivées', body: 'Chaque sanction garde motif, auteur, captures et transcriptions, reliés aux tickets et alertes doubles comptes.' },
          { title: 'Zéro barrière de langue pour ton staff', body: 'Toute ton équipe francophone gère les réglages dans un dashboard clair en français.' },
          { title: 'Reprise assistée', body: 'Lors de l’installation, Kotbo repère Dyno et propose de réutiliser tes salons de logs existants.' },
        ],
        whenKeep: [
          'Si ton équipe est exclusivement anglophone et utilise déjà des commandes personnalisées très anciennes écrites dans le langage de template Dyno.',
        ],
        steps: [
          { title: 'Lance l’installation Kotbo', body: 'Kotbo repère les salons de logs utilisés par Dyno dès l’arrivée sur le serveur.' },
          { title: 'Configure AutoMod et Sanctions', body: 'Active les filtres, les poids par sanction et les logs par type.' },
          { title: 'Coupe Dyno une fois validé', body: 'Évite les doubles réponses d’AutoMod avant de retirer Dyno.' },
        ],
        faq: [
          { q: 'Kotbo reprend-il le salon de logs de Dyno ?', a: 'Oui, à l’installation, Kotbo détecte les bots connus comme Dyno et propose de reprendre le salon de logs sans rien appliquer sans ton accord.' },
          { q: 'Les logs de messages supprimés et modifiés sont-ils gratuits ?', a: 'Oui, le module Logs Discord est gratuit et permet de choisir un salon par type d’événement.' },
        ],
      },
      en: {
        title: 'Dyno alternative: Kotbo vs Dyno comparison',
        description:
          'Compare Kotbo and Dyno: moderation, AutoMod, logs, plus free support tickets, alt account detection, staff workflows and AI moderation.',
        h1: 'Dyno alternative: moderation with tickets, alt detection and staff workflows',
        lead: 'Dyno is a long-standing moderation bot, yet servers still need extra bots for tickets, leveling, alt detection and staff coordination. Kotbo spots Dyno during setup and brings all 58 modules into one modern dashboard.',
        tldr: 'Kotbo replaces Dyno with free moderation, AutoMod, Shield anti-raid, granular logs, alt account detection and support tickets. During setup, Kotbo detects Dyno and offers to pick up your log channel and level roles.',
        rows: [
          { label: 'Moderation, AutoMod & logs', kotbo: 'Free', other: 'Free (extras in Premium)' },
          { label: 'Setup assistance', kotbo: 'Detects Dyno log channel automatically', other: 'Manual setup' },
          { label: 'Support tickets & web form', kotbo: 'Free', other: 'Not available' },
          { label: 'Alt account detection', kotbo: 'Free', other: 'Not available' },
          { label: 'Leveling & giveaways', kotbo: 'Free', other: 'Basic giveaways / no leveling' },
          { label: 'Staff management & MCP server', kotbo: 'Included (Plus)', other: 'Not available' },
          { label: 'Premium price (Sept 2026)', kotbo: '€5/mo excl. VAT (€2.50/mo yearly)', other: '≈ €5/mo' },
        ],
        whySwitch: [
          { title: 'Unified member dossiers', body: 'Sanctions, evidence, support tickets and linked alt accounts appear together on one member profile.' },
          { title: 'One dashboard instead of four', body: 'Stop switching between Dyno, Ticket Tool and spreadsheets.' },
        ],
        whenKeep: [
          'If your server relies heavily on legacy custom commands written in Dyno’s custom variable syntax.',
        ],
        steps: [
          { title: 'Install Kotbo', body: 'Review the detected log channel suggestion during express setup.' },
          { title: 'Configure AutoMod & Shield', body: 'Enable word/link filters and anti-raid rules.' },
          { title: 'Disable Dyno duplicates', body: 'Turn off overlapping AutoMod rules on Dyno before removing it.' },
        ],
        faq: [
          { q: 'Can Kotbo detect my Dyno setup?', a: 'Yes. Kotbo spots known bots like Dyno during setup and offers to reuse visible channels and roles after staff confirmation.' },
          { q: 'Are Discord logs free on Kotbo?', a: 'Yes, per-event logging channels are included in the free tier.' },
        ],
      },
    },
  },
  {
    slug: 'carl-bot',
    competitor: 'Carl-bot',
    icon: '/bots/carlbot.png',
    accent: '#a78bfa',
    text: {
      fr: {
        title: 'Alternative à Carl-bot en français : Kotbo vs Carl-bot',
        description:
          'Comparer Kotbo et Carl-bot : rôles par réaction, embeds sans coder, logs, AutoMod, plus tickets, niveaux et gestion du staff en français.',
        h1: 'Alternative à Carl-bot : rôles, embeds, logs et modération en français',
        lead: 'Carl-bot est très utilisé pour les rôles par réaction, les embeds et les logs, mais son interface reste en anglais et vieillissante. Kotbo reprend tout ça dans un dashboard moderne en français, avec les tickets, les niveaux et la gestion du staff en plus.',
        tldr: 'Kotbo remplace Carl-bot pour les rôles à boutons/réactions, les embeds visuels, les auto-réponses, les logs et l’AutoMod, gratuitement et en français, tout en ajoutant les tickets, la détection de doubles comptes et les outils staff.',
        rows: [
          { label: 'Rôles par réaction et boutons', kotbo: 'Gratuit (boutons & menus)', other: 'Gratuit (limites en gratuit)' },
          { label: 'Créateur d’embeds visuel', kotbo: 'Gratuit dans le dashboard', other: 'Gratuit (interface datée)' },
          { label: 'Auto-réponses & déclencheurs', kotbo: 'Gratuit (workflows)', other: 'Gratuit (tags)' },
          { label: 'Tickets, niveaux, doubles comptes', kotbo: 'Gratuit', other: 'Absent' },
          { label: 'Gestion du staff & AegisAI', kotbo: 'Inclus (Plus)', other: 'Absent' },
          { label: 'Langue', kotbo: 'Français & Anglais natifs', other: 'Anglais' },
          { label: 'Prix complet (sept. 2026)', kotbo: '5 €/mois HT (2,50 €/mois à l’an)', other: '≈ 5 €/mois' },
        ],
        whySwitch: [
          { title: 'Rôles à boutons et menus modernes', body: 'Crée des panneaux clairs avec boutons, menus déroulants ou réactions, sans taper de longues commandes.' },
          { title: 'Un vrai créateur d’embeds et workflows', body: 'Aperçu en direct, envoi, édition ultérieure et automatisations visuelles dans le même outil.' },
          { title: 'Tout en français pour tes admins', body: 'Plus besoin de traduire des pages de documentation anglophones pour ton staff.' },
        ],
        whenKeep: [
          'Si tu utilises massivement les « Starboard » ou « Tags » complexes déjà configurés avec des scripts Carl-bot et que tu ne veux rien migrer.',
        ],
        steps: [
          { title: 'Recrée tes panneaux de rôles', body: 'Dans Kotbo → Rôles par réaction, crée tes panneaux à boutons ou réactions.' },
          { title: 'Branche les logs et AutoMod', body: 'Assigne tes salons de journaux par catégorie.' },
          { title: 'Retire Carl-bot', body: 'Une fois les anciens messages de rôles remplacés.' },
        ],
        faq: [
          { q: 'Kotbo gère-t-il les rôles par boutons et menus déroulants comme Carl-bot ?', a: 'Oui, gratuitement, avec choix unique ou multiple, rôles requis et création directe depuis le dashboard.' },
          { q: 'Kotbo propose-t-il aussi un Starboard ?', a: 'Oui, le module Starlight met en avant les meilleurs messages selon tes seuils et emojis.' },
        ],
      },
      en: {
        title: 'Carl-bot alternative: Kotbo vs Carl-bot comparison',
        description:
          'Compare Kotbo and Carl-bot: button reaction roles, visual embed builder, logs, AutoMod, plus free tickets, leveling and staff management.',
        h1: 'Carl-bot alternative: modern reaction roles, embeds, logs and more',
        lead: 'Carl-bot has long been the go-to for reaction roles, embeds and logging, but it lacks tickets, leveling and staff tools. Kotbo brings all of those into a clean web dashboard with zero paywalls on reaction roles.',
        tldr: 'Kotbo replaces Carl-bot for button/reaction roles, visual embeds, auto-replies, Starlight (starboard) and logs for free, while adding support tickets, leveling, alt detection and staff workflows in one dashboard.',
        rows: [
          { label: 'Reaction & button roles', kotbo: 'Free (buttons & menus)', other: 'Free (caps on free tier)' },
          { label: 'Visual embed builder', kotbo: 'Free in dashboard', other: 'Free (older UI)' },
          { label: 'Auto-replies & triggers', kotbo: 'Free (workflows)', other: 'Free (tags)' },
          { label: 'Tickets, leveling & alt detection', kotbo: 'Free', other: 'Not available' },
          { label: 'Staff management & MCP server', kotbo: 'Included (Plus)', other: 'Not available' },
          { label: 'Full plan price (Sept 2026)', kotbo: '€5/mo excl. VAT (€2.50/mo yearly)', other: '≈ €5/mo' },
        ],
        whySwitch: [
          { title: 'Modern button and dropdown role panels', body: 'Set single-choice or multi-choice role panels without wrestling with long text commands.' },
          { title: 'All-in-one server stack', body: 'Keep embeds, logs, starboard, tickets and leveling under one roof.' },
        ],
        whenKeep: [
          'If your server already depends on dozens of complex Carl-bot tag scripts you do not want to rewrite.',
        ],
        steps: [
          { title: 'Build role panels in Kotbo', body: 'Recreate your reaction or button role menus in the dashboard.' },
          { title: 'Map log channels', body: 'Enable per-event logging channels.' },
          { title: 'Retire Carl-bot', body: 'Remove Carl-bot once your new panels are posted.' },
        ],
        faq: [
          { q: 'Does Kotbo support button roles and dropdown menus?', a: 'Yes, included free with full customization in the dashboard.' },
          { q: 'Does Kotbo have a starboard module?', a: 'Yes, Starlight handles starred messages with customizable thresholds and channels.' },
        ],
      },
    },
  },
  {
    slug: 'ticket-tool',
    competitor: 'Ticket Tool',
    icon: '/bots/tickettool.png',
    accent: '#a78bfa',
    text: {
      fr: {
        title: 'Alternative gratuite à Ticket Tool : Kotbo vs Ticket Tool',
        description:
          'Comparer Kotbo et Ticket Tool : tickets support avec formulaire Discord, formulaire web sans compte Discord, e-mail, types illimités et transcripts gratuits.',
        h1: 'Alternative à Ticket Tool : tickets illimités, formulaire web et e-mail gratuits',
        lead: 'Ticket Tool limite le nombre de panneaux ou verrouille des fonctions clés dans son offre payante à environ 7 €/mois. Dans Kotbo, les tickets (avec types, formulaires, macros, transcripts et formulaire web sans Discord) sont 100 % gratuits.',
        tldr: 'Kotbo remplace Ticket Tool gratuitement : panneaux et types de tickets illimités, formulaires à l’ouverture, macros de réponse, transcripts archivés, prise en charge depuis Discord ou le dashboard, et formulaire web + e-mail pour les personnes qui n’ont pas accès à Discord.',
        rows: [
          { label: 'Panneaux et types de tickets', kotbo: 'Gratuit', other: 'Limité en gratuit' },
          { label: 'Ticket web (sans Discord) & par e-mail', kotbo: 'Gratuit', other: 'Absent' },
          { label: 'Transcriptions consultables', kotbo: 'Gratuit', other: 'Limité en gratuit' },
          { label: 'Lien avec le casier des sanctions du membre', kotbo: 'Natif (fiche membre unique)', other: 'Absent' },
          { label: 'Réponse assistée par IA (serveur MCP)', kotbo: 'Inclus dans Plus', other: 'Absent' },
          { label: 'Langue du dashboard', kotbo: 'Français & Anglais', other: 'Anglais principalement' },
          { label: 'Prix payant (sept. 2026)', kotbo: 'Tickets gratuits (Plus : 5 €/mois HT)', other: '≈ 7 €/mois' },
        ],
        whySwitch: [
          { title: 'Des tickets même hors de Discord', body: 'Une personne bannie, un partenaire ou un visiteur peut ouvrir et suivre son ticket via un lien web ou par e-mail, et ton staff répond depuis le dashboard.' },
          { title: 'Contexte modération intégré', body: 'Quand un membre ouvre un ticket, ton staff voit aussitôt son historique de sanctions et ses comptes liés.' },
          { title: 'Gratuit sans limite de panneaux', body: 'Tu gardes des limites fines par type (tickets ouverts, délai, réouvertures) sans abonnement obligatoire.' },
        ],
        whenKeep: [
          'Si tu utilises déjà une automatisation très spécifique connectée aux transcripts privés de Ticket Tool et que tu ne veux rien toucher.',
        ],
        steps: [
          { title: 'Active Tickets dans Kotbo', body: 'Kotbo repère la catégorie de tickets existante si Ticket Tool est déjà présent.' },
          { title: 'Crée tes types et formulaires', body: 'Support, Partenariat, Signalement, Recrutement, avec quotas et rôles notifiés.' },
          { title: 'Publie le nouveau panneau', body: 'Remplace le message de panneau Ticket Tool puis coupe l’ancien bot.' },
        ],
        faq: [
          { q: 'Les tickets web et par e-mail sont-ils vraiment gratuits dans Kotbo ?', a: 'Oui, le module Tickets complet fait partie de l’offre gratuite sans limite de durée.' },
          { q: 'Garde-t-on les transcripts après fermeture d’un ticket ?', a: 'Oui, chaque ticket fermé conserve sa transcription lisible par le staff dans le dashboard et dans le salon d’archive.' },
        ],
      },
      en: {
        title: 'Free Ticket Tool alternative: Kotbo vs Ticket Tool',
        description:
          'Compare Kotbo and Ticket Tool: free support tickets, forms, macros, transcripts, web ticket form without Discord and email integration.',
        h1: 'Ticket Tool alternative: full support tickets, web form and transcripts for free',
        lead: 'Ticket Tool caps panels and puts key automation behind a ≈ €7/month subscription. Kotbo includes full support tickets, forms, macros, transcripts, and even web & email tickets completely free.',
        tldr: 'Kotbo replaces Ticket Tool for free: unlimited ticket types, pre-open forms, staff macros, saved transcripts, dashboard replies, and web/email tickets for banned users or external partners, all linked straight to each member’s moderation dossier.',
        rows: [
          { label: 'Ticket panels & types', kotbo: 'Free', other: 'Capped on free tier' },
          { label: 'Web form (no Discord) & email tickets', kotbo: 'Free', other: 'Not available' },
          { label: 'Saved transcripts', kotbo: 'Free', other: 'Limited on free tier' },
          { label: 'Linked member sanction history', kotbo: 'Built-in on member dossier', other: 'Not available' },
          { label: 'AI reply via MCP server', kotbo: 'Included in Plus', other: 'Not available' },
          { label: 'Paid plan (Sept 2026)', kotbo: 'Tickets free (Plus: €5/mo excl. VAT)', other: '≈ €7/mo' },
        ],
        whySwitch: [
          { title: 'Reachable outside Discord', body: 'Let partners or banned members open and track a ticket through a private web link or email.' },
          { title: 'Staff context inside every ticket', body: 'Moderators see past sanctions and linked alt accounts without leaving the ticket view.' },
        ],
        whenKeep: [
          'If your server already has custom tooling tied to Ticket Tool’s transcript format.',
        ],
        steps: [
          { title: 'Enable Tickets in Kotbo', body: 'Kotbo can reuse your existing ticket category detected during setup.' },
          { title: 'Define ticket types & forms', body: 'Set questions, per-type caps and staff ping roles.' },
          { title: 'Post the new panel', body: 'Replace the old Ticket Tool panel message and remove Ticket Tool.' },
        ],
        faq: [
          { q: 'Are web and email tickets really free?', a: 'Yes, the entire Tickets module is included in Kotbo’s free plan with no time limit.' },
          { q: 'Can staff reply to tickets from the web dashboard?', a: 'Yes, staff can claim, reply, close, and read transcripts from either Discord or the web dashboard.' },
        ],
      },
    },
  },
  {
    slug: 'raidprotect',
    competitor: 'RaidProtect',
    icon: null,
    accent: '#fb923c',
    text: {
      fr: {
        title: 'Alternative à RaidProtect : Kotbo vs RaidProtect',
        description:
          'Comparer Kotbo et RaidProtect : protection anti-raid Shield, anti-nuke, vérification captcha, détection avancée de doubles comptes, logs et modération complète.',
        h1: 'Alternative à RaidProtect : anti-raid, doubles comptes et modération au même endroit',
        lead: 'RaidProtect protège bien contre les raids et le spam francophones. Kotbo va plus loin en réunissant Shield (anti-raid et anti-nuke), la détection multi-signaux des doubles comptes, le casier des sanctions, les logs et 50+ autres modules dans un dashboard complet.',
        tldr: 'Kotbo est une alternative complète à RaidProtect : protection anti-raid Shield, captcha, filtrage anti-arnaques, détection de doubles comptes (profil, style, horaires, vocal, lien), casier des sanctions avec preuves et appels de ban, le tout gratuitement et hébergé en UE.',
        rows: [
          { label: 'Anti-raid & verrouillage automatique', kotbo: 'Gratuit (Shield)', other: 'Gratuit' },
          { label: 'Anti-nuke (comptes staff piratés)', kotbo: 'Gratuit', other: 'Partiel' },
          { label: 'Détection doubles comptes', kotbo: 'Gratuit (multi-signaux + lien)', other: 'Limité' },
          { label: 'Casier des sanctions avec preuves & appels de ban', kotbo: 'Inclus', other: 'Limité' },
          { label: 'Modération IA (AegisAI : toxicité & émotions)', kotbo: 'Inclus (Plus)', other: 'Absent' },
          { label: 'Tickets, niveaux, embeds, gestion du staff', kotbo: 'Inclus (58 modules)', other: 'Absent (bot pure sécurité)' },
          { label: 'Langue & hébergement', kotbo: 'Français/Anglais, UE', other: 'Français/Anglais' },
        ],
        whySwitch: [
          { title: 'Détection avancée des doubles comptes et contournements de ban', body: 'Kotbo compare profils, invitations, horaires, vocal, style et appareil (via lien de vérification) pour repérer les retours après ban.' },
          { title: 'Sécurité + modération quotidienne réunies', body: 'Plus besoin de juxtaposer RaidProtect + Dyno + Ticket Tool : chaque alerte de sécurité alimente le casier du membre.' },
          { title: 'Modération sémantique AegisAI en option', body: 'Repère le harcèlement implicite et les conflits qui montent là où les mots-clés ne suffisent plus.' },
        ],
        whenKeep: [
          'Si tu veux un bot ultra-minimaliste qui ne fait strictement que l’anti-raid sans aucun module communautaire ou de tickets.',
        ],
        steps: [
          { title: 'Active Shield et AutoMod dans Kotbo', body: 'Règle les seuils de raid, l’anti-nuke et les filtres de liens d’arnaque.' },
          { title: 'Configure la vérification d’entrée', body: 'Captcha web ou bouton de règlement selon le niveau de sécurité voulu.' },
          { title: 'Retire les protections redondantes', body: 'Ne laisse pas deux anti-raids se déclencher en même temps sur un pic d’arrivées.' },
        ],
        faq: [
          { q: 'La sécurité anti-raid et anti-nuke est-elle payante sur Kotbo ?', a: 'Non. Sanctions, AutoMod, Shield anti-raid, anti-nuke, vérification, logs et détection de doubles comptes sont gratuits sans limite de durée.' },
          { q: 'Peut-on empêcher un membre banni de revenir avec un double compte ?', a: 'Oui. Kotbo signale les ressemblances à l’arrivée au staff et relie les comptes confirmés sur la même fiche.' },
        ],
      },
      en: {
        title: 'RaidProtect alternative: Kotbo vs RaidProtect comparison',
        description:
          'Compare Kotbo and RaidProtect: Shield anti-raid, anti-nuke, captcha verification, multi-signal alt account detection, sanction dossiers and full moderation.',
        h1: 'RaidProtect alternative: anti-raid, alt detection and full moderation in one place',
        lead: 'RaidProtect focuses purely on anti-raid and spam filtering. Kotbo includes free Shield anti-raid and anti-nuke, plus multi-signal alt detection, sanction dossiers with evidence, ban appeals, tickets and staff workflows.',
        tldr: 'Kotbo is an all-in-one RaidProtect alternative: free Shield anti-raid and anti-nuke, captcha verification, scam link filtering, multi-signal alt account detection, sanction records with evidence and ban appeals, hosted in the EU.',
        rows: [
          { label: 'Anti-raid & auto lockdown', kotbo: 'Free (Shield)', other: 'Free' },
          { label: 'Anti-nuke protection', kotbo: 'Free', other: 'Partial' },
          { label: 'Alt account detection', kotbo: 'Free (multi-signal + link check)', other: 'Limited' },
          { label: 'Sanction records & ban appeals', kotbo: 'Included', other: 'Limited' },
          { label: 'AI moderation (AegisAI)', kotbo: 'Included (Plus)', other: 'Not available' },
          { label: 'Tickets, levels & staff management', kotbo: 'Included (58 modules)', other: 'Not available' },
        ],
        whySwitch: [
          { title: 'Catch ban evaders automatically', body: 'Compare newcomers against current members across profile, invites, timing, voice, writing patterns and optional device verification.' },
          { title: 'One bot for security and daily moderation', body: 'Every security event feeds straight into member dossiers and staff logs.' },
        ],
        whenKeep: [
          'If you specifically want a single-purpose security bot alongside other tools you prefer to keep separate.',
        ],
        steps: [
          { title: 'Enable Shield & AutoMod', body: 'Configure join thresholds, anti-nuke rules and phishing link filters.' },
          { title: 'Set up verification', body: 'Choose captcha or rules agreement depending on your server risk.' },
          { title: 'Avoid duplicate anti-raid triggers', body: 'Do not run two anti-raid bots on the same server at once.' },
        ],
        faq: [
          { q: 'Are Kotbo’s anti-raid and anti-nuke tools free?', a: 'Yes. Sanctions, AutoMod, Shield anti-raid, anti-nuke, verification, logs and alt detection are free forever.' },
          { q: 'How does Kotbo spot alt accounts?', a: 'Kotbo compares newcomers across multiple signals and lets staff link confirmed alts to keep sanction history intact.' },
        ],
      },
    },
  },
];

/** @param {string} slug */
export function findAlternative(slug) {
  return ALTERNATIVES.find((a) => a.slug === slug);
}

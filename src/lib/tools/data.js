/**
 * Métadonnées et FAQ des outils gratuits Discord (`/outils`, `/outils/<slug>`).
 *
 * JavaScript simple pour être importable directement par `seo/jsonld.js` au build.
 */

/** @typedef {'timestamp' | 'permissions' | 'embed' | 'xp'} ToolKey */
/**
 * @typedef {{
 *   name: string,
 *   title: string,
 *   description: string,
 *   h1: string,
 *   lead: string,
 *   tldr: string,
 *   howTo: { title: string, body: string }[],
 *   faq: { q: string, a: string }[],
 * }} ToolText
 */
/** @typedef {{ key: ToolKey, slug: { fr: string, en: string }, accent: string, text: { fr: ToolText, en: ToolText } }} ToolDef */

/** @type {ToolDef[]} */
export const TOOLS = [
  {
    key: 'timestamp',
    slug: { fr: 'timestamp-discord', en: 'discord-timestamp-generator' },
    accent: '#2dd4bf',
    text: {
      fr: {
        name: 'Générateur de timestamp Discord',
        title: 'Générateur de timestamp Discord (<t:...:R>) gratuit | Kotbo',
        description:
          'Convertis une date en code timestamp Discord (<t:unix:R>, :F, :f, :D, :t), affiché dans le fuseau horaire de chaque membre.',
        h1: 'Générateur de timestamp Discord',
        lead: 'Crée des dates dynamiques (<t:...:R>) qui s’affichent automatiquement dans l’heure locale de chaque membre, sans calcul de fuseau horaire.',
        tldr: 'Un timestamp Discord s’écrit sous la forme <t:SECONDES_UNIX:FORMAT>. Choisis ta date et ton heure ci-dessous, puis copie le format voulu (compte à rebours relatif :R, date complète :F ou heure courte :t) pour le coller dans n’importe quel message, annonce ou embed Discord.',
        howTo: [
          { title: 'Choisis la date et l’heure', body: 'Saisis le créneau dans ton fuseau horaire local ou clique sur un raccourci rapide.' },
          { title: 'Sélectionne le format adapté', body: 'Utilise :R pour un compte à rebours dynamique (« dans 2 heures ») ou :F pour une date complète.' },
          { title: 'Colle le code dans Discord', body: 'Chaque membre voit l’heure convertie automatiquement dans son propre fuseau.' },
        ],
        faq: [
          { q: 'Comment faire un compte à rebours sur Discord ?', a: 'Utilise le format relatif :R, par exemple <t:1800000000:R>. Discord affiche « dans 3 jours » puis « il y a 5 minutes » en temps réel.' },
          { q: 'Le timestamp Discord s’adapte-t-il au fuseau horaire de chacun ?', a: 'Oui. Le nombre correspond aux secondes Unix UTC : Discord le convertit dans la langue et le fuseau horaire de l’appareil de chaque lecteur.' },
          { q: 'Peut-on mettre un timestamp dans un embed ou un giveaway Kotbo ?', a: 'Oui, tous les formats <t:...:...> fonctionnent dans les messages classiques, les embeds, les règlements et les annonces Kotbo.' },
        ],
      },
      en: {
        name: 'Discord timestamp generator',
        title: 'Discord Timestamp Generator (<t:...:R>) Free Tool | Kotbo',
        description:
          'Generate dynamic Discord timestamps (<t:unix:R>, :F, :f, :D, :t) that automatically convert to every server member’s local timezone.',
        h1: 'Discord timestamp generator',
        lead: 'Create dynamic dates (<t:...:R>) that automatically show in each member’s local timezone and language.',
        tldr: 'Discord timestamps follow the syntax <t:UNIX_SECONDS:FORMAT>. Pick a date and time below, then copy the format you need (relative countdown :R, full date :F, or short time :t) into any Discord message, announcement, or embed.',
        howTo: [
          { title: 'Pick a date and time', body: 'Enter a date in your local timezone or use one of the quick presets.' },
          { title: 'Choose the display format', body: 'Use :R for a live countdown (“in 2 hours”) or :F for a full date and weekday.' },
          { title: 'Paste into Discord', body: 'Discord automatically adjusts the time for every member’s timezone.' },
        ],
        faq: [
          { q: 'How do I create a live countdown in Discord?', a: 'Use the :R relative format such as <t:1800000000:R>. Discord updates it automatically in real time.' },
          { q: 'Do Discord timestamps work inside embeds?', a: 'Yes, <t:...:...> syntax works in normal messages, embed descriptions, field values and event posts.' },
          { q: 'Does it require installing a bot?', a: 'No, timestamps are a native Discord feature and this generator runs locally in your browser.' },
        ],
      },
    },
  },
  {
    key: 'permissions',
    slug: { fr: 'permissions-discord', en: 'discord-permissions-calculator' },
    accent: '#fb923c',
    text: {
      fr: {
        name: 'Calculateur de permissions Discord',
        title: 'Calculateur de permissions Discord (Bitfield) gratuit | Kotbo',
        description:
          'Calcule ou décode un entier de permissions Discord (64 bits), génère un lien d’invitation de bot et évite la permission Administrateur.',
        h1: 'Calculateur de permissions Discord',
        lead: 'Coche uniquement les droits nécessaires à un bot ou un rôle, décode un entier existant et génère une URL d’invitation OAuth2 propre.',
        tldr: 'Le calculateur additionne les bits officiels de l’API Discord (en BigInt 64 bits) pour produire l’entier de permissions exact sans accorder la permission Administrateur. Colle un nombre existant pour voir quelles cases il active, ou saisis un Client ID pour obtenir ton lien d’invitation.',
        howTo: [
          { title: 'Coche les permissions utiles', body: 'Ou démarre depuis un profil type (Modérateur, Animateur, Permissions minimales).' },
          { title: 'Vérifie l’entier bitfield calculé', body: 'Tu peux aussi coller un entier reçu dans le champ bitfield pour le décoder.' },
          { title: 'Copie l’entier ou le lien OAuth2', body: 'Entre un ID d’application Discord pour obtenir directement le lien d’invitation prêt à l’emploi.' },
        ],
        faq: [
          { q: 'Pourquoi éviter la permission Administrateur sur un bot Discord ?', a: 'Administrateur contourne toutes les restrictions de salons et donne un contrôle total en cas de compromission. Donner uniquement les permissions par module réduit fortement le risque.' },
          { q: 'Qu’est-ce que le bitfield de permissions Discord ?', a: 'C’est un entier 64 bits où chaque bit représente un droit précis (ex. Expulser des membres, Gérer les messages, Modérer les membres).' },
          { q: 'Kotbo demande-t-il les droits Administrateur ?', a: 'Non. L’invitation de Kotbo demande les permissions une par une selon ses modules, jamais Administrateur.' },
        ],
      },
      en: {
        name: 'Discord permissions calculator',
        title: 'Discord Permissions Calculator (Bitfield & OAuth2) | Kotbo',
        description:
          'Calculate or decode a Discord 64-bit permissions integer, generate a bot OAuth2 invite URL, and avoid granting full Administrator access.',
        h1: 'Discord permissions calculator',
        lead: 'Select only the permissions a bot or role needs, decode an existing integer, and generate a clean OAuth2 invite URL.',
        tldr: 'This calculator computes exact 64-bit Discord permission bitfields using BigInt so you never have to hand out Administrator blindly. Paste any existing permissions integer to decode its flags, or enter a Client ID to generate an invite link.',
        howTo: [
          { title: 'Pick the required permissions', body: 'Toggle individual flags or start from a preset (Moderator, Events, Minimal).' },
          { title: 'Inspect or decode the bitfield', body: 'Type any permissions number into the bitfield input to decode active flags.' },
          { title: 'Copy the integer or OAuth2 invite link', body: 'Enter a Discord Application ID to build a ready-to-share bot invite link.' },
        ],
        faq: [
          { q: 'Why should bots avoid the Administrator permission?', a: 'Administrator bypasses every channel override and exposes the entire server if compromised. Least-privilege flags are much safer.' },
          { q: 'Does this calculator support 64-bit Discord flags?', a: 'Yes, calculations use JavaScript BigInt so high-bit flags such as Moderate Members or Send Polls stay exact.' },
          { q: 'Does Kotbo ask for Administrator?', a: 'No. Kotbo lists every needed permission individually on the Discord consent screen.' },
        ],
      },
    },
  },
  {
    key: 'embed',
    slug: { fr: 'embed-discord', en: 'discord-embed-builder' },
    accent: '#a78bfa',
    text: {
      fr: {
        name: 'Créateur d’embed Discord',
        title: 'Créateur d’embed Discord en ligne gratuit (aperçu & JSON) | Kotbo',
        description:
          'Crée un embed Discord en ligne avec aperçu fidèle en direct, champs alignés, couleur hexadécimale, auteur, pied de page et export JSON sans coder.',
        h1: 'Créateur d’embed Discord en ligne',
        lead: 'Compose un message embed Discord avec aperçu en direct fidèle à l’interface Discord et copie le JSON prêt à l’emploi.',
        tldr: 'Saisis le titre, la description, la couleur et les champs (inline ou pleine largeur) pour prévisualiser instantanément ton embed Discord. Copie ensuite le payload JSON généré ou utilise le créateur d’embeds intégré au dashboard gratuit de Kotbo pour le publier directement dans un salon.',
        howTo: [
          { title: 'Renseigne le titre, la couleur et le texte', body: 'Utilise la mise en forme Markdown de Discord (gras, liens, listes).' },
          { title: 'Ajoute des champs (fields)', body: 'Active « En ligne » pour afficher jusqu’à trois colonnes côte à côte.' },
          { title: 'Exporte en JSON ou publie via Kotbo', body: 'Copie le JSON pour ton webhook/bot ou ouvre Kotbo pour l’envoyer et le modifier plus tard.' },
        ],
        faq: [
          { q: 'Comment poster un embed sur Discord sans coder ?', a: 'Soit en collant le JSON généré ici dans un webhook, soit avec le créateur d’embeds intégré au dashboard gratuit de Kotbo pour envoyer et éditer le message à tout moment.' },
          { q: 'Quelle est la limite de caractères d’un embed Discord ?', a: 'Un embed accepte jusqu’à 256 caractères pour le titre, 4 096 pour la description, 25 champs maximum et 6 000 caractères au total.' },
          { q: 'Le créateur d’embeds de Kotbo est-il gratuit ?', a: 'Oui, le module Créateur d’embeds fait partie de l’offre gratuite de Kotbo.' },
        ],
      },
      en: {
        name: 'Discord embed builder',
        title: 'Free Discord Embed Builder (Live Preview & JSON) | Kotbo',
        description:
          'Build a Discord embed visually with a live Discord-accurate preview, inline fields, custom hex color, author, footer and clean JSON export.',
        h1: 'Discord embed builder',
        lead: 'Design a Discord embed with a live preview and export clean JSON ready for webhooks or bots.',
        tldr: 'Edit the title, description, hex color, author, footer and inline fields to preview your Discord embed live. Copy the generated JSON payload for any webhook or use Kotbo’s free dashboard embed builder to post and edit embeds directly in your server.',
        howTo: [
          { title: 'Fill in title, color and body', body: 'Markdown formatting such as bold text and links works just like in Discord.' },
          { title: 'Add structured fields', body: 'Toggle inline fields to arrange items cleanly side by side.' },
          { title: 'Copy JSON or post with Kotbo', body: 'Export the JSON payload or open Kotbo’s free embed builder to publish in one click.' },
        ],
        faq: [
          { q: 'How do I post a Discord embed without coding?', a: 'Copy the JSON into a Discord webhook tool, or use Kotbo’s free dashboard embed builder to post and edit embeds directly in any channel.' },
          { q: 'What are Discord’s embed character limits?', a: 'Up to 256 characters for title, 4,096 for description, 25 fields max, and 6,000 characters across the entire embed.' },
          { q: 'Is Kotbo’s embed builder free?', a: 'Yes, the Embed builder module is included in Kotbo’s free plan.' },
        ],
      },
    },
  },
  {
    key: 'xp',
    slug: { fr: 'courbe-xp-discord', en: 'discord-xp-calculator' },
    accent: '#f472b6',
    text: {
      fr: {
        name: 'Calculateur XP & carte de rang Discord',
        title: 'Calculateur d’XP et carte de rang Discord (Kotbo & MEE6) | Kotbo',
        description:
          'Calcule l’XP nécessaire par niveau Discord, compare la courbe Kotbo et MEE6, estime le nombre de messages et télécharge une carte de rang PNG gratuite.',
        h1: 'Calculateur d’XP Discord et aperçu de carte de rang',
        lead: 'Estime l’XP et les messages nécessaires pour atteindre un niveau sur Discord (courbes Kotbo et MEE6) et génère ta carte de rang au format PNG.',
        tldr: 'Kotbo utilise la courbe d’XP 100·n² + 200·n (ou peut s’aligner sur celle de MEE6 à moins de 6 % près). Choisis un niveau cible pour voir l’XP cumulée et le nombre de messages nécessaires, puis personnalise et télécharge une vraie carte de rang Kotbo sans rien envoyer sur un serveur.',
        howTo: [
          { title: 'Choisis un niveau cible (1 à 100)', body: 'Ajuste aussi le gain moyen d’XP par message (entre 15 et 25 XP).' },
          { title: 'Compare les paliers Kotbo et MEE6', body: 'Consulte l’XP requise et le nombre estimé de messages aux paliers clés.' },
          { title: 'Génère ta carte de rang', body: 'Personnalise le pseudo, le fond et la police puis télécharge le PNG directement depuis ton navigateur.' },
        ],
        faq: [
          { q: 'Quelle est la formule d’XP par défaut de Kotbo ?', a: 'La courbe par défaut est 100·n² + 200·n d’XP cumulée pour atteindre le niveau n. Kotbo permet aussi de caler la courbe sur celle de MEE6 lors d’une migration.' },
          { q: 'Le dessin de la carte de rang envoie-t-il mes données quelque part ?', a: 'Non. La carte est entièrement dessinée localement dans ton navigateur via HTML5 Canvas.' },
          { q: 'Le système de niveaux Kotbo et l’import MEE6 sont-ils gratuits ?', a: 'Oui, le module Leveling & XP, les rôles de récompense et l’import MEE6/DraftBot sont inclus dans l’offre gratuite.' },
        ],
      },
      en: {
        name: 'Discord XP & rank card calculator',
        title: 'Discord XP & Rank Card Calculator (Kotbo vs MEE6) | Kotbo',
        description:
          'Calculate total XP and messages needed per Discord level, compare Kotbo and MEE6 XP curves, and download a custom PNG rank card.',
        h1: 'Discord XP calculator & rank card builder',
        lead: 'Estimate the XP and messages needed for any Discord level across Kotbo and MEE6 curves, and export a real PNG rank card.',
        tldr: 'Kotbo’s default XP curve is 100·n² + 200·n total XP for level n (and can match MEE6’s curve within 6% when migrating). Pick a target level to see cumulative XP and estimated messages, then customize and download a PNG rank card locally in your browser.',
        howTo: [
          { title: 'Pick a target level (1 to 100)', body: 'Adjust average XP earned per message (typically 15 to 25 XP).' },
          { title: 'Compare Kotbo and MEE6 milestones', body: 'Review required XP and message counts at key server level tiers.' },
          { title: 'Download your rank card', body: 'Customize display name, background and font, then save the PNG locally.' },
        ],
        faq: [
          { q: 'What is Kotbo’s default XP formula?', a: 'Kotbo uses 100·n² + 200·n cumulative XP to reach level n, and offers a MEE6-aligned curve option for migrations.' },
          { q: 'Are rank card inputs uploaded anywhere?', a: 'No. The card is rendered entirely inside your browser using HTML5 Canvas.' },
          { q: 'Are Kotbo levels and MEE6 import free?', a: 'Yes, Leveling & XP, role rewards and leaderboard imports are all included in the free plan.' },
        ],
      },
    },
  },
];

/** @param {string} slug @param {'fr' | 'en'} locale */
export function findToolBySlug(slug, locale) {
  return TOOLS.find((t) => t.slug[locale] === slug);
}

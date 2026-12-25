/**
 * Les billets du blog, du plus récent au plus ancien. Chacun est un article
 * (`/blog/<slug>`, `/en/blog/<slug>`), l'index `/blog` les liste.
 *
 * Un billet a la forme d'une note de version (`releases.js`), plus son
 * auteur. Comme elles, rien n'y est écrit qui ne soit pas décidé : pas de
 * date ni de chiffre promis.
 *
 * Les annonces de l'équipe s'écrivent ici. Les guides, un par question que
 * les admins tapent dans Google (« comment faire un giveaway sur discord »),
 * vivent chacun dans son fichier sous `blog/`, listés par `blog/guides.js` :
 * ils ont un slug par langue, pour viser les requêtes anglaises aussi, et
 * chaque commande ou réglage cité se vérifie dans le dépôt produit.
 *
 * JavaScript simple plutôt que TypeScript : `seo/jsonld.js` lit ces billets au
 * build pour la CSP, il doit pouvoir les importer sans Vite.
 */

import { GUIDES } from './blog/guides.js';
import { parisDay } from './paris-day.js';

/**
 * @typedef {{ title: string, body: string, link?: { feature: string, label: string } }} BlogItem
 * @typedef {{ name: string, body: string }} BlogCommand
 * @typedef {{ caption?: string, headers: string[], rows: string[][] }} BlogTable
 * @typedef {{ src: string, alt: string, caption?: string, poster?: string, wide?: boolean, width?: number, height?: number }} BlogMedia
 * @typedef {{ h2: string, body: string, media?: BlogMedia[], points?: string[], items?: BlogItem[], steps?: BlogItem[], commands?: BlogCommand[], table?: BlogTable, links?: { href: string, label: string }[], figure?: { screen: 'tickets' | 'sanctions' | 'staff' | 'members', caption: string } }} BlogSection
 * @typedef {{ title?: string, h1: string, description: string, lead: string, tldr?: string, teaser?: string, sections: BlogSection[], faq?: { q: string, a: string }[] }} BlogText
 * @typedef {{ slug: string | { fr: string, en: string }, date: string, updated?: string, author: string, pinned?: boolean, modules?: string[], series?: 'alts' | 'discord' | 'community' | 'staff' | 'security' | 'growth', text: { fr: BlogText, en: BlogText } }} BlogPost
 */

/**
 * Le slug d'un billet dans une langue : un seul pour une annonce, un par
 * langue pour un guide.
 * @param {BlogPost} post @param {'fr' | 'en'} locale
 */
export function blogSlug(post, locale) {
  return typeof post.slug === 'string' ? post.slug : post.slug[locale];
}

/**
 * Le jour du build (AAAA-MM-JJ, heure de Paris) : un billet daté plus tard n'est pas
 * encore publié. Vite le fige dans le bundle (`vite.config.ts`), pour que le
 * navigateur et le pré-rendu voient la même liste ; hors de Vite
 * (`svelte.config.js`) c'est la date du moment. `BLOG_TODAY` le force, pour
 * relire un billet programmé.
 */
const TODAY =
  typeof __BUILD_DAY__ === 'string' ? __BUILD_DAY__ : (globalThis.process?.env.BLOG_TODAY ?? parisDay());

/** Tous les billets, programmés compris. Le site lit `BLOG`. @type {BlogPost[]} */
export const ALL_BLOG = [
  ...GUIDES,
  {
    slug: 'kotbo-10-3',
    date: '2026-12-24',
    pinned: true,
    author: 'Klaynight',
    modules: ['tickets', 'logs', 'settings'],
    text: {
      fr: {
        h1: 'Kotbo 10.3 : un support plus complet, des journaux refaits et un Studio',
        title: 'Kotbo 10.3 : support, journaux refaits et Studio',
        description: 'L’équipe présente Kotbo 10.3 : tickets avec horaires et base de connaissances, journaux refaits, Studio d’emojis et L’Archipel, un jeu à plusieurs.',
        teaser: 'Kotbo 10.3 : tickets, journaux refaits et Studio',
        lead: 'Tes tickets gagnent des horaires, une base de connaissances et une aide par IA. Tes journaux se lisent enfin d’un coup d’œil, tu crées tes emojis depuis le dashboard, et ton serveur part explorer une mer',
        sections: [
          {
            h2: 'Tickets : un vrai support',
            body: 'Dans l’onglet Configuration de la page Tickets, tu règles maintenant le fonctionnement de ton support',
            points: [
              'Des horaires de support, avec un message ou un refus quand l’équipe est absente',
              'Une alerte avant et après un délai de réponse dépassé',
              'Les tickets attribués au membre du staff le moins chargé, sans compter les absents',
              'Jusqu’à trois accords exigés avant d’ouvrir une demande',
              'Des questions qui dépendent des réponses précédentes',
              'La fermeture d’office d’un ticket resté sans réponse',
              'Une base de connaissances avec /kb, et un article proposé au membre avant qu’il n’ouvre sa demande',
              'De nouvelles commandes /ticket : pause, note interne, transfert, demande de fermeture',
              'Avec l’offre Plus, une IA qui résume, prépare un brouillon, traduit et peut répondre à partir de tes articles. Elle le signale et propose toujours de parler à un humain',
              'Avec l’offre Plus aussi, la copie des transcriptions vers ton stockage, la création d’issues GitHub et une API',
            ],
            links: [{ href: 'https://dash.kotbo.fr/tickets', label: 'Ouvrir la page Tickets' }],
          },
          {
            h2: 'Journaux et transcriptions',
            body: 'La page Journaux a été entièrement refaite, et de nouveaux journaux suivent les pseudos, les avatars, les boosts et les réactions',
            points: [
              'Chronologie jour par jour, vue par membre, vues enregistrées, export et version téléphone',
              'Une copie d’une transcription à retoucher : retirer des passages, masquer des informations, remplacer les noms',
              'Le partage de cette copie par un lien',
            ],
            links: [{ href: 'https://dash.kotbo.fr/logs', label: 'Ouvrir les Journaux' }],
          },
          {
            h2: 'Studio, en bêta',
            body: 'Réservé aux administrateurs, il réunit tout ce qui habille ton serveur. Tu dessines, tu vois l’aperçu, tu ajoutes au serveur',
            points: [
              'Badges et textes en emojis, texte animé, stickers à calques',
              'Icônes de rôle, bannières, affiches',
              'Couleurs de rôle et noms de salons',
            ],
            links: [{ href: 'https://dash.kotbo.fr/studio', label: 'Ouvrir le Studio' }],
          },
          {
            h2: 'Modération',
            body: 'Des outils pour suivre les comptes liés, traiter les signalements et nettoyer après une sanction',
            points: [
              'Une sanction est recopiée sur les comptes liés du membre, et se lève d’un coup. Tu choisis les types concernés',
              'Les signalements sont regroupés en incidents, avec un fil par incident, un rôle de confiance et un frein aux abus',
              'Un récap et un modlog public si tu le souhaites, sans jamais montrer de preuve',
              'Le captcha se mélange à chaque essai, relance les non vérifiés, et /reverify y renvoie un membre',
              'Après une sanction, Kotbo peut faire le ménage (messages, invitations), et /snipe retrouve un message supprimé si tu actives cette mémoire',
            ],
            links: [
              { href: 'https://dash.kotbo.fr/security/accounts', label: 'Comptes suspects' },
              { href: 'https://dash.kotbo.fr/security/anti-raid', label: 'Anti-raid' },
            ],
          },
          {
            h2: 'L’Archipel, en bêta',
            body: 'Avec /archipel, chacun navigue sur une mer dessinée et la découvre avec les autres : îles, tempêtes, trésors, krakens à repousser ensemble, compagnons de bord et ville qui grandit. Sa monnaie est à part, sans effet sur ton économie',
            links: [{ href: 'https://dash.kotbo.fr/archipelago', label: 'Régler L’Archipel' }],
          },
          {
            h2: 'Et aussi',
            body: 'D’autres nouveautés pour ton serveur',
            points: [
              'Automatisations : boutons sous les messages et nombreux nouveaux déclencheurs',
              'Message de bienvenue avec nouvelle apparence, menu de rôles et rappels répétés',
              'Niveaux : boosts d’XP planifiés et boost d’anniversaire',
              'Planning : sondages de date et grille de disponibilités',
              'Membres : actions groupées, comparaison de deux membres, recherche dans leurs messages',
              'Invitations : vue d’ensemble, plafonds et classement sans les arrivées suspectes',
              'Rôles d’activité, compteurs dans les noms de salons et images de statistiques refaites',
              'Aperçu avant de restaurer une sauvegarde',
              'Nouveau logo, et un dashboard aux couleurs de Noël : un traîneau passe, attrape-le',
            ],
            links: [
              { href: 'https://dash.kotbo.fr', label: 'Ouvrir le dashboard' },
              { href: 'https://github.com/Kotbo-Bot/Kotbo/releases', label: 'Voir les releases GitHub' },
            ],
          },
        ],
      },
      en: {
        h1: 'Kotbo 10.3: a fuller help desk, rebuilt logs and a Studio',
        description: 'The team introduces Kotbo 10.3: support hours and a knowledge base for tickets, rebuilt logs, an emoji Studio and The Archipelago, a shared game.',
        teaser: 'Kotbo 10.3: tickets, rebuilt logs and Studio',
        lead: 'Your tickets get support hours, a knowledge base and AI help. Your logs can finally be read at a glance, you make your emojis from the dashboard, and your server sets out to explore a sea',
        sections: [
          {
            h2: 'Tickets: a real help desk',
            body: 'In the Configuration tab of the Tickets page, you now decide how your support works',
            points: [
              'Support hours, with a message or a refusal when the team is away',
              'An alert before and after a response deadline is missed',
              'Tickets assigned to the least busy staff member, skipping those who are away',
              'Up to three agreements required before a request can be opened',
              'Questions that depend on earlier answers',
              'Automatic closing of tickets left without a reply',
              'A knowledge base with /kb, and an article suggested to the member before they open a request',
              'New /ticket commands: pause, internal note, transfer, close request',
              'With the Plus plan, an AI that summarizes, drafts, translates and can answer from your articles. It says so and always offers a human',
              'Also with the Plus plan, transcript copies to your own storage, GitHub issue creation and an API',
            ],
            links: [{ href: 'https://dash.kotbo.fr/tickets', label: 'Open the Tickets page' }],
          },
          {
            h2: 'Logs and transcripts',
            body: 'The Logs page has been rebuilt from scratch, and new logs track nicknames, avatars, boosts and reactions',
            points: [
              'Day-by-day timeline, per-member view, saved views, export and a mobile layout',
              'An editable copy of a transcript: remove passages, hide information, replace names',
              'Share that copy with a link',
            ],
            links: [{ href: 'https://dash.kotbo.fr/logs', label: 'Open Logs' }],
          },
          {
            h2: 'Studio, in beta',
            body: 'For administrators only, it gathers everything that dresses up your server. Draw, preview, add it to the server',
            points: [
              'Badges and text as emojis, animated text, layered stickers',
              'Role icons, banners, posters',
              'Role colours and channel names',
            ],
            links: [{ href: 'https://dash.kotbo.fr/studio', label: 'Open the Studio' }],
          },
          {
            h2: 'Moderation',
            body: 'Tools to follow linked accounts, handle reports and clean up after a sanction',
            points: [
              'A sanction is copied to the member’s linked accounts, and lifted in one go. You choose which types',
              'Reports are grouped into incidents, with one thread each, a trusted role and abuse limits',
              'A recap and a public modlog if you want them, without ever showing evidence',
              'The captcha is shuffled on each attempt, reminds unverified members, and /reverify sends a member back to it',
              'After a sanction, Kotbo can clean up (messages, invites), and /snipe retrieves a deleted message if you turn that memory on',
            ],
            links: [
              { href: 'https://dash.kotbo.fr/security/accounts', label: 'Suspicious accounts' },
              { href: 'https://dash.kotbo.fr/security/anti-raid', label: 'Anti-raid' },
            ],
          },
          {
            h2: 'The Archipelago, in beta',
            body: 'With /archipel, everyone sails a drawn sea and discovers it together: islands, storms, treasures, krakens to push back as a group, shipmates and a town that grows. It has its own currency, with no effect on your economy',
            links: [{ href: 'https://dash.kotbo.fr/archipelago', label: 'Set up The Archipelago' }],
          },
          {
            h2: 'And also',
            body: 'More new things for your server',
            points: [
              'Automations: buttons under messages and many new triggers',
              'Welcome message with a new look, role menu and repeated reminders',
              'Levels: scheduled XP boosts and a birthday boost',
              'Planning: date polls and an availability grid',
              'Members: bulk actions, side-by-side comparison of two members, search in their messages',
              'Invites: overview, caps and a ranking without suspicious joins',
              'Activity roles, counters in channel names and redesigned statistics images',
              'Preview before restoring a backup',
              'A new logo, and a Christmas look for the dashboard: a sleigh flies by, catch it',
            ],
            links: [
              { href: 'https://dash.kotbo.fr', label: 'Open the dashboard' },
              { href: 'https://github.com/Kotbo-Bot/Kotbo/releases', label: 'See the GitHub releases' },
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'kotbo-serveur-support',
    date: '2026-12-19',
    pinned: true,
    author: 'Kotbo',
    text: {
      fr: {
        h1: 'Kotbo ouvre un tout nouveau serveur de support',
        description: 'Le support de Kotbo a un nouveau serveur Discord : comment le rejoindre, quoi y poster et comment obtenir une réponse rapidement.',
        teaser: 'Le nouveau serveur de support est ouvert',
        lead: 'Le support de Kotbo change d’adresse : un tout nouveau serveur Discord est ouvert. C’est là qu’on répond à tes questions désormais',
        tldr: 'Rejoins discord.gg/Anh9ed9WRz. Les liens du site, de la documentation, du dashboard et de la commande /help y mènent',
        sections: [
          {
            h2: 'Pour quoi venir',
            body: 'Que tu découvres Kotbo ou que tu l’utilises depuis des mois',
            points: [
              'Poser une question sur la configuration d’un module',
              'Signaler un bug',
              'Proposer une idée ou donner ton avis',
            ],
            links: [{ href: 'https://discord.gg/Anh9ed9WRz', label: 'Rejoindre le serveur de support' }],
          },
          {
            h2: 'Pour avoir une réponse vite',
            body: 'Plus ton message est précis, moins on aura à te relancer',
            points: [
              'Le module concerné et ce que tu voulais faire',
              'Ce qui s’est passé à la place, avec une capture d’écran',
              'L’identifiant de ton serveur',
              'Jamais de token de bot, de mot de passe ni de clé d’API : personne de l’équipe n’en a besoin',
            ],
          },
          {
            h2: 'Et l’ancien lien ?',
            body: 'Si tu l’avais partagé dans un salon, un message épinglé ou un site, remplace-le par le nouveau. Pour une demande liée à tes données ou à la facturation, contact@kotbo.fr reste ouvert',
          },
        ],
      },
      en: {
        h1: 'Kotbo opens a brand new support server',
        description: 'Kotbo support has a new Discord server: how to join, what to post there and how to get an answer quickly.',
        teaser: 'Our new support server is open',
        lead: 'Kotbo support has moved: a brand new Discord server is open. That is where we answer your questions from now on',
        tldr: 'Join discord.gg/Anh9ed9WRz. The links on the website, the docs, the dashboard and the /help command all lead there',
        sections: [
          {
            h2: 'What to come for',
            body: 'Whether you are just discovering Kotbo or have used it for months',
            points: [
              'Ask a question about setting up a module',
              'Report a bug',
              'Suggest an idea or share your feedback',
            ],
            links: [{ href: 'https://discord.gg/Anh9ed9WRz', label: 'Join the support server' }],
          },
          {
            h2: 'How to get a quick answer',
            body: 'The more precise your message, the fewer follow-up questions',
            points: [
              'The module involved and what you were trying to do',
              'What happened instead, with a screenshot',
              'Your server ID',
              'Never a bot token, a password or an API key: nobody on the team needs them',
            ],
          },
          {
            h2: 'What about the old link?',
            body: 'If you shared it in a channel, a pinned message or a website, replace it with the new one. For requests about your data or billing, contact@kotbo.fr is still open',
          },
        ],
      },
    },
  },
  {
    slug: 'nouveau-logo-kotbo',
    date: '2026-12-17',
    author: 'Kotbo',
    text: {
      fr: {
        h1: 'Nouveau logo Kotbo : le même K, en plus net',
        description: 'Pourquoi Kotbo change de logo, les pistes qu’on a écartées, l’animation, et ce que ça annonce pour le dashboard.',
        teaser: 'Kotbo change de logo, sans changer de K',
        lead: 'Pour Noël et l’arrivée du Wrapped, on s’offre un renouveau. Pas un nouveau logo sorti de nulle part : le même K, plus moderne, plus aéré et enfin déclinable',
        tldr: 'Le K et son point restent. Les branches se détachent, l’effet verre et le contour disparaissent. Le site l’affiche déjà, le dashboard et le bot suivront',
        sections: [
          {
            h2: 'Au départ, un π retourné',
            body: 'L’ancien logo vient d’une forme qu’on aime bien : π. En la retournant et en la stylisant, à la main dans un fichier SVG, on a vu apparaître un K. On a ajouté un point, et c’est devenu le logo de Kotbo. Penche la tête, le π est toujours là',
            media: [
              { src: '/blog/logo/ancien.svg', width: 200, height: 200, alt: 'Ancien logo Kotbo : un K blanc et un point sur un carré bleu à reflet et contour cyan', caption: 'Avant' },
              { src: '/blog/logo/nouveau.svg', width: 120, height: 120, alt: 'Nouveau logo Kotbo : un K blanc aux branches détachées et un point sur un dégradé bleu', caption: 'Après' },
            ],
          },
          {
            h2: 'Pourquoi en changer',
            body: 'Il avait pris de l’âge. Le reflet et le fondu lui donnaient un air un peu cassé, le contour lumineux l’enfermait dans sa tuile, et il n’existait dans aucune déclinaison. Impossible de le sortir de ce décor. On ne voulait pas rompre avec lui pour autant : le faire évoluer, oui, le remplacer, non',
          },
          {
            h2: 'Les pistes qu’on a écartées',
            body: 'La recherche a duré un bon mois. On a essayé un K géométrique sur fond vert, un rendu à la craie, des K en miroir ou retournés. Le vert nous sortait complètement de notre identité, le K géométrique n’était pas très joli, et les K retournés étaient surtout là pour explorer',
            media: [
              { src: '/blog/logo/piste-meme-signe.svg', width: 200, height: 200, alt: 'Piste : le même signe sur fond bleu nuit avec un point cyan', caption: 'Le même signe, à plat' },
              { src: '/blog/logo/piste-k-vert.svg', width: 200, height: 200, alt: 'Piste : un K géométrique noir sur fond vert avec un point blanc', caption: 'Le K vert' },
              { src: '/blog/logo/piste-craie.svg', width: 200, height: 200, alt: 'Piste : le K dessiné à la craie avec un point jaune', caption: 'La craie' },
              { src: '/blog/logo/piste-k-retourne.svg', width: 512, height: 512, alt: 'Piste : un K retourné sur fond indigo', caption: 'Le K retourné' },
            ],
          },
          {
            h2: 'La longue queue, qu’on a failli garder',
            body: 'Une typographie dont le K descend sous les lettres, puis file sous tout le mot : on l’a travaillée sur Figma et elle nous plaisait vraiment. Son problème, c’est qu’elle n’avait pas d’icône. Le K seul n’était pas beau, et le mot entier devenait illisible en petit, comme n’importe quel bout de texte. Un logo de bot Discord doit se reconnaître dans un rond de quelques pixels',
            media: [{ src: '/blog/logo/piste-longue-queue.svg', width: 1040, height: 400, alt: 'Piste : le mot Kotbo dont le K se prolonge en une longue ligne sous les lettres', wide: true }],
          },
          {
            h2: 'Des branches détachées, et toujours le point',
            body: 'On a comparé trois dessins des branches. Les branches détachées ont gagné : plus modernes, plus aérées, tout en restant un K qu’on reconnaît. Le point reste parce qu’un K tout seul ne dit rien : c’est lui qui fait le lien avec l’ancien logo. On aime aussi y voir une idée : là où un serveur Discord empile les bots, un seul point pour tout gérer',
            media: [
              { src: '/blog/logo/branches-pleines.svg', width: 120, height: 120, alt: 'K aux branches pleines, reliées à la barre', caption: 'Branches pleines' },
              { src: '/blog/logo/branches-un-geste.svg', width: 120, height: 120, alt: 'K dont les branches sont tracées en un seul geste', caption: 'En un seul geste' },
              { src: '/blog/logo/branches-detachees.svg', width: 120, height: 120, alt: 'K aux branches détachées de la barre', caption: 'Détachées : retenues' },
            ],
          },
          {
            h2: 'Blanc et bleu, sans tout brusquer',
            body: 'Le point aurait pu être cyan. Dans l’interface, ça ne rendait pas bien : le blanc est plus sobre. Le dégradé bleu de l’ancien logo reste, parce qu’on préfère avancer par étapes. Peut-être qu’un jour on passera à l’uni. On a aussi exploré l’indigo, qu’on retrouve derrière l’animation du site : il évoque un ciel de nuit et se décline facilement, du violet clair au cyan',
          },
          {
            h2: 'L’animation',
            body: 'Elle devait dire qu’on est un bot de nouvelle génération, moderne et sérieux. On a écarté le rebond, trop enfantin, la capsule, trop lourde, et l’écriture, qui compliquait la lecture. D’autres essais ne nous semblaient pas assez justes. La version retenue est la plus sobre : le point survole le tout, puis le bleu glisse et vient poser le logo. On l’a construite surtout sur Figma, avec un coup de main de l’IA, et elle conclut notre page d’accueil : après avoir montré tout ce que fait Kotbo, on signe',
            media: [{ src: '/media/kotbo-logo.mp4', poster: '/media/kotbo-logo-final.webp', alt: 'Animation du nouveau logo Kotbo', wide: true }],
            links: [{ href: '/', label: 'La voir sur la page d’accueil' }],
          },
          {
            h2: 'Un changement en douceur',
            body: 'Oui, on s’est demandé si toucher au logo n’allait pas tout casser. On pense que c’est la bonne chose à faire, mais à petits pas. Le site l’affiche en premier, pour habituer l’œil. Il arrivera ensuite dans le dashboard, sur le bot et sur l’application Discord',
          },
          {
            h2: 'Une étape, pas une arrivée',
            body: 'Ce logo accompagne un chantier plus gros : la refonte du dashboard. On travaille à simplifier l’usage sans retirer de fonctionnalités. Voici quatre vues d’aujourd’hui, sur notre serveur de démonstration, pour que tu puisses comparer le moment venu',
            media: [
              { src: '/blog/logo/dashboard-accueil.png', width: 1440, height: 900, alt: 'Accueil actuel du dashboard : liste des sujets à traiter et chiffres du serveur', caption: 'L’accueil', wide: true },
              { src: '/blog/logo/dashboard-tickets.png', width: 1440, height: 900, alt: 'Page Tickets actuelle avec ses onglets et la liste des tickets en cours', caption: 'Les tickets', wide: true },
              { src: '/blog/logo/dashboard-planning.png', width: 1440, height: 900, alt: 'Planning actuel en vue semaine avec le panneau Ma journée', caption: 'Le planning', wide: true },
              { src: '/blog/logo/dashboard-stats.png', width: 1440, height: 900, alt: 'Page de statistiques actuelle avec activité en direct et courbe des messages', caption: 'Les statistiques', wide: true },
            ],
          },
          {
            h2: 'Ce que ça dit de Kotbo',
            body: 'Ce changement de logo, c’est notre volonté d’être premium : un bot sérieux, qui accompagne les serveurs avec une expérience agréable, là où trop d’outils se reposent sur leurs lauriers. Et on tient à le garder accessible au plus grand nombre : gratuit pour commencer, et une offre Plus à 5 € HT par mois',
          },
        ],
      },
      en: {
        h1: 'Kotbo’s new logo: the same K, only sharper',
        description: 'Why Kotbo is changing its logo, the directions we dropped, the animation, and what it means for the dashboard.',
        teaser: 'Kotbo gets a new logo and keeps its K',
        lead: 'For Christmas and the arrival of Wrapped, we are treating ourselves to a fresh start. Not a logo out of nowhere: the same K, more modern, airier and finally adaptable',
        tldr: 'The K and its dot stay. The arms come loose, the glass effect and outline go. The website already shows it, the dashboard and the bot will follow',
        sections: [
          {
            h2: 'It started as an upside-down π',
            body: 'The old logo comes from a shape we like: π. Flipping it and styling it by hand in an SVG file, we saw a K appear. We added a dot, and it became the Kotbo logo. Tilt your head and the π is still there',
            media: [
              { src: '/blog/logo/ancien.svg', width: 200, height: 200, alt: 'Old Kotbo logo: a white K and a dot on a glossy blue square with a cyan outline', caption: 'Before' },
              { src: '/blog/logo/nouveau.svg', width: 120, height: 120, alt: 'New Kotbo logo: a white K with detached arms and a dot on a blue gradient', caption: 'After' },
            ],
          },
          {
            h2: 'Why change it',
            body: 'It had aged. The gloss and the fade made it look a bit broken, the glowing outline locked it inside its tile, and it came in no variations. There was no taking it out of that setting. We did not want to break with it either: evolve it, yes, replace it, no',
          },
          {
            h2: 'The directions we dropped',
            body: 'The research took a good month. We tried a geometric K on green, a chalk rendering, mirrored and flipped Ks. Green took us right out of our identity, the geometric K was not very pretty, and the flipped Ks were mostly there to explore',
            media: [
              { src: '/blog/logo/piste-meme-signe.svg', width: 200, height: 200, alt: 'Draft: the same sign on night blue with a cyan dot', caption: 'Same sign, flat' },
              { src: '/blog/logo/piste-k-vert.svg', width: 200, height: 200, alt: 'Draft: a black geometric K on green with a white dot', caption: 'The green K' },
              { src: '/blog/logo/piste-craie.svg', width: 200, height: 200, alt: 'Draft: the K drawn in chalk with a yellow dot', caption: 'Chalk' },
              { src: '/blog/logo/piste-k-retourne.svg', width: 512, height: 512, alt: 'Draft: a flipped K on indigo', caption: 'The flipped K' },
            ],
          },
          {
            h2: 'The long tail we nearly kept',
            body: 'A typeface where the K drops below the letters, then runs under the whole word: we worked on it in Figma and really liked it. The catch is that it had no icon. The K alone did not look good, and the full word became unreadable at small sizes, like any piece of text. A Discord bot logo has to be recognised in a circle a few pixels wide',
            media: [{ src: '/blog/logo/piste-longue-queue.svg', width: 1040, height: 400, alt: 'Draft: the word Kotbo with the K extending into a long line under the letters', wide: true }],
          },
          {
            h2: 'Detached arms, and still the dot',
            body: 'We compared three drawings of the arms. The detached ones won: more modern, more open, and still a K you recognise. The dot stays because a K on its own says nothing: it is what links back to the old logo. We also like to read an idea in it: where a Discord server piles up bots, a single dot to run everything',
            media: [
              { src: '/blog/logo/branches-pleines.svg', width: 120, height: 120, alt: 'K with solid arms joined to the stem', caption: 'Solid arms' },
              { src: '/blog/logo/branches-un-geste.svg', width: 120, height: 120, alt: 'K whose arms are drawn in one stroke', caption: 'One stroke' },
              { src: '/blog/logo/branches-detachees.svg', width: 120, height: 120, alt: 'K with arms detached from the stem', caption: 'Detached: the pick' },
            ],
          },
          {
            h2: 'White and blue, without rushing',
            body: 'The dot could have been cyan. In the interface it did not look good: white is quieter. The blue gradient of the old logo stays, because we would rather move step by step. Maybe one day we will go flat. We also explored indigo, which you can see behind the animation on the website: it evokes a night sky and adapts easily, from light violet to cyan',
          },
          {
            h2: 'The animation',
            body: 'It had to say we are a new generation bot, modern and serious. We dropped the bounce, too childish, the capsule, too heavy, and the handwriting one, which made it harder to read. Other tries did not feel quite right. The one we kept is the most restrained: the dot flies over everything, then the blue slides in and settles the logo. We built it mostly in Figma, with some help from AI, and it closes our home page: after showing everything Kotbo does, we sign',
            media: [{ src: '/media/kotbo-logo.mp4', poster: '/media/kotbo-logo-final.webp', alt: 'Animation of the new Kotbo logo', wide: true }],
            links: [{ href: '/en', label: 'See it on the home page' }],
          },
          {
            h2: 'A gentle switch',
            body: 'Yes, we wondered whether touching the logo would break everything. We think it is the right call, taken in small steps. The website shows it first, to get the eye used to it. The dashboard, the bot and the Discord app come next',
          },
          {
            h2: 'A step, not the finish line',
            body: 'This logo goes with a bigger project: the dashboard redesign. We are working to make it simpler without removing features. Here are four views as they are today, in French, on our demo server, so you can compare when the time comes',
            media: [
              { src: '/blog/logo/dashboard-accueil.png', width: 1440, height: 900, alt: 'Current dashboard home: items to handle and server figures', caption: 'Home', wide: true },
              { src: '/blog/logo/dashboard-tickets.png', width: 1440, height: 900, alt: 'Current Tickets page with its tabs and the list of open tickets', caption: 'Tickets', wide: true },
              { src: '/blog/logo/dashboard-planning.png', width: 1440, height: 900, alt: 'Current planning in week view with the My day panel', caption: 'Planning', wide: true },
              { src: '/blog/logo/dashboard-stats.png', width: 1440, height: 900, alt: 'Current statistics page with live activity and the message curve', caption: 'Statistics', wide: true },
            ],
          },
          {
            h2: 'What it says about Kotbo',
            body: 'This logo change is our ambition to be premium: a serious bot that supports servers with a pleasant experience, where too many tools rest on their laurels. And we want to keep it within reach of as many people as possible: free to start, with a Plus plan at €5 a month excl. VAT',
          },
        ],
      },
    },
  },
  {
    slug: 'kotbo-dashboard-ton-domaine',
    date: '2026-12-17',
    author: 'Klaynight',
    modules: ['settings'],
    text: {
      fr: {
        h1: 'Ton dashboard Kotbo sur ton propre domaine, et nulle part ailleurs',
        title: 'Ton dashboard Kotbo sur ton propre domaine',
        description: 'Avec l’offre Plus, mets le dashboard Kotbo sur ton domaine, comme panel.monserveur.fr, et réserve ton serveur à cette adresse.',
        teaser: 'Ton dashboard sur ton domaine, et nulle part ailleurs',
        lead: 'Avec l’offre Plus, ton dashboard peut vivre à ton adresse, par exemple panel.monserveur.fr, aux couleurs de ton bot. Et si tu le veux, il ne s’ouvre plus que là',
        sections: [
          {
            h2: 'Mettre le dashboard sur ton domaine',
            body: 'Tout se passe sur la page Identité, bloc « Dashboard sur ton domaine »',
            points: [
              'Saisis l’adresse voulue et enregistre',
              'Ajoute chez ton registrar les deux enregistrements DNS affichés (un CNAME et un TXT), puis clique sur Vérifier. Si tu passes par Cloudflare, laisse le proxy désactivé (nuage gris)',
              'Colle le Client ID et le Client Secret de ton application Discord, et ajoute l’URL de retour indiquée dans « Redirects » sur le portail développeur',
              'Quand le certificat HTTPS est émis, la page affiche que le domaine est en ligne. Tes membres s’y connectent avec Discord et arrivent directement sur ton serveur',
            ],
          },
          {
            h2: 'Le réserver à ce domaine',
            body: 'L’interrupteur « Dashboard réservé à ce domaine » apparaît une fois le domaine en ligne. Activé, ton serveur disparaît de kotbo.fr : il ne se gère plus qu’à ton adresse. Il s’active seulement depuis ton domaine. C’est voulu : ça prouve que ton adresse fonctionne avant de fermer l’autre porte',
          },
          {
            h2: 'Avant de l’activer',
            body: 'Trois choses à savoir',
            points: [
              'Préviens ton staff : sur kotbo.fr, le serveur n’est plus dans la liste, et un ancien favori affichera un refus d’accès',
              'Pour revenir en arrière, désactive l’interrupteur depuis ton domaine',
              'Si ton domaine n’est plus servi (fin de l’offre Plus, par exemple), l’accès par kotbo.fr revient. Changer de domaine désactive l’option',
            ],
            links: [
              { href: 'https://docs.kotbo.fr/dashboard/configuration/custom-bot/', label: 'La documentation de la page Identité' },
              { href: 'https://dash.kotbo.fr/custom-bot', label: 'Ouvrir Identité' },
            ],
          },
        ],
      },
      en: {
        h1: 'Your Kotbo dashboard on your own domain, and nowhere else',
        description: 'On the Plus plan, serve the Kotbo dashboard from your own domain, such as panel.myserver.com, and restrict your server to that address.',
        teaser: 'Your dashboard on your domain, and nowhere else',
        lead: 'On the Plus plan, your dashboard can live at your own address, for instance panel.myserver.com, with your bot’s colours. And if you want, it opens nowhere else',
        sections: [
          {
            h2: 'Put the dashboard on your domain',
            body: 'It all happens on the Identity page, in the “Dashboard on your domain” block',
            points: [
              'Enter the address you want and save',
              'At your registrar, add the two DNS records shown (a CNAME and a TXT), then click Verify. If you use Cloudflare, keep the proxy off (grey cloud)',
              'Paste your Discord application’s Client ID and Client Secret, and add the return URL shown under “Redirects” in the developer portal',
              'Once the HTTPS certificate is issued, the page shows the domain is live. Your members sign in there with Discord and land straight on your server',
            ],
          },
          {
            h2: 'Restrict it to that domain',
            body: 'The “Dashboard restricted to this domain” switch appears once the domain is live. With it on, your server disappears from kotbo.fr: it is only managed at your address. It can only be turned on from your domain. That is on purpose: it proves your address works before the other door closes',
          },
          {
            h2: 'Before you turn it on',
            body: 'Three things to know',
            points: [
              'Warn your staff: on kotbo.fr the server is no longer listed, and an old bookmark will show access denied',
              'To go back, turn the switch off from your domain',
              'If your domain stops being served (the Plus plan ending, for instance), access through kotbo.fr comes back. Changing domain turns the option off',
            ],
            links: [
              { href: 'https://docs.kotbo.fr/dashboard/configuration/custom-bot/', label: 'The Identity page documentation' },
              { href: 'https://dash.kotbo.fr/custom-bot', label: 'Open Identity' },
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'kotbo-10-2',
    date: '2026-12-12',
    author: 'Klaynight',
    modules: [
      'analytics',
      'tickets',
      'settings',
    ],
    text: {
      fr: {
        h1: 'Kotbo 10.2 : le Wrapped 2026, des tournois, des loteries et Kotoxi Fast',
        title: 'Kotbo 10.2 : Wrapped 2026, tournois, loteries, Kotoxi Fast',
        description: 'Kotbo 10.2 : Wrapped 2026 le 25 décembre, tournois, loteries, tickets refaits, Analytics avec Ctrl J et détection de toxicité Kotoxi Fast.',
        teaser: 'Kotbo 10.2 : Wrapped 2026, tournois, loteries et Kotoxi Fast',
        lead: 'Kotbo 10.2 te donne de quoi fêter l’année de ta communauté : un Wrapped façon Spotify le 25 décembre, puis des tournois et des loteries à organiser sans quitter Discord. Les tickets, le planning et Analytics sont aussi refaits, et AegisAI accueille Kotoxi Fast, qui répond en environ 5 microsecondes',
        sections: [
          {
            h2: 'Kotbo Wrapped 2026 : l’année de ton serveur en stories',
            body: 'Disponible le 25 décembre, le Wrapped raconte l’année 2026 en quelques écrans plein format, avec un gros chiffre et de la musique libre de droits. Chacun partage ce qu’il veut : un Wrapped membre reste privé tant que son auteur ne l’a pas partagé. Les données se comptent à partir du déploiement de cette version : plus tôt tu mets Kotbo à jour, plus il sera riche',
            points: [
              'Pour chaque membre : ses messages, son temps en vocal et ses moments forts, par serveur et sur tous les serveurs Kotbo qu’il fréquente',
              'Pour ton serveur : l’année de la communauté, avec des réactions emoji',
              'Pour ton staff : un bilan d’équipe, avec un résumé que tu peux rendre public',
              'Kotbo en 2026 : un retour sur les nouveautés de l’année',
              'Partage en image, par lien public révocable, ou directement dans un salon ou en message privé',
            ],
          },
          {
            h2: 'Tournois : des compétitions complètes sur ton serveur',
            body: 'Compose les phases dans un studio visuel (poules, élimination directe, formats prêts à l’emploi) et organise ton tournoi de A à Z depuis le dashboard',
            points: [
              'Inscription par bouton, seul ou en équipe, avec forfaits et liste d’attente',
              'Tirage en direct, pronostics avec le module Paris et page publique mise à jour en direct',
              'Résultats saisis depuis Discord par les rôles de ton choix',
              'Un événement Discord créé et suivi automatiquement, et le tournoi dans ton planning',
            ],
          },
          {
            h2: 'Loteries : des tirages organisés par ton staff',
            body: 'Choisis les règles (tickets gratuits ou payants, rôles requis, plafond, limite par membre), personnalise l’annonce avec un aperçu Discord, et laisse une roue animée désigner les gagnants',
            points: [
              'Les membres partis du serveur sont écartés du tirage',
              'Un bilan des ventes réservé aux administrateurs',
              'Une page publique avec l’historique, et la possibilité de dupliquer une loterie pour la relancer',
            ],
          },
          {
            h2: 'Kotoxi Fast : la détection de toxicité en quelques microsecondes',
            body: 'AegisAI, l’IA qui repère la toxicité dans les messages, accueille Kotoxi Fast. Ce nouveau modèle répond en environ 5 microsecondes, hors trajet réseau. Il passe en premier ; quand il doute, il appelle Kotoxi, le modèle plus avancé, un peu plus long',
            links: [
              { href: '/blog/modeles-aegisai-kotoxi', label: 'Lire l’article sur les modèles AegisAI' },
            ],
          },
          {
            h2: 'Tickets : un centre de support plus rapide',
            body: 'La boîte de réception, la conversation et le panneau du ticket sont repensés',
            points: [
              'La recherche couvre le contenu des messages dans les transcriptions, y compris les anciennes',
              'Un onglet Satisfaction et un onglet Performance pour mesurer la qualité',
              'Plusieurs rôles staff, message d’accueil et apparence propres à chaque type de ticket',
              'Reprise des tickets d’un autre bot depuis une fenêtre d’import',
              'Conversation plein écran et feuilles à retirer au doigt sur téléphone',
            ],
          },
          {
            h2: 'Planning et anniversaires',
            body: 'Le planning passe à une grille par semaine, une frise d’équipe pour une journée et une liste, avec glisser-déposer. Les anniversaires gagnent des cadeaux (rôle, objet), des dons de pièces entre membres sans message public, un calendrier du mois en image et un message privé personnalisé',
          },
          {
            h2: 'Analytics : pose ta question avec Ctrl J',
            body: 'Appuie sur Ctrl J et écris ta question comme tu la dirais : Kotbo comprend le français et l’anglais, règle la période et la vue, puis ouvre un petit rapport commenté qui mène à la statistique complète',
            points: [
              'Des périodes précises : « en janvier », « du 3 au 10 », « hier »',
              'Un salon ou un membre, avec #salon ou « de @pseudo », sans changer les filtres de la page',
              '« Pourquoi » montre ce qui a le plus bougé, « vs » compare à la période d’avant, et le rapport se copie en texte',
              '« Préviens-moi si les messages baissent de 30 % » ouvre le formulaire d’alerte déjà rempli : rien n’est créé sans toi',
              'En gratuit, 3 questions par mois sans période précise ; l’offre Plus lève cette limite',
              'Une seule fenêtre pour exporter, programmer des alertes et des rapports, avec des modèles prêts',
            ],
          },
          {
            h2: 'Et aussi',
            body: 'De quoi simplifier le quotidien de ton équipe',
            points: [
              'Recrutement : étapes, grade et période d’essai propres à chaque formulaire',
              'Staff : pôles hors staff, habilitations personnalisées et validation des absences par le supérieur de ton choix',
              'Workflows : de nombreux modèles prêts et des déclencheurs partageables par code',
              'Événements : calendrier de l’avent et chasse aux œufs',
              'Bump : French.gg est reconnu comme bot de bump',
              'Paiement : une alerte et trois jours de grâce si un prélèvement échoue',
              'Dashboard : bien plus à l’aise sur téléphone',
            ],
          },
        ],
      },
      en: {
        h1: 'Kotbo 10.2: Wrapped 2026, tournaments, lotteries and Kotoxi Fast',
        title: 'Kotbo 10.2: Wrapped 2026, tournaments and lotteries',
        description: 'Kotbo 10.2: Wrapped 2026 on December 25, reworked tournaments, lotteries and tickets, Analytics with Ctrl J and Kotoxi Fast toxicity detection.',
        teaser: 'Kotbo 10.2: Wrapped 2026, tournaments, lotteries and Kotoxi Fast',
        lead: 'Kotbo 10.2 helps you celebrate your community’s year: a Spotify-style Wrapped on December 25, then tournaments and lotteries you can run without leaving Discord. Tickets, planning and Analytics are reworked too, and AegisAI welcomes Kotoxi Fast, which answers in about 5 microseconds',
        sections: [
          {
            h2: 'Kotbo Wrapped 2026: your server’s year in stories',
            body: 'Available on December 25, the Wrapped tells the story of 2026 in a few full-screen slides, with a big number and royalty-free music. Everyone shares what they want: a member’s Wrapped stays private until its author shares it. Data is counted from the deployment of this version, so the sooner you update Kotbo, the richer it will be',
            points: [
              'For each member: messages, voice time and highlights, per server and across all the Kotbo servers they are in',
              'For your server: the community’s year, with emoji reactions',
              'For your staff: a team recap, with a summary you can make public',
              'Kotbo in 2026: a look back at the year’s new features',
              'Share as an image, by a revocable public link, or straight into a channel or a direct message',
            ],
          },
          {
            h2: 'Tournaments: full competitions on your server',
            body: 'Build the phases in a visual studio (groups, knockout, ready-made formats) and run your tournament from start to finish in the dashboard',
            points: [
              'Sign-up by button, solo or in teams, with forfeits and a waiting list',
              'Live draw, predictions with the Bets module and a public page updated live',
              'Results entered from Discord by the roles you choose',
              'A Discord event created and tracked automatically, and the tournament in your planning',
            ],
          },
          {
            h2: 'Lotteries: draws run by your staff',
            body: 'Pick the rules (free or paid tickets, required roles, cap, per-member limit), customize the announcement with a Discord preview, and let an animated wheel pick the winners',
            points: [
              'Members who left the server are left out of the draw',
              'A sales report reserved for administrators',
              'A public page with the history, and the option to duplicate a lottery to run it again',
            ],
          },
          {
            h2: 'Kotoxi Fast: toxicity detection in microseconds',
            body: 'AegisAI, the AI that spots toxicity in messages, welcomes Kotoxi Fast. This new model answers in about 5 microseconds, excluding network latency. It runs first; when it is unsure, it calls Kotoxi, the more advanced model, slightly slower',
            links: [
              { href: '/en/blog/aegisai-models-kotoxi', label: 'Read the article on the AegisAI models' },
            ],
          },
          {
            h2: 'Tickets: a faster support center',
            body: 'The inbox, the conversation and the ticket panel are redesigned',
            points: [
              'Search covers message content in transcripts, including older ones',
              'A Satisfaction tab and a Performance tab to measure quality',
              'Several staff roles, welcome message and look per ticket type',
              'Import tickets from another bot with an import window',
              'Full-screen conversation and swipe-away sheets on mobile',
            ],
          },
          {
            h2: 'Planning and birthdays',
            body: 'Planning moves to a weekly grid, a team timeline for one day and a list, with drag and drop. Birthdays gain gifts (role, item), coin gifts between members with no public message, a monthly calendar image and a personalized direct message',
          },
          {
            h2: 'Analytics: ask your question with Ctrl J',
            body: 'Press Ctrl J and write your question the way you would say it: Kotbo understands French and English, sets the period and the view, then opens a short commented report leading to the full statistic',
            points: [
              'Exact periods: “in January”, “from the 3rd to the 10th”, “yesterday”',
              'A channel or a member, with #channel or “of @name”, without changing the page filters',
              '“Why” shows what moved the most, “vs” compares with the previous period, and the report can be copied as text',
              '“Warn me if messages drop by 30%” opens the alert form already filled in: nothing is created without you',
              'On the free plan, 3 questions per month without an exact period; the Plus plan lifts the limit',
              'One window to export and schedule alerts and reports, with ready-made templates',
            ],
          },
          {
            h2: 'Also new',
            body: 'To make your team’s daily work simpler',
            points: [
              'Recruitment: steps, rank and trial period for each form',
              'Staff: non-staff poles, custom permissions and absence approval by the superior of your choice',
              'Workflows: many ready-made templates and triggers you can share by code',
              'Events: advent calendar and egg hunt',
              'Bump: French.gg is recognized as a bump bot',
              'Billing: an alert and three days of grace if a payment fails',
              'Dashboard: much more comfortable on mobile',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'kotbo-10-1-3',
    date: '2026-11-30',
    author: 'Klaynight',
    modules: [
      'tickets',
    ],
    text: {
      fr: {
        h1: 'Kotbo 10.1.3 : domaine perso réparé, ticket web refait et anniversaires',
        title: 'Kotbo 10.1.3 : domaine perso, ticket web et anniversaires',
        description: 'Patch Kotbo 10.1.3 : domaine personnalisé réparé, formulaire de ticket web refait, liens du dashboard corrigés et module Anniversaires en bêta.',
        teaser: 'Kotbo 10.1.3 : domaine perso, tickets et anniversaires',
        lead: 'Ce patch supprime l’écran d’activation, répare ce qui bloquait sur les domaines personnalisés, soigne le formulaire de ticket web et supprime des liens cassés. Il ajoute aussi les anniversaires, en bêta',
        sections: [
          {
            h2: 'Plus d’écran d’activation',
            body: 'Certains serveurs tombaient sur un écran qui réclamait un code, et le bot n’y faisait plus rien. Cet écran n’existe plus : dès que Kotbo est sur ton serveur, il fonctionne. Si on t’a offert un code, saisis-le à la fin du parcours de configuration. La commande /activate disparaît',
          },
          {
            h2: 'Le domaine personnalisé',
            body: 'Sur ton propre domaine, les membres, les salons et les rôles étaient bloqués. Les retours, le rapport d’erreur, le ticket web et des pages publiques l’étaient aussi. Tout fonctionne à nouveau',
          },
          {
            h2: 'Le formulaire de ticket web',
            body: 'La description de ton panneau de tickets s’affiche avec sa mise en forme Discord, et la page reprend la présentation des autres pages publiques. Dans le dashboard, le badge « Avec formulaire » accorde le nombre de questions',
          },
          {
            h2: 'Les notes de mise à jour',
            body: 'Si tu retires sur Discord l’abonnement aux notes de mise à jour, Kotbo ne te réabonne plus. Pour les recevoir à nouveau, choisis un salon depuis le dashboard',
          },
          {
            h2: 'Les anniversaires, en bêta',
            body: 'Chaque membre enregistre sa date avec /anniversaire definir : le jour et le mois, jamais l’année. Le jour J, à minuit dans le fuseau de ton serveur, le bot publie une annonce et donne un rôle pendant 24 heures. Ce module fait partie de l’offre payante',
            points: [
              'Personne d’autre que le membre ne peut saisir sa date',
              'Le salon, le rôle et le message se règlent sur la page Anniversaires du dashboard',
              'La date est effacée si le membre la retire ou quitte le serveur',
            ],
          },
          {
            h2: 'Et aussi',
            body: 'Quelques correctifs du dashboard et du site de ton serveur',
            points: [
              'Les boutons Configurer et Détails ne mènent plus à une page introuvable',
              'Un seul avatar par membre dans les classements Analytics',
              'Dans les quêtes, Partir d’un modèle t’amène à la galerie',
              'Les pages suivantes du forum de ton site peuvent être trouvées par les moteurs de recherche',
              'Santé du serveur, Prestige, Clans, Drops, Déclencheurs et Réseaux sociaux sortent de bêta',
            ],
          },
        ],
      },
      en: {
        h1: 'Kotbo 10.1.3: custom domains fixed, new web ticket form and birthdays',
        title: 'Kotbo 10.1.3: custom domains, web tickets and birthdays',
        description: 'Kotbo 10.1.3 patch: custom domains fixed, reworked web ticket form, repaired dashboard links and a Birthdays module in beta.',
        teaser: 'Kotbo 10.1.3: custom domains, tickets and birthdays',
        lead: 'This patch removes the activation screen, fixes what was blocked on custom domains, tidies up the web ticket form and removes broken links. It also adds birthdays, in beta',
        sections: [
          {
            h2: 'No more activation screen',
            body: 'Some servers landed on a screen asking for a code, and the bot did nothing there. That screen is gone: as soon as Kotbo is on your server, it works. If you were given a code, enter it at the end of the setup flow. The /activate command is removed',
          },
          {
            h2: 'Custom domains',
            body: 'On your own domain, members, channels and roles were blocked. So were feedback, error reports, the web ticket form and some public pages. Everything works again',
          },
          {
            h2: 'The web ticket form',
            body: 'The description of your ticket panel now shows with its Discord formatting, and the page matches the other public pages. In the dashboard, the form badge now gets the question count right',
          },
          {
            h2: 'Update notes',
            body: 'If you remove the update notes subscription on Discord, Kotbo no longer subscribes you again. To get them back, pick a channel from the dashboard',
          },
          {
            h2: 'Birthdays, in beta',
            body: 'Members save their own date with /birthday set: day and month, never the year. On the day, at midnight in your server’s time zone, the bot posts an announcement and gives a role for 24 hours. This module is part of the paid plan',
            points: [
              'Only the member can enter their date',
              'The channel, role and message are set on the Birthdays page of the dashboard',
              'The date is deleted if the member removes it or leaves the server',
            ],
          },
          {
            h2: 'Also fixed',
            body: 'A few fixes for the dashboard and your server website',
            points: [
              'Configure and Details buttons no longer lead to a missing page',
              'One avatar per member in Analytics rankings',
              'In quests, starting from a template takes you to the gallery',
              'Further pages of your website forum can be found by search engines',
              'Server health, Prestige, Clans, Drops, Triggers and Social networks are out of beta',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'kotbo-10-1-2',
    date: '2026-11-30',
    author: 'Klaynight',
    modules: [
      'tickets',
    ],
    text: {
      fr: {
        h1: 'Kotbo 10.1.2 : la connexion sur domaine perso rétablie et des tickets de nouveau lisibles',
        title: 'Kotbo 10.1.2 : connexion sur domaine perso rétablie',
        description: 'Kotbo 10.1.2 : connexion sur domaine personnalisé rétablie, tickets web et e-mail de nouveau lisibles et dashboard plus solide quand Discord tarde.',
        teaser: 'Kotbo 10.1.2 : domaine perso et tickets réparés',
        lead: 'Cette mise à jour corrige trois problèmes du dashboard. Tu peux à nouveau te connecter sur ton domaine personnalisé et répondre aux tickets reçus par le web ou par e-mail',
        sections: [
          {
            h2: 'La connexion sur ton domaine perso',
            body: 'La connexion au dashboard depuis un domaine personnalisé affichait une erreur 404. Elle fonctionne à nouveau. Une fois connecté, ce domaine n’affiche que le serveur auquel il est relié. Le domaine se règle sur la page Identité du dashboard',
          },
          {
            h2: 'Les tickets web et e-mail',
            body: 'Une demande envoyée par le formulaire web ou par e-mail apparaissait comme fermée dans le dashboard. Elle s’ouvre désormais normalement et tu peux y répondre',
            points: [
              'Si un ticket ne se charge pas, un message te le dit',
              'Le ticket précédent ne reste plus à l’écran',
            ],
          },
          {
            h2: 'Un dashboard plus solide quand Discord tarde',
            body: 'Au démarrage du bot, ou pendant une panne de Discord, certains serveurs ne sont pas encore disponibles. Le dashboard pouvait alors planter. Un serveur indisponible est maintenant mis de côté le temps que Discord le renvoie, sans bloquer la liste de tes autres serveurs',
          },
        ],
      },
      en: {
        h1: 'Kotbo 10.1.2: custom domain sign-in restored and tickets readable again',
        title: 'Kotbo 10.1.2: custom domain sign-in restored',
        description: 'Kotbo 10.1.2: custom domain sign-in restored, web and email tickets readable again and a sturdier dashboard when Discord is slow.',
        teaser: 'Kotbo 10.1.2: custom domain and tickets fixed',
        lead: 'This update fixes three dashboard issues. You can sign in on your custom domain again and reply to tickets received from the web or by email',
        sections: [
          {
            h2: 'Signing in on your custom domain',
            body: 'Signing in to the dashboard from a custom domain returned a 404 error. It works again. Once signed in, that domain only shows the server it is linked to. The domain is set on the Identity page of the dashboard',
          },
          {
            h2: 'Web and email tickets',
            body: 'A request sent through the web form or by email showed as closed in the dashboard. It now opens normally and you can reply to it',
            points: [
              'If a ticket fails to load, a message tells you',
              'The previous ticket no longer stays on screen',
            ],
          },
          {
            h2: 'A sturdier dashboard when Discord is slow',
            body: 'While the bot starts, or during a Discord outage, some servers are not available yet. The dashboard could then crash. An unavailable server is now set aside until Discord sends it back, without blocking the list of your other servers',
          },
        ],
      },
    },
  },
  {
    slug: 'kotbo-10-1-1',
    date: '2026-11-29',
    author: 'Klaynight',
    modules: [
      'tickets',
    ],
    text: {
      fr: {
        h1: 'Kotbo 10.1.1 : choisis le salon des nouveautés, des tickets plus fiables et un RPG mieux traduit',
        title: 'Kotbo 10.1.1 : salon des nouveautés et tickets plus fiables',
        description: 'Kotbo 10.1.1 : salon des notes de mise à jour au choix, quotas de tickets par type, refus du RPG et de l’économie traduits et dashboard peaufiné.',
        teaser: 'Kotbo 10.1.1 : salon des nouveautés au choix et tickets plus fiables',
        lead: 'Cette mise à jour te laisse choisir où Kotbo publie ses notes de mise à jour. Elle corrige aussi les tickets, traduit les refus du RPG et de l’économie, et soigne plusieurs détails du dashboard',
        sections: [
          {
            h2: 'Les notes de mise à jour dans le salon de ton choix',
            body: 'Sur la page Mises à jour du dashboard, choisis le salon des notes de mise à jour, puis enregistre',
            points: [
              'Il faut le droit de gérer les réglages du serveur',
              'Le bot doit voir ce salon et pouvoir y gérer les webhooks',
              'Quand Kotbo choisit lui-même un salon, il y poste un message avec un lien pour en changer',
              'Si tu changes de salon, il retire l’ancien abonnement ou te prévient s’il n’y arrive pas',
            ],
          },
          {
            h2: 'Des tickets plus fiables',
            body: 'Dans les réglages des tickets, onglet Types, chaque type peut avoir ses limites : tickets ouverts, délai entre deux demandes, nombre par période et réouvertures. Un champ vide garde la valeur du serveur, et seules les limites activées sur le serveur sont proposées',
            points: [
              'La limite de réouvertures d’un type est respectée',
              'Le bouton « Restaurer » affiche le bon nombre d’essais restants',
              'Le bouton « Dossier » ne fait plus planter la page',
              'La page ne signale plus des changements que tu n’as pas faits',
            ],
          },
          {
            h2: 'Le RPG et l’économie dans ta langue',
            body: 'Quand une action est refusée au RPG, à l’arène, au village ou sur le marché, l’explication s’affiche dans la langue du joueur. La commande /roulette est entièrement traduite, et le coût de création d’une guilde apparaît avant de valider',
          },
          {
            h2: 'Et aussi',
            body: 'Le reste de la mise à jour',
            points: [
              'Les raccourcis du dashboard affichent ⌘ sur Mac, iPhone et iPad, et Ctrl ailleurs',
              'Les aperçus de messages Discord suivent le mode clair',
              'La page Réseau explique clairement quand tu n’y as pas accès',
              'Les pages publiques sont mieux protégées contre un CSS personnalisé malveillant',
              'Un grand nettoyage du code corrige plusieurs petits bugs',
            ],
          },
        ],
      },
      en: {
        h1: 'Kotbo 10.1.1: pick your update notes channel, more reliable tickets and a better translated RPG',
        title: 'Kotbo 10.1.1: update notes channel and reliable tickets',
        description: 'Kotbo 10.1.1: choose the update notes channel, per-type ticket limits, translated RPG and economy refusals and a polished dashboard.',
        teaser: 'Kotbo 10.1.1: pick your update notes channel and get more reliable tickets',
        lead: 'This update lets you choose where Kotbo posts its update notes. It also fixes tickets, translates RPG and economy refusals and polishes several dashboard details',
        sections: [
          {
            h2: 'Update notes in the channel you choose',
            body: 'On the Updates page of the dashboard, pick the update notes channel, then save',
            points: [
              'You need permission to manage the server settings',
              'The bot must see the channel and be able to manage its webhooks',
              'When Kotbo picks a channel itself, it posts a message there with a link to change it',
              'If you switch channels, it removes the old subscription or tells you when it cannot',
            ],
          },
          {
            h2: 'More reliable tickets',
            body: 'In the ticket settings, Types tab, each type can have its own limits: open tickets, delay between requests, number per period and reopenings. An empty field keeps the server value, and only the limits enabled on the server are offered',
            points: [
              'The reopening limit of a type is now applied',
              'The restore button shows the right number of attempts left',
              'The member file button no longer crashes the page',
              'The page no longer reports changes you did not make',
            ],
          },
          {
            h2: 'RPG and economy in your language',
            body: 'When an action is refused in the RPG, the arena, the village or the marketplace, the explanation shows in the player’s language. The /roulette command is fully translated, and the guild creation cost appears before you confirm',
          },
          {
            h2: 'Also new',
            body: 'The rest of the update',
            points: [
              'Dashboard shortcuts show ⌘ on Mac, iPhone and iPad, and Ctrl elsewhere',
              'Discord message previews follow light mode',
              'The Network page clearly says when you have no access',
              'Public pages are better protected against malicious custom CSS',
              'A large code cleanup fixes several small bugs',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'kotbo-10-1',
    date: '2026-11-28',
    author: 'Klaynight',
    modules: [
      'tickets',
      'giveaways',
      'quests',
      'automod',
    ],
    text: {
      fr: {
        h1: 'Kotbo 10.1 : un dashboard repensé, des tickets sans Discord et des giveaways à conditions',
        title: 'Kotbo 10.1 : dashboard repensé et tickets sans Discord',
        description: 'Kotbo 10.1 : nouvel accueil du dashboard, tickets par formulaire web ou e-mail, giveaways à conditions, quêtes sur mesure et suivi confidentiel.',
        teaser: 'Kotbo 10.1 : dashboard repensé, tickets sans Discord et giveaways à conditions',
        lead: 'Kotbo 10.1 rend ton quotidien plus simple : le dashboard est repensé et ton serveur accueille des demandes depuis le web. Tu choisis aussi qui peut participer à tes giveaways, tu composes tes propres quêtes et tu donnes à ton équipe un espace confidentiel',
        sections: [
          {
            h2: 'Un dashboard repensé',
            body: 'L’accueil commence par ce qui attend ton staff : tickets sans prise en charge, sanctions sans rapport, absences à valider. En dessous, tu composes ta page avec des widgets ou tu pars d’un modèle',
            points: [
              'Le planning et le calendrier sont refaits',
              'Ton espace personnel, les profils et les préférences sont réorganisés',
              'Les thèmes clair et sombre changent de couleurs, avec une nouvelle police',
              'Ajouter Kotbo tient en un clic depuis « Mes serveurs », avec une installation express en trois écrans sur un serveur neuf',
            ],
          },
          {
            h2: 'Kotbo sort de Discord',
            body: 'Une personne bannie, un partenaire ou un visiteur peut te contacter sans passer par Discord',
            items: [
              {
                title: 'Formulaire web',
                body: 'Tu l’actives dans les réglages des tickets et tu partages le lien. La personne suit sa demande depuis un lien privé, et ton staff répond depuis le dashboard',
              },
              {
                title: 'E-mail',
                body: 'Des tickets peuvent aussi s’ouvrir à partir d’e-mails reçus, une fois ta messagerie reliée',
              },
              {
                title: 'Boutique',
                body: 'Avec l’offre Plus, ta boutique a sa page publique',
              },
              {
                title: 'Pages à ton image',
                body: 'Dans Pages publiques, tu règles les couleurs et la police de tes classements et giveaways, avec un aperçu en direct',
              },
            ],
          },
          {
            h2: 'Des giveaways avec tes conditions',
            body: 'Pour chaque giveaway, tu décides qui peut gagner : rôle, ancienneté, boost, messages ou temps en vocal, invitations, niveau, vote Top.gg ou présence sur un autre serveur',
            points: [
              'Toutes les conditions sont exigées, ou une seule parmi un groupe',
              'Le bouton « Vérifier mes conditions » montre au membre ce qui lui manque',
              'Kotbo revérifie avant le tirage, et peut créer un événement Discord à l’heure du résultat',
            ],
          },
          {
            h2: 'Des quêtes sur mesure',
            body: 'Les quêtes de communauté et du jeu de rôle sont réunies sur une seule page. Elles font partie de l’offre Plus',
            items: [
              {
                title: 'L’objectif',
                body: 'Messages, vocal, réactions, invitations, niveau, série de jours, tickets',
              },
              {
                title: 'Les conditions',
                body: 'Salons, rôles, mots-clés, jours, heures ou quête à finir avant',
              },
              {
                title: 'Les récompenses',
                body: 'XP, rôle, objet, concours ou message, au choix et cumulables',
              },
            ],
          },
          {
            h2: 'Suivi confidentiel, en bêta',
            body: 'Certaines situations ne doivent pas circuler dans un salon staff. Ce module de l’offre Plus donne à une petite cellule un endroit à part pour le soutien et la médiation',
            points: [
              'Seul le propriétaire du serveur choisit qui en fait partie',
              'Les dossiers et les fiches sont chiffrés, et les consultations sont tracées',
              'Personne n’accède au dossier qui le concerne',
              'Les membres signalent avec /confidentiel, anonymement s’ils le souhaitent',
            ],
          },
          {
            h2: 'Une modération plus précise',
            body: 'La sécurité reste gratuite, et elle gagne en finesse',
            items: [
              {
                title: 'AutoMod de Discord',
                body: 'Ses déclenchements apparaissent dans les sanctions et les journaux, et peuvent donner un avertissement automatique',
              },
              {
                title: 'Filtres',
                body: 'Symboles haineux, listes de tags prêtes à bloquer, sévérité des liens et exemption d’une catégorie entière',
              },
              {
                title: 'Lien et captcha',
                body: 'Un nouveau niveau vérifie un membre sans connexion Discord. En contrepartie, il ne détecte pas un lien transmis à quelqu’un d’autre',
              },
              {
                title: 'Sanctions',
                body: 'Poids par palier, rappels sans poids, bans jusqu’à un an et infractions supprimées restaurables',
              },
            ],
          },
          {
            h2: 'Et aussi',
            body: 'Le reste de la version',
            points: [
              'Chaque type de journal s’active à part, avec son salon',
              'Organigramme du staff en dessin libre et rôles de pôle synchronisés',
              'Réseau de serveurs, chacun avec l’offre Plus, et serveur staff inclus dans l’offre du principal',
              'Nouveaux déclencheurs, conditions et actions dans les automatisations',
              'Un gros lot de correctifs de sécurité, de paiement et de fiabilité',
            ],
          },
        ],
        faq: [
          {
            q: 'Les tickets sans Discord sont-ils gratuits ?',
            a: 'Oui, le module Tickets fait partie de l’offre gratuite',
          },
          {
            q: 'Les giveaways à conditions sont-ils gratuits ?',
            a: 'Oui, le module Giveaways fait partie de l’offre gratuite',
          },
          {
            q: 'Qu’est-ce qui demande l’offre Plus ?',
            a: 'La page publique de boutique, les quêtes, le suivi confidentiel et le réseau de serveurs',
          },
        ],
      },
      en: {
        h1: 'Kotbo 10.1: a redesigned dashboard, tickets without Discord and giveaway entry conditions',
        title: 'Kotbo 10.1: new dashboard and tickets without Discord',
        description: 'Kotbo 10.1: new dashboard home, tickets by web form or email, giveaway entry conditions, custom quests, confidential follow-up and finer moderation.',
        teaser: 'Kotbo 10.1: redesigned dashboard, tickets without Discord and giveaway conditions',
        lead: 'Kotbo 10.1 makes daily work simpler: the dashboard is redesigned and your server takes requests from the web. You also choose who can enter your giveaways, build your own quests and give your team a confidential space',
        sections: [
          {
            h2: 'A redesigned dashboard',
            body: 'The home page starts with what your staff has to handle: unclaimed tickets, sanctions without a report, absences to approve. Below it, you arrange widgets or start from a template',
            points: [
              'Planning and calendar are rebuilt',
              'Your personal space, profiles and preferences are reorganised',
              'Light and dark themes get new colours and a new font',
              'Adding Kotbo takes one click from “My servers”, with a three-screen express setup on a new server',
            ],
          },
          {
            h2: 'Kotbo steps outside Discord',
            body: 'A banned person, a partner or a visitor can reach you without going through Discord',
            items: [
              {
                title: 'Web form',
                body: 'You turn it on in the ticket settings and share the link. The person follows their request from a private link, and your staff replies from the dashboard',
              },
              {
                title: 'Email',
                body: 'Tickets can also open from incoming emails, once your mailbox is connected',
              },
              {
                title: 'Shop',
                body: 'With the Plus plan, your shop gets its own public page',
              },
              {
                title: 'Pages in your colours',
                body: 'In Public pages, you set the colours and font of your leaderboards and giveaways, with a live preview',
              },
            ],
          },
          {
            h2: 'Giveaways with your conditions',
            body: 'For each giveaway, you decide who can win: role, seniority, boost, messages or voice time, invites, level, Top.gg vote or membership of another server',
            points: [
              'Require every condition, or just one from a group',
              'A button shows members what they are missing',
              'Kotbo checks again before the draw, and can create a Discord event at draw time',
            ],
          },
          {
            h2: 'Custom quests',
            body: 'Community and role-playing quests now live on a single page. They are part of the Plus plan',
            items: [
              {
                title: 'Goal',
                body: 'Messages, voice, reactions, invites, level, daily streak, tickets',
              },
              {
                title: 'Conditions',
                body: 'Channels, roles, keywords, days, hours or a quest to finish first',
              },
              {
                title: 'Rewards',
                body: 'XP, role, item, giveaway or message, and you can combine them',
              },
            ],
          },
          {
            h2: 'Confidential follow-up, in beta',
            body: 'Some situations should not circulate in a staff channel. This Plus module gives a small team a separate place for support and mediation',
            points: [
              'Only the server owner chooses who is in it',
              'Cases and records are encrypted, and every access is logged',
              'Nobody can open the case that concerns them',
              'Members report with /confidential, anonymously if they want',
            ],
          },
          {
            h2: 'Finer moderation',
            body: 'Security stays free, and gets more precise',
            items: [
              {
                title: 'Discord AutoMod',
                body: 'Its triggers show up in sanctions and logs, and can add an automatic warning',
              },
              {
                title: 'Filters',
                body: 'Hate symbols, ready-made server tag blocklists, link strictness and whole-category exemptions',
              },
              {
                title: 'Link and captcha',
                body: 'A new level verifies a member without a Discord login. The trade-off: it cannot tell when the link was passed to someone else',
              },
              {
                title: 'Sanctions',
                body: 'A weight per tier, weightless reminders, bans up to a year and restorable deleted infractions',
              },
            ],
          },
          {
            h2: 'Also new',
            body: 'The rest of the release',
            points: [
              'Each log type can be switched on separately, with its own channel',
              'Free-form staff org chart and synced department roles',
              'Server networks, each server on the Plus plan, and a linked staff server covered by the main plan',
              'New triggers, conditions and actions in automations',
              'A large batch of security, billing and reliability fixes',
            ],
          },
        ],
        faq: [
          {
            q: 'Are tickets without Discord free?',
            a: 'Yes, the Tickets module is part of the free plan',
          },
          {
            q: 'Are giveaway conditions free?',
            a: 'Yes, the Giveaways module is part of the free plan',
          },
          {
            q: 'What needs the Plus plan?',
            a: 'The public shop page, quests, confidential follow-up and server networks',
          },
        ],
      },
    },
  },
  {
    slug: 'aegisai-espace-developpeur-discord-organisations',
    date: '2026-11-25',
    author: 'Klaynight',
    text: {
      fr: {
        h1: 'AegisAI : connexion Discord, demandes de clés par MP, organisations et bêta gratuite',
        title: 'AegisAI : connexion Discord, clés par MP et organisations',
        description:
          'AegisAI passe à la connexion Discord : demandes de clés avec notification en MP, organisations, statistiques par portée et offre bêta gratuite.',
        teaser: 'AegisAI : connexion Discord, clés par MP, organisations et bêta gratuite',
        lead: 'Jusqu’ici, il fallait déjà avoir un token de bot pour ouvrir l’espace développeur d’AegisAI. C’est terminé : tout le monde se connecte désormais avec Discord, demande sa clé depuis le dashboard et suit son usage par organisation',
        sections: [
          {
            h2: 'Tout passe par la connexion Discord',
            body: 'L’ancienne connexion par clé API sur le portail est supprimée. Tu te connectes en un clic avec ton compte Discord sur aegisai.kotbo.fr/portal, aussi bien pour tester et gérer tes clés que pour l’administration',
            points: [
              'Une seule session unifiée pour l’espace développeur et l’administration selon tes droits Discord',
              'Redirection automatique vers la page demandée après connexion',
              'Plus de token brut à taper dans un formulaire de connexion',
            ],
          },
          {
            h2: 'Demander une clé et être prévenu en MP Discord',
            body: 'Si tu n’as pas encore de clé API, tu en fais la demande directement dans l’onglet Clés API du dashboard en indiquant le nom de ton bot, l’usage prévu et, si tu veux, une organisation',
            steps: [
              { title: 'Autorise les messages privés', body: 'Sur la page de connexion ou dans tes préférences, active l’option pour recevoir un MP Discord quand ta clé est prête. Cela t’ajoute au serveur Discord commun si tes MP sont fermés aux inconnus' },
              { title: 'Soumets ta demande', body: 'Ton dossier part dans la file de validation des administrateurs avec tes coordonnées Discord et ton nom de bot' },
              { title: 'Reçois le lien en MP', body: 'Dès que la demande est validée, le bot AegisAI t’envoie un message privé avec un lien direct vers la clé sur ton espace membre. Une notification interne reste visible sur le site si tes MP restent bloqués' },
              { title: 'Révèle ton token une seule fois', body: 'Le secret n’est jamais envoyé en clair dans Discord. Tu le révèles une seule fois depuis le site, et tu peux le régénérer à tout moment en cas de perte' },
            ],
          },
          {
            h2: 'Organisations, managers et statistiques dédiées',
            body: 'Un bot est rarement géré par une seule personne sur la durée. Le nouvel espace membre te laisse organiser tes accès sans partager ton token principal à l’aveugle',
            items: [
              { title: 'Organisations', body: 'Regroupe plusieurs clés sous une même équipe et invite des membres par identifiant Discord avec le rôle owner, admin ou member' },
              { title: 'Managers par clé', body: 'Ajoute un collaborateur sur une clé précise en tant que manager (stats, rotation, révocation) ou viewer (lecture seule des statistiques)' },
              { title: 'Statistiques filtrées', body: 'Le graphique d’usage se filtre sur toutes tes clés, sur une organisation entière ou sur un seul bot, avec des chiffres réels mis à jour en direct' },
              { title: 'Rotation et révocation', body: 'Tu crées une nouvelle clé sur un bot ou tu coupes un token compromis directement depuis le dashboard' },
            ],
          },
          {
            h2: 'Bêta gratuite et socle pour la suite',
            body: 'Un onglet Facturation fait son apparition dans le dashboard avec le détail de l’offre Bêta gratuite : aucune carte bancaire demandée et une limite par défaut de 60 requêtes par minute par clé. Les plans payants viendront après la bêta, sans coupure surprise pour les clés existantes. La référence complète des routes, exemples et codes HTTP est centralisée sur kotbo.fr/docs/aide/aegisai-api',
          },
        ],
        faq: [
          {
            q: 'Peut-on encore se connecter avec un token API sur le portail ?',
            a: 'Non. La connexion par clé est retirée : tout passe par la connexion Discord OAuth2',
          },
          {
            q: 'Mon token est-il envoyé en clair dans le MP Discord ?',
            a: 'Non. Le MP contient uniquement la confirmation et un lien direct vers ton tableau de bord, où le token s’affiche une seule fois',
          },
          {
            q: 'Que se passe-t-il si mes MP Discord sont fermés ?',
            a: 'L’acceptation crée toujours une notification visible dans ton espace membre dès ta connexion au site, et les administrateurs peuvent relancer l’envoi du MP plus tard',
          },
          {
            q: 'L’API AegisAI est-elle payante pendant la bêta ?',
            a: 'Non. L’offre Bêta gratuite ne demande aucune carte bancaire',
          },
        ],
      },
      en: {
        h1: 'AegisAI: Discord login, DM key delivery, organisations and free beta',
        title: 'AegisAI: Discord login, DM keys, organisations, free beta',
        description:
          'AegisAI moves to Discord-only login, adds API key requests with Discord DM notifications, organisations, key managers, scoped stats and a Free Beta tier.',
        teaser: 'AegisAI: Discord login, DM key delivery, organisations and free beta',
        lead: 'Until now, you already needed a bot token just to open the AegisAI developer space. That is over: everyone now signs in with Discord, requests keys from the dashboard and tracks usage by organisation',
        sections: [
          {
            h2: 'Everything goes through Discord login',
            body: 'The old API-key login form on the portal is gone. You sign in with one click using Discord at aegisai.kotbo.fr/portal, whether you manage your own keys or administer the platform',
            points: [
              'One unified session for the developer dashboard and admin views based on your Discord permissions',
              'Automatic redirect back to the requested page after sign-in',
              'No raw bot token to paste into a login box',
            ],
          },
          {
            h2: 'Request a key and get notified by Discord DM',
            body: 'If you do not have an API key yet, submit a request from the API keys tab with your bot name, intended use and an optional organisation',
            steps: [
              { title: 'Allow direct messages', body: 'On the sign-in screen or in your preferences, tick the Discord DM option so the bot can message you when your key is ready. This adds permission to join the shared Discord server if your DMs are closed to strangers' },
              { title: 'Send your request', body: 'Your request enters the team review queue with your Discord profile and bot details' },
              { title: 'Get the direct link by DM', body: 'As soon as an administrator approves it, the AegisAI bot sends a DM linking straight to your key in the dashboard. An in-app alert is also created in case your DMs are blocked' },
              { title: 'Reveal your token once', body: 'The raw secret is never sent in plain text over Discord. You reveal it once on the website, and you can rotate the key at any time if it gets lost' },
            ],
          },
          {
            h2: 'Organisations, managers and scoped stats',
            body: 'A bot is rarely maintained by a single person forever. The updated dashboard lets you share access without handing out your root secret blindly',
            items: [
              { title: 'Organisations', body: 'Group several keys under a shared team workspace and invite members by Discord ID with the owner, admin or member role' },
              { title: 'Per-key managers', body: 'Assign a teammate on a single key as a manager (stats, rotation, revocation) or viewer (read-only stats)' },
              { title: 'Scoped statistics', body: 'Filter usage charts across all your keys, a single organisation or one bot, using real live metrics' },
              { title: 'Key rotation and revocation', body: 'Issue a replacement token or revoke a leaked key straight from the dashboard' },
            ],
          },
          {
            h2: 'Free beta and billing foundation',
            body: 'A Billing tab now appears in the dashboard showing the active Free Beta plan: no credit card required and a default 60 requests per minute limit per key. Paid tiers will follow after the beta without cutting off existing keys overnight. Full endpoint specs, code samples and status codes live at kotbo.fr/docs/en/aide/aegisai-api',
          },
        ],
        faq: [
          {
            q: 'Can I still sign in to the portal with an API key?',
            a: 'No. API-key login has been removed; authentication uses Discord OAuth2 only',
          },
          {
            q: 'Is my raw token sent in plain text in the Discord DM?',
            a: 'No. The DM only contains confirmation and a direct link to your dashboard, where the token is revealed once',
          },
          {
            q: 'What if my Discord DMs are closed?',
            a: 'Approval always creates an unread notification inside your dashboard, and administrators can also resend the DM later',
          },
          {
            q: 'Do I have to pay for the AegisAI API during the beta?',
            a: 'No. The Free Beta plan requires no credit card',
          },
        ],
      },
    },
  },
  {
    slug: 'kotbo-10-0',
    date: '2026-11-20',
    author: 'Klaynight',
    modules: ['seasons', 'reputation', 'drops', 'leveling'],
    text: {
      fr: {
        h1: 'Kotbo 10.0 : ton bot et ton domaine, les tags de serveur, des modules de communauté refaits',
        title: 'Kotbo 10.0 : ton bot, ton domaine et les tags de serveur',
        description:
          'Kotbo 10.0 : ton bot et ton domaine, l’automod des tags de serveur, des modules de communauté refaits et l’import des niveaux MEE6 ou DraftBot.',
        teaser: 'Kotbo 10.0 : ton bot, ton domaine, les tags de serveur et l’import de tes niveaux',
        lead: 'Kotbo 10.0 donne à ton serveur sa propre identité : tu peux lancer ton bot sous ton nom, servir ton dashboard sur ton domaine et suivre l’effet de ton tag de serveur. Réputation, Saisons, Suggestions, Starlight et Drops sont refaits, et tu reprends tes niveaux depuis MEE6 ou DraftBot',
        sections: [
          {
            h2: 'Ton bot et ton domaine',
            body: 'La page Identité du dashboard règle le profil de Kotbo chez toi, ou lance ton propre bot. Ces options font partie de l’offre Plus',
            items: [
              { title: 'Le profil de Kotbo chez toi', body: 'Tu choisis le nom, la photo et la bannière que ton serveur voit, importées depuis ton ordinateur ou par un lien' },
              { title: 'Ton propre bot', body: 'Tu colles le jeton d’une application créée sur le portail développeur de Discord, et Kotbo la lance. Ton bot ne reste que sur ton serveur, et tu peux revenir au bot Kotbo quand tu veux' },
              { title: 'Ton domaine', body: 'Ton dashboard s’ouvre sur ton adresse, et seulement pour ton serveur' },
            ],
            points: ['Si ton serveur quitte l’offre Plus, ton bot perso s’arrête'],
          },
          {
            h2: 'Tags de serveur : les suivre, les protéger, les mesurer',
            body: 'Les tags de serveur Discord s’affichent à côté des pseudos. Kotbo les prend en charge de bout en bout',
            items: [
              { title: 'Un automod dédié', body: 'Dans Filtres, onglet Tags, tes règles s’appliquent à l’arrivée d’un membre et à son changement de tag. Kotbo repère les tags qui imitent le tien et met en quarantaine quand une vague de membres arrive avec le même' },
              { title: 'L’effet de ton tag', body: 'La carte « Le tag amène-t-il des membres ? » d’Analytics estime son effet sur les arrivées, à partir d’un relevé chaque soir de ses porteurs' },
              { title: 'Une fiche par serveur', body: 'Chiffres clés, profil public, invitation et porteurs du tag sur une seule fiche, qui s’ouvre d’un clic depuis un tag' },
            ],
            points: ['Le tag apparaît à côté des membres dans les invitations, les niveaux, les tickets et les listes de membres'],
          },
          {
            h2: 'Réputation, Saisons, Suggestions, Starlight, Drops : tout est refait',
            body: 'Ces modules ont maintenant le même confort : une page claire, des réglages par serveur, des récompenses et des conseils quand quelque chose bloque',
            items: [
              { title: 'Réputation', body: 'Des rôles à partir de certains paliers, avec une annonce. Un remerciement peut rapporter de l’XP et des pièces, et se donner par réaction. Des garde-fous évitent les abus et le staff peut ajuster un score' },
              { title: 'Saisons', body: 'Le classement compte l’XP gagnée pendant la période, sans remettre les niveaux à zéro. Récompenses, paliers et annonces se règlent, et chaque fin de saison a son bilan et son palmarès' },
              { title: 'Suggestions', body: 'Tu peux revenir sur une décision, récompenser l’auteur d’une idée retenue, créer des catégories et fixer un seuil de votes' },
              { title: 'Starlight', body: 'Une galerie réunit les messages à la une. Tu récompenses les auteurs, tu exclus des membres et tu règles un seuil par salon' },
              { title: 'Drops', body: 'Un drop peut attendre que son salon soit actif. Les jackpots font gagner un multiple du montant un drop sur N, et des règles de ramassage fixent plafond, ancienneté ou rôle requis' },
              { title: 'Salons fun', body: 'Les jeux se règlent en tuiles qu’il suffit d’activer, et le quiz se joue aussi sur le web' },
            ],
          },
          {
            h2: 'Reprendre tes niveaux',
            body: 'Tu changes de bot de niveaux ? Tes membres gardent leur progression',
            items: [
              { title: 'Quatre sources', body: 'MEE6, DraftBot, Lurkr et Tatsu s’importent depuis la page Niveaux', link: { feature: 'leveling', label: 'Lire l’article sur les niveaux' } },
              { title: 'Lecture par IA', body: 'Tu peux aussi donner une capture d’écran ou un texte de classement : une IA le lit et le convertit' },
            ],
            points: ['Le classement public des niveaux est fermé à l’aspiration, pour que personne ne copie ton classement'],
          },
          {
            h2: 'Suivi des boosts',
            body: 'Un badge s’affiche à côté du pseudo des boosters, dans leur fiche et sur leur profil public. L’onglet Boosts montre la courbe, la liste des boosters et un journal, calcule les avantages que ton serveur débloque, et Kotbo te prévient quand un boost se perd',
          },
          {
            h2: 'Un dashboard accessible, et en deux langues',
            body: 'Le dashboard suit les règles du référentiel d’accessibilité RGAA',
            points: [
              'Focus visible, champs étiquetés, fenêtres pilotables au clavier',
              'Graphiques accompagnés d’un tableau de données, contrastes renforcés',
              'Changement de langue sans recharger la page',
              'Commandes en anglais, et textes envoyés sur Discord dans la langue de ton serveur',
            ],
          },
          {
            h2: 'Et aussi',
            body: 'Le reste de la version',
            points: [
              'Accueil du dashboard : cinq nouveaux blocs (Pulse, Shield, mes tâches, boosts, climat) et une barre latérale redimensionnable',
              'Modération : emojis, stickers et emojis d’un autre serveur interdits, plus d’images d’arnaque reconnues par Kotbo Vision, compteur de comptes piégés du honeypot',
              'Kotbo × AegisAI réentraîné sur 157 074 messages, 97,5 % de précision : un modèle quatre fois plus léger, environ 7 ms par message',
              'Fiche membre : historique de l’identité du membre',
              'Facturation : transfert de l’abonnement vers un autre serveur',
              'Aperçus de liens : un module gratuit qui affiche des cartes pour GitHub, X, TikTok et Steam',
              'Commande /regle pour citer un article du règlement par son numéro ou son titre',
              'Ponts entre serveurs : le trafic de chaque pont est compté et affiché',
              'Vocaux temporaires : chaque membre règle son salon et sa visibilité',
              'Daily Algo et Partenariats sont retirés de Kotbo',
            ],
          },
        ],
        faq: [
          {
            q: 'Le bot perso et le domaine perso sont-ils gratuits ?',
            a: 'Non. Ils font partie de l’offre Plus, et le bot perso s’arrête si le serveur la quitte',
          },
          {
            q: 'Quels bots de niveaux puis-je importer ?',
            a: 'MEE6, DraftBot, Lurkr et Tatsu, ou une capture d’écran ou un texte de classement lus par IA',
          },
          {
            q: 'Où sont les réglages des tags de serveur ?',
            a: 'Dans Filtres, onglet Tags, pour l’automod, et dans Analytics, pour l’effet du tag sur les arrivées',
          },
        ],
      },
      en: {
        h1: 'Kotbo 10.0: your own bot and domain, server tags, rebuilt community modules',
        title: 'Kotbo 10.0: your own bot and domain, and server tags',
        description:
          'Kotbo 10.0: your own bot and domain, server tag automod, rebuilt community modules, level import from MEE6 or DraftBot and an accessible dashboard.',
        teaser: 'Kotbo 10.0: your own bot, your domain, server tags and level import',
        lead: 'Kotbo 10.0 gives your server its own identity: run your bot under your name, serve your dashboard on your domain and track what your server tag does. Reputation, Seasons, Suggestions, Starlight and Drops are rebuilt, and you can bring your levels over from MEE6 or DraftBot',
        sections: [
          {
            h2: 'Your bot and your domain',
            body: 'The dashboard’s Identity page sets Kotbo’s profile on your server, or launches your own bot. These options are part of the Plus plan',
            items: [
              { title: 'Kotbo’s profile on your server', body: 'You pick the name, photo and banner your server sees, imported from your computer or by link' },
              { title: 'Your own bot', body: 'You paste the token of an application created on Discord’s developer portal, and Kotbo launches it. Your bot stays on your server only, and you can switch back to the Kotbo bot whenever you want' },
              { title: 'Your domain', body: 'Your dashboard opens on your address, and only for your server' },
            ],
            points: ['If your server leaves the Plus plan, your custom bot stops'],
          },
          {
            h2: 'Server tags: follow them, protect them, measure them',
            body: 'Discord server tags show next to usernames. Kotbo now handles them end to end',
            items: [
              { title: 'A dedicated automod', body: 'In Filters, Tags tab, your rules apply when a member joins and when they change tag. Kotbo spots tags that imitate yours and quarantines when a wave of members arrives with the same one' },
              { title: 'What your tag does', body: 'The “Does the tag bring members?” card in Analytics estimates its effect on joins, from a nightly count of its holders' },
              { title: 'One profile per server', body: 'Key figures, public profile, invite and tag holders on a single profile, one click away from any tag' },
            ],
            points: ['The tag shows next to members in invites, levels, tickets and member lists'],
          },
          {
            h2: 'Reputation, Seasons, Suggestions, Starlight, Drops: all rebuilt',
            body: 'These modules now share the same comfort: a clear page, per-server settings, rewards and hints when something is stuck',
            items: [
              { title: 'Reputation', body: 'Roles from certain tiers, with an announcement. A thank-you can earn XP and coins, and be given with a reaction. Safeguards prevent abuse and staff can adjust a score' },
              { title: 'Seasons', body: 'The ranking counts the XP earned during the period, without resetting levels. Rewards, tiers and announcements are configurable, and every season ends with a recap and a hall of fame' },
              { title: 'Suggestions', body: 'You can revisit a decision, reward the author of an accepted idea, create categories and set a vote threshold' },
              { title: 'Starlight', body: 'A gallery gathers the highlighted messages. You reward authors, exclude members and set a threshold per channel' },
              { title: 'Drops', body: 'A drop can wait until its channel is active. Jackpots pay a multiple of the amount one drop in N, and pickup rules set a cap, an account age or a required role' },
              { title: 'Fun channels', body: 'Games are set up with tiles you just switch on, and the quiz can also be played on the web' },
            ],
          },
          {
            h2: 'Bring your levels over',
            body: 'Switching leveling bots? Your members keep their progress',
            items: [
              { title: 'Four sources', body: 'MEE6, DraftBot, Lurkr and Tatsu import from the Levels page', link: { feature: 'leveling', label: 'Read the leveling article' } },
              { title: 'AI reading', body: 'You can also hand over a screenshot or the text of a leaderboard: an AI reads and converts it' },
            ],
            points: ['The public levels leaderboard is closed to scraping, so nobody copies your ranking'],
          },
          {
            h2: 'Boost tracking',
            body: 'A badge shows next to boosters’ names, in their profile and on their public profile. The Boosts tab shows the curve, the list of boosters and a log, works out the perks your server unlocks, and Kotbo warns you when a boost is lost',
          },
          {
            h2: 'An accessible dashboard, in two languages',
            body: 'The dashboard follows the RGAA accessibility framework',
            points: [
              'Visible focus, labelled fields, dialogs you can drive from the keyboard',
              'Charts that come with a data table, stronger contrast',
              'Language switch without reloading the page',
              'Commands in English, and texts sent on Discord in your server’s language',
            ],
          },
          {
            h2: 'Also in this release',
            body: 'The rest of the version',
            points: [
              'Dashboard home: five new blocks (Pulse, Shield, my tasks, boosts, climate) and a resizable sidebar',
              'Moderation: emojis, stickers and another server’s emojis can be banned, more scam images recognised by Kotbo Vision, a honeypot trapped-account counter',
              'Kotbo × AegisAI retrained on 157,074 messages, 97.5% accuracy: a model four times lighter, about 7 ms per message',
              'Member profile: the member’s identity history',
              'Billing: transfer your subscription to another server',
              'Link previews: a free module that shows cards for GitHub, X, TikTok and Steam',
              'A new command quotes a rules article by number or title',
              'Cross-server bridges: each bridge’s traffic is counted and shown',
              'Temporary voice channels: each member sets their own channel and its visibility',
              'Daily Algo and Partnerships are removed from Kotbo',
            ],
          },
        ],
        faq: [
          {
            q: 'Are the custom bot and custom domain free?',
            a: 'No. They are part of the Plus plan, and the custom bot stops if the server leaves it',
          },
          {
            q: 'Which leveling bots can I import?',
            a: 'MEE6, DraftBot, Lurkr and Tatsu, or a screenshot or text of a leaderboard read by AI',
          },
          {
            q: 'Where are the server tag settings?',
            a: 'In Filters, Tags tab, for the automod, and in Analytics, for the tag’s effect on joins',
          },
        ],
      },
    },
  },
  {
    slug: 'organigramme-staff',
    date: '2026-11-07',
    author: 'Klaynight',
    modules: ['staff_roles'],
    text: {
      fr: {
        h1: 'L’organigramme du staff refait : trois vues, réorganisable, exportable',
        title: 'Organigramme du staff : trois vues et export',
        description:
          'L’organigramme du staff de Kotbo se lit par hiérarchie, par pôle ou par grade, se réorganise à la souris et s’exporte en PNG, SVG ou Excel.',
        lead: 'L’organigramme de la gestion du staff a été réécrit. Il se lit de trois façons, se réorganise en glissant les cartes, et sort en image ou en tableau pour être partagé',
        sections: [
          {
            h2: 'Trois façons de lire ton équipe',
            body: 'Un sélecteur change ce que montre l’organigramme, un autre la façon de l’afficher',
            items: [
              { title: 'Hiérarchie', body: 'Les pôles rattachés les uns aux autres, avec leurs grades et leurs membres' },
              { title: 'Par pôle', body: 'Chaque pôle à plat, avec ses grades' },
              { title: 'Par grade', body: 'Les membres rangés par grade, tous pôles confondus' },
            ],
            points: ['Affichage en arbre, à l’horizontale ou en plan', 'Un clic sur un membre ouvre sa fiche'],
          },
          {
            h2: 'Réorganiser en glissant',
            body: 'Le bouton Réorganiser passe l’organigramme en édition, pour ceux qui ont le droit de le modifier',
            points: [
              'Glisse un pôle sur un autre pour le rattacher, ou sur son bord pour le placer à côté',
              'Glisse un grade vers un autre pôle',
              'Glisse un membre vers un grade',
              'Sans souris, chaque carte a un menu Déplacer : placer avant, après, rattacher à un pôle, changer de grade',
            ],
          },
          {
            h2: 'Un changement de grade dit ce qu’il fait',
            body: 'Avant de passer un membre à un autre grade, Kotbo demande confirmation et rappelle les conséquences : ses rôles Discord de grade sont mis à jour, et ceux qu’il avait dans ses autres pôles sont retirés',
          },
          {
            h2: 'Exporter l’organigramme',
            body: 'Le bouton Exporter sort l’organigramme tel qu’il est affiché',
            items: [
              { title: 'Image PNG', body: 'À poster sur Discord' },
              { title: 'Image SVG', body: 'Nette à toutes les tailles' },
              { title: 'Tableau Excel', body: 'Une ligne par membre : pôle, pôle parent, grade, membre et identifiant Discord' },
            ],
          },
        ],
        faq: [
          {
            q: 'Où se trouve l’organigramme ?',
            a: 'Dans la gestion du staff du dashboard, sur la page de la hiérarchie',
          },
          {
            q: 'Est-il dans l’offre gratuite ?',
            a: 'Non. La hiérarchie du staff fait partie de l’offre complète. L’annuaire du staff, lui, reste gratuit',
          },
          {
            q: 'Qui peut réorganiser ?',
            a: 'Les membres qui ont le droit de modifier la hiérarchie. Les autres voient l’organigramme sans pouvoir le changer',
          },
        ],
      },
      en: {
        h1: 'The staff org chart, rebuilt: three views, rearrangeable, exportable',
        title: 'The staff org chart: three views and export',
        description:
          'Kotbo’s staff org chart reads by hierarchy, by team or by rank, rearranges with the mouse and exports to PNG, SVG or Excel.',
        lead: 'The staff management org chart has been rewritten. It reads three ways, rearranges by dragging cards, and comes out as an image or a spreadsheet to share',
        sections: [
          {
            h2: 'Three ways to read your team',
            body: 'One selector changes what the org chart shows, another how it is laid out',
            items: [
              { title: 'Hierarchy', body: 'Teams nested under each other, with their ranks and members' },
              { title: 'By team', body: 'Each team flat, with its ranks' },
              { title: 'By rank', body: 'Members grouped by rank, across all teams' },
            ],
            points: ['Tree, horizontal or outline layout', 'Clicking a member opens their profile'],
          },
          {
            h2: 'Rearrange by dragging',
            body: 'The Rearrange button puts the org chart in edit mode, for those allowed to change it',
            points: [
              'Drop a team on another to nest it, or on its edge to place it alongside',
              'Drag a rank to another team',
              'Drag a member to a rank',
              'Without a mouse, each card has a Move menu: place before, after, nest under a team, change rank',
            ],
          },
          {
            h2: 'A rank change says what it does',
            body: 'Before moving a member to another rank, Kotbo asks for confirmation and spells out the effects: their Discord rank roles are updated, and the ones they held in their other teams are removed',
          },
          {
            h2: 'Export the org chart',
            body: 'The Export button outputs the org chart as displayed',
            items: [
              { title: 'PNG image', body: 'To post on Discord' },
              { title: 'SVG image', body: 'Sharp at any size' },
              { title: 'Excel sheet', body: 'One row per member: team, parent team, rank, member and Discord ID' },
            ],
          },
        ],
        faq: [
          {
            q: 'Where is the org chart?',
            a: 'In the dashboard’s staff management, on the hierarchy page',
          },
          {
            q: 'Is it in the free plan?',
            a: 'No. Staff hierarchy is part of the full plan. The staff directory stays free',
          },
          {
            q: 'Who can rearrange it?',
            a: 'Members allowed to edit the hierarchy. Everyone else sees the org chart without being able to change it',
          },
        ],
      },
    },
  },
  {
    slug: 'automatisations-tester-et-corriger',
    date: '2026-11-07',
    author: 'Klaynight',
    modules: ['workflows'],
    text: {
      fr: {
        h1: 'Automatisations : les tester avant de les allumer, et comprendre pourquoi elles échouent',
        title: 'Automatisations Discord : les tester et corriger les échecs',
        description:
          'Les automatisations de Kotbo gagnent un essai à blanc, un rejeu qui mène à l’étape à corriger, des alertes d’échec et de nouveaux déclencheurs.',
        lead: 'Une automatisation qui échoue en silence, c’est pire que pas d’automatisation. Cette série de mises à jour fait qu’une automatisation se teste avant de tourner, prévient quand elle casse, et montre où la corriger',
        sections: [
          {
            h2: 'Tester sans rien casser',
            body: 'Le bouton Tester lance un essai à blanc du brouillon. Les lectures sont réelles, les actions sont seulement consignées, les attentes sont franchies',
            points: [
              'Tu choisis le membre qui joue l’événement, et l’essai se relance aussitôt',
              'L’essai vérifie les mêmes permissions que la vraie exécution, et échoue sur la bonne étape avec la bonne raison',
              'Il ne réserve aucun délai et n’écrit aucun compteur',
            ],
          },
          {
            h2: 'Prévenu avant, prévenu après',
            body: 'À l’enregistrement, Kotbo signale ce qu’il sait déjà : module éteint, permission manquante dans un salon choisi, rôle hors de portée du bot, salon ou rôle supprimé. L’enregistrement passe quand même, chaque avertissement mène à son étape',
            points: [
              'Au premier échec d’une série, le créateur de l’automatisation est prévenu dans le dashboard, et en message privé s’il l’a demandé',
              'Une erreur nomme la permission qui manque, au lieu du message brut de Discord',
            ],
          },
          {
            h2: 'Un rejeu qui se lit',
            body: 'Le rejeu d’une exécution liste les étapes parcourues avec leur statut, et montre ce que chacune a fait : le message rendu comme sur Discord, ou une phrase pour un rôle donné ou retiré. Sur un échec, Corriger dans l’éditeur ouvre l’éditeur sur l’étape fautive',
          },
          {
            h2: 'Ce qu’une automatisation sait faire de plus',
            items: [
              { title: 'Au plus une fois toutes les…', body: 'Un délai de récupération par membre, par salon ou pour le serveur' },
              { title: 'Compteurs', body: 'Des variables qui se gardent d’une exécution à l’autre, par membre ou pour le serveur : ajouter, définir, comparer' },
              { title: 'Tenir un message à jour', body: 'Publié au premier passage, modifié ensuite, republié s’il a été supprimé' },
              { title: 'Ancienneté et inactivité', body: 'Deux déclencheurs : un membre atteint une ancienneté, ou n’écrit plus depuis un nombre de jours. Allumer l’un d’eux ne rattrape pas tous les anciens membres d’un coup' },
            ],
            body: 'De nouvelles étapes et deux nouveaux déclencheurs',
          },
          {
            h2: 'Plus simple à démarrer',
            body: 'Le choix du déclencheur et des actions se cherche au mot près, sans tenir compte des accents ni des majuscules. Une liste vide propose directement les modèles, et l’éditeur prévient avant de quitter avec des modifications non enregistrées',
          },
        ],
        faq: [
          {
            q: 'Les automatisations sont-elles dans l’offre gratuite ?',
            a: 'Oui, les déclencheurs font partie de l’offre gratuite',
          },
          {
            q: 'Un essai à blanc peut-il envoyer un message ou donner un rôle ?',
            a: 'Non. Il lit les vraies données du serveur mais ne fait que noter ce que chaque action aurait fait',
          },
          {
            q: 'Le déclencheur d’inactivité va-t-il viser tous mes anciens membres d’un coup ?',
            a: 'Non. Son premier passage pose seulement un repère, il n’y a pas de rattrapage massif',
          },
        ],
      },
      en: {
        h1: 'Automations: test them before switching them on, and see why they fail',
        title: 'Discord automations: test them and see why they fail',
        description:
          'Kotbo automations get a dry run, a readable replay that leads to the step to fix, failure alerts, counters, cooldowns and new triggers.',
        lead: 'An automation that fails silently is worse than none. This round of updates means an automation can be tested before it runs, warns you when it breaks, and shows you where to fix it',
        sections: [
          {
            h2: 'Test without breaking anything',
            body: 'The Test button runs a dry run of the draft. Reads are real, actions are only logged, waits are skipped',
            points: [
              'You pick the member who plays the event, and the test reruns right away',
              'The test checks the same permissions as a real run, and fails on the right step for the right reason',
              'It reserves no cooldown and writes no counter',
            ],
          },
          {
            h2: 'Warned before, warned after',
            body: 'On save, Kotbo flags what it already knows: module off, missing permission in a chosen channel, role out of the bot’s reach, deleted channel or role. The save still goes through, each warning links to its step',
            points: [
              'On the first failure in a row, the automation’s creator is notified in the dashboard, and by DM if they asked for it',
              'An error names the missing permission, instead of Discord’s raw message',
            ],
          },
          {
            h2: 'A replay you can read',
            body: 'A run’s replay lists the steps it went through with their status, and shows what each did: the message rendered as on Discord, or a sentence for a role given or removed. On a failure, Fix in editor opens the editor on the faulty step',
          },
          {
            h2: 'What an automation can do now',
            body: 'New steps and two new triggers',
            items: [
              { title: 'At most once every…', body: 'A cooldown per member, per channel or for the server' },
              { title: 'Counters', body: 'Variables kept from one run to the next, per member or for the server: add, set, compare' },
              { title: 'Keep a message updated', body: 'Posted on the first run, edited after, reposted if it was deleted' },
              { title: 'Tenure and inactivity', body: 'Two triggers: a member reaches a tenure, or has not posted for a number of days. Switching one on does not catch up on every old member at once' },
            ],
          },
          {
            h2: 'Easier to start',
            body: 'Triggers and actions can be searched word by word, ignoring accents and case. An empty list shows the templates right away, and the editor warns you before leaving with unsaved changes',
          },
        ],
        faq: [
          {
            q: 'Are automations in the free plan?',
            a: 'Yes, triggers are part of the free plan',
          },
          {
            q: 'Can a dry run send a message or give a role?',
            a: 'No. It reads the server’s real data but only records what each action would have done',
          },
          {
            q: 'Will the inactivity trigger hit all my old members at once?',
            a: 'No. Its first pass only sets a marker, there is no mass catch-up',
          },
        ],
      },
    },
  },
  {
    slug: 'roles-a-boutons-refaits',
    date: '2026-11-07',
    author: 'Klaynight',
    modules: ['reaction_roles'],
    text: {
      fr: {
        h1: 'Les menus de rôles à boutons, refaits de la création au suivi',
        title: 'Menus de rôles à boutons : de la création au suivi',
        description:
          'Les menus de rôles à boutons de Kotbo : création en quatre étapes, modèles prêts, mode un seul rôle, nombre de membres sur les boutons.',
        lead: 'Les menus de rôles à boutons ont été repris de bout en bout : on en crée un en quatre étapes, on voit tout de suite ce qu’il donnera sur Discord, et Kotbo prévient quand quelque chose l’empêche de marcher',
        sections: [
          {
            h2: 'Créer un menu en quatre étapes',
            body: 'La fenêtre de création parle clair : un modèle, combien de rôles un membre peut prendre, les boutons, puis où publier',
            points: [
              'Trois modes : plusieurs rôles, un seul rôle, ou plusieurs rôles pour de bon',
              'Une ligne par bouton : emoji, texte, rôle. Un bouton sans texte prend le nom de son rôle',
              'Le texte du message et la couleur de la barre se règlent pour chaque menu',
              'Les boutons se réordonnent en glissant, ou au clavier avec les flèches',
              'Un aperçu Discord suit la saisie',
            ],
          },
          {
            h2: 'Des menus tout prêts',
            body: 'Couleurs, Pronoms et Notifications remplissent le formulaire en un clic. Les rôles qui manquent ne sont créés qu’à la publication, sans aucune permission. Fermer la fenêtre ne laisse aucun rôle derrière soi',
          },
          {
            h2: 'Un seul rôle à la fois',
            body: 'En mode un seul rôle, prendre un rôle retire les autres du menu, et recliquer sur le sien le retire. C’est le mode des couleurs de pseudo',
          },
          {
            h2: 'Kotbo prévient quand ça coince',
            items: [
              { title: 'Rôle bloqué', body: 'Le formulaire et la carte du menu signalent un rôle que le bot ne pourra pas donner : absent, permission manquante, ou rôle placé au-dessus du sien, avec la correction à faire' },
              { title: 'Message supprimé', body: 'Si le message d’un menu disparaît de Discord, le staff est prévenu et la carte propose Republier, qui le repose à l’identique' },
              { title: 'Rôle supprimé', body: 'Un rôle de menu supprimé sur Discord prévient le staff tout de suite' },
            ],
            body: 'Un menu qui ne donne plus de rôle sans que personne ne le sache, c’est fini',
          },
          {
            h2: 'Suivre ce que donnent tes menus',
            body: 'Chaque carte montre le menu tel que les membres le voient, avec le nombre de membres qui portent chaque rôle',
            points: [
              'Le nombre de membres peut aussi s’afficher sur les boutons eux-mêmes, et suit les rôles donnés à la main ou retirés par un autre bot',
              'Les logs disent quel menu a donné ou retiré un rôle',
              'Un onglet Rôles par réaction dans Analytics montre les prises et les retraits par jour et par rôle (offre complète)',
            ],
          },
        ],
        faq: [
          {
            q: 'Les menus de rôles sont-ils gratuits ?',
            a: 'Oui. Seul l’onglet Rôles par réaction d’Analytics demande l’offre complète',
          },
          {
            q: 'Un modèle peut-il créer un rôle avec des permissions ?',
            a: 'Non. Les rôles créés par un modèle n’ont aucune permission, et un rôle existant du même nom n’est repris que s’il n’en a pas non plus',
          },
          {
            q: 'Mes anciens menus continuent-ils de marcher ?',
            a: 'Oui. Les menus déjà en un seul rôle passent sur le nouveau mode, les autres ne changent pas',
          },
        ],
      },
      en: {
        h1: 'Button role menus, rebuilt from creation to tracking',
        description:
          'Kotbo’s button role menus: four-step creation, colour, pronoun and notification templates, single-role mode, member counts on buttons, deleted menus flagged.',
        lead: 'Button role menus have been reworked end to end: you create one in four steps, see straight away what it will look like on Discord, and Kotbo tells you when something stops it from working',
        sections: [
          {
            h2: 'Create a menu in four steps',
            body: 'The creation window speaks plainly: a template, how many roles a member can take, the buttons, then where to post',
            points: [
              'Three modes: several roles, a single role, or several roles for good',
              'One line per button: emoji, label, role. A button without a label takes its role’s name',
              'Message text and embed bar colour are set per menu',
              'Buttons reorder by dragging, or from the keyboard with the arrow keys',
              'A Discord preview follows what you type',
            ],
          },
          {
            h2: 'Ready-made menus',
            body: 'Colours, Pronouns and Notifications fill the form in one click. Missing roles are only created on publish, with no permissions at all. Closing the window leaves no role behind',
          },
          {
            h2: 'One role at a time',
            body: 'In single-role mode, taking a role removes the others in the menu, and clicking yours again removes it. It is the mode for name colours',
          },
          {
            h2: 'Kotbo warns you when it gets stuck',
            body: 'No more menus that quietly stop giving roles',
            items: [
              { title: 'Blocked role', body: 'The form and the menu card flag a role the bot cannot give: missing, lacking permission, or placed above the bot’s own, with the fix to make' },
              { title: 'Deleted message', body: 'If a menu’s message disappears from Discord, staff are notified and the card offers Repost, which puts it back as it was' },
              { title: 'Deleted role', body: 'A menu role deleted on Discord notifies staff right away' },
            ],
          },
          {
            h2: 'Track what your menus give out',
            body: 'Each card shows the menu as members see it, with the number of members holding each role',
            points: [
              'The member count can also show on the buttons themselves, and follows roles given by hand or removed by another bot',
              'Logs say which menu gave or removed a role',
              'A Reaction roles tab in Analytics shows roles taken and dropped per day and per role (full plan)',
            ],
          },
        ],
        faq: [
          {
            q: 'Are role menus free?',
            a: 'Yes. Only the Reaction roles tab in Analytics needs the full plan',
          },
          {
            q: 'Can a template create a role with permissions?',
            a: 'No. Roles created by a template have no permissions, and an existing role with the same name is only reused if it has none either',
          },
          {
            q: 'Do my old menus keep working?',
            a: 'Yes. Menus already set to a single role move to the new mode, the others do not change',
          },
        ],
      },
    },
  },
  {
    slug: 'kotbo-gratuit',
    date: '2026-11-01',
    author: 'Klaynight',
    text: {
      fr: {
        title: 'Kotbo gratuit : ce qui est inclus et ce qui reste payant',
        h1: 'Kotbo devient gratuit : ce qui est inclus, ce qui reste dans l’offre complète',
        description:
          'L’offre gratuite de Kotbo, sans carte bancaire : modération, anti-raid, logs, accueil, tickets, niveaux. Ses limites et ce que garde l’offre Plus.',
        teaser: 'Kotbo passe gratuit : modération, tickets, niveaux et stats sans abonnement ni carte',
        lead: 'Jusqu’ici, un serveur sans abonnement avait le bot mais aucun module. C’est fini : Kotbo a une offre gratuite, sans limite de durée et sans carte bancaire, qui couvre ce qu’un serveur attend d’un bot. Voici le détail, module par module, et ce qui reste dans l’offre complète',
        sections: [
          {
            h2: 'Ce qui change',
            body: 'Avant, sans abonnement, Kotbo restait sur ton serveur sans rien faire tourner. Maintenant, un serveur sans abonnement est en offre gratuite : près de trente modules s’allument depuis le dashboard, sans essai qui expire et sans carte à donner',
            points: [
              'Pas de limite de durée : l’offre gratuite ne s’arrête pas',
              'Pas de carte bancaire : rien à saisir pour l’utiliser',
              'Le même dashboard que l’offre complète : les modules payants y sont visibles, avec un cadenas',
            ],
          },
          {
            h2: 'Ce qui est gratuit, module par module',
            body: 'Tout ce que les autres bots donnent gratuitement, et un peu plus, réglé depuis le même dashboard',
            items: [
              {
                title: 'Modération et sécurité',
                body: 'Sanctions (avertissement, mute, exclusion, bannissement) avec historique, AutoMod, anti-raid, vérification à l’arrivée et modération des pseudos',
                link: { feature: 'automod', label: 'Lire l’article sur l’AutoMod' },
              },
              {
                title: 'Logs',
                body: 'Les journaux du serveur dans les salons de ton choix : messages supprimés ou modifiés, arrivées et départs, rôles, salons, sanctions',
                link: { feature: 'logs', label: 'Lire l’article sur les logs' },
              },
              {
                title: 'Accueil et contenu',
                body: 'Messages de bienvenue et de départ, règlement, rôles par réaction, créateur d’embeds, auto-réponses, auto-thread, actualités et flux RSS',
              },
              {
                title: 'Niveaux et XP',
                body: 'L’XP sur les messages et le vocal, le classement et les rôles de récompense',
                link: { feature: 'leveling', label: 'Lire l’article sur les niveaux' },
              },
              {
                title: 'Tickets',
                body: 'Des panneaux de tickets pour le support de ton serveur, avec leur suivi dans le dashboard',
                link: { feature: 'tickets', label: 'Lire l’article sur les tickets' },
              },
              {
                title: 'Communauté',
                body: 'Giveaways, événements et quiz, suggestions, Starlight pour mettre en avant les meilleurs messages, salons fun (comptage, histoire à un mot, nombre mystère)',
              },
              {
                title: 'Intégrations',
                body: 'Déclencheurs pour automatiser des actions, alertes YouTube et Twitch, rappel de bump',
              },
              {
                title: 'Stats',
                body: 'Analytics sur les 7 derniers jours, détaillé plus bas',
              },
              {
                title: 'L’annuaire du staff',
                body: 'La liste de ton équipe, rangée par grade. C’est la vitrine de la gestion du staff, le reste de la catégorie est dans l’offre complète',
              },
            ],
          },
          {
            h2: 'La sécurité ne sera jamais payante',
            body: 'Un serveur raidé parce qu’il n’avait pas payé, c’est un échec pour tout le monde. Sanctions, AutoMod, anti-raid, vérification et logs restent dans l’offre gratuite, et un test du code de Kotbo échoue si quelqu’un les en retire',
          },
          {
            h2: 'Les stats en gratuit : 7 jours d’historique',
            body: 'Analytics est ouvert en gratuit sur les 7 derniers jours. Assez pour voir ce qui se passe cette semaine sur ton serveur',
            points: [
              'Onglets ouverts : vue d’ensemble, messages, vocal, carte de chaleur, membres, croissance, modération',
              'Les autres onglets et les filtres par salon ou par rôle sont dans l’offre complète. Chaque onglet verrouillé a un lien vers le même onglet dans la démo',
              'Kotbo enregistre tout, même en gratuit : passer à l’offre complète ouvre l’historique déjà collecté, rien n’est à reconstruire',
            ],
          },
          {
            h2: 'Ce que garde l’offre complète',
            body: 'Ce qu’aucun bot gratuit ne fait. C’est là que Kotbo se distingue',
            items: [
              {
                title: 'Toute la gestion du staff',
                body: 'Hiérarchie et organigramme, recrutement, tutorat, réunions, absences, listes de suivi, sondages, discipline, évaluations',
              },
              {
                title: 'L’IA et la protection avancée',
                body: 'L’IA de modération AegisAI dans l’AutoMod, la détection des doubles comptes, les appels de bannissement',
                link: { feature: 'double_accounts', label: 'Lire l’article sur les doubles comptes' },
              },
              {
                title: 'Le site de ta communauté',
                body: 'Un site à l’adresse de ton serveur, avec wiki, blog et forum',
              },
              {
                title: 'L’engagement poussé',
                body: 'Saisons, prestige, clans, drops, économie et RPG, marché, quêtes, réputation',
              },
              {
                title: 'Piloter Kotbo depuis une IA, et le cross-serveur',
                body: 'Le serveur MCP pour gérer ton serveur depuis Claude, ChatGPT ou Gemini, et les modules qui relient plusieurs serveurs',
              },
              {
                title: 'Analytics complet',
                body: 'Tout l’historique, tous les onglets, et les filtres par salon et par rôle',
              },
            ],
          },
          {
            h2: 'Voir avant de payer',
            body: 'Sur une page staff verrouillée, le bouton Voir un exemple rempli ouvre la même page dans la démo publique, avec une équipe d’exemple. Les onglets Analytics verrouillés renvoient de la même façon vers la démo. Tu vois exactement ce que tu débloques avant de sortir ta carte',
          },
          {
            h2: 'Démarrer en gratuit',
            body: 'Trois minutes, sans carte',
            steps: [
              { title: 'Ajoute Kotbo à ton serveur', body: 'Depuis le bouton Ajouter à Discord du site' },
              { title: 'Suis le parcours de configuration', body: 'Le dashboard te demande quel salon sert à quoi et allume les premiers modules' },
              { title: 'Choisis Continuer en gratuit', body: 'À l’étape de l’offre. Tu pourras passer à l’offre complète plus tard, depuis la page Facturation' },
              { title: 'Allume ce dont tu as besoin', body: 'Les autres modules gratuits s’allument depuis la page Modules du dashboard' },
            ],
          },
          {
            h2: 'Un seul prix, pour tous les serveurs',
            body: 'L’offre complète s’appelle Plus et coûte le même prix pour tous les serveurs, petits ou grands : 5 € par mois, ou 30 € par an, hors taxes. Avec un code de parrainage donné par un autre serveur, elle s’essaie 15 jours, puis la première facture a 10 % de remise. Pour un partenariat ou une marque blanche, l’offre Sur mesure se discute par contact',
          },
          {
            h2: 'Si ton essai ou ton abonnement se termine',
            body: 'Le serveur ne s’éteint plus. Il repasse en gratuit : la modération, l’accueil et les niveaux continuent de tourner, les modules de l’offre complète se mettent en pause avec leurs réglages et leurs données. Un abonnement les rallume dans l’état où tu les as laissés',
          },
        ],
        faq: [
          {
            q: 'L’offre gratuite a-t-elle une limite de durée ?',
            a: 'Non. Elle ne s’arrête pas et ne demande pas de carte bancaire',
          },
          {
            q: 'L’anti-raid et l’AutoMod sont-ils vraiment gratuits ?',
            a: 'Oui, comme les sanctions, la vérification et les logs. Seule l’IA AegisAI, qui lit le ton des messages, est dans l’offre complète',
          },
          {
            q: 'Les stats sont-elles limitées en gratuit ?',
            a: 'Oui, à 7 jours d’historique et à sept onglets. Kotbo continue de tout enregistrer : l’offre complète ouvre l’historique déjà collecté',
          },
          {
            q: 'Faut-il une carte pour essayer l’offre complète ?',
            a: 'Oui. L’essai de 15 jours passe par un code de parrainage et par le paiement en ligne, qui demande une carte. L’offre gratuite, elle, n’en demande jamais',
          },
          {
            q: 'Mon serveur était déjà installé sans abonnement : que se passe-t-il ?',
            a: 'Les modules gratuits que tu avais allumés se mettent à tourner. Les autres s’allument depuis la page Modules du dashboard',
          },
          {
            q: 'Je suis déjà abonné : qu’est-ce qui change pour moi ?',
            a: 'Rien. Ton offre ouvre toujours tout le catalogue, au même prix. Si tu es sur Pro ou Ultimate, tu peux passer sur Plus depuis la page Facturation pour payer moins',
          },
          {
            q: 'Si j’arrête l’offre complète, je perds mes réglages ?',
            a: 'Non. Les modules payants se mettent en pause avec leurs réglages et leurs données, et repartent tels quels si tu te réabonnes',
          },
        ],
      },
      en: {
        title: 'Kotbo free plan: everything included, and what stays paid',
        h1: 'Kotbo goes free: what is included, what stays in the full plan',
        description:
          'Kotbo has a free plan with no credit card: moderation, anti-raid, logs, welcome, tickets and levels. Its limits, and what the Plus plan keeps.',
        teaser: 'Kotbo goes free: moderation, tickets, levels and stats with no subscription or card',
        lead: 'Until now, a server without a subscription had the bot but no module. Not anymore: Kotbo has a free plan, with no time limit and no credit card, covering what a server expects from a bot. Here are the details, module by module, and what stays in the full plan',
        sections: [
          {
            h2: 'What changes',
            body: 'Before, without a subscription, Kotbo sat on your server without running anything. Now, a server without a subscription is on the free plan: nearly thirty modules switch on from the dashboard, with no expiring trial and no card to hand over',
            points: [
              'No time limit: the free plan does not end',
              'No credit card: nothing to enter to use it',
              'The same dashboard as the full plan: paid modules are visible there, with a lock',
            ],
          },
          {
            h2: 'What is free, module by module',
            body: 'Everything other bots give away for free, and a bit more, set up from the same dashboard',
            items: [
              {
                title: 'Moderation and security',
                body: 'Sanctions (warn, mute, kick, ban) with history, AutoMod, anti-raid, join verification and nickname moderation',
                link: { feature: 'automod', label: 'Read the AutoMod article' },
              },
              {
                title: 'Logs',
                body: 'Server logs in the channels you pick: deleted or edited messages, joins and leaves, roles, channels, sanctions',
                link: { feature: 'logs', label: 'Read the logs article' },
              },
              {
                title: 'Welcome and content',
                body: 'Welcome and goodbye messages, rules, reaction roles, embed builder, auto-responses, auto-thread, news and RSS feeds',
              },
              {
                title: 'Levels and XP',
                body: 'XP from messages and voice, the leaderboard and reward roles',
                link: { feature: 'leveling', label: 'Read the levels article' },
              },
              {
                title: 'Tickets',
                body: 'Ticket panels for your server’s support, tracked from the dashboard',
                link: { feature: 'tickets', label: 'Read the tickets article' },
              },
              {
                title: 'Community',
                body: 'Giveaways, events and quizzes, suggestions, Starlight to highlight the best messages, fun channels (counting, one-word story, mystery number)',
              },
              {
                title: 'Integrations',
                body: 'Triggers to automate actions, YouTube and Twitch alerts, bump reminder',
              },
              {
                title: 'Stats',
                body: 'Analytics over the last 7 days, detailed below',
              },
              {
                title: 'The staff directory',
                body: 'Your team’s list, sorted by rank. It is the showcase of staff management, the rest of the category is in the full plan',
              },
            ],
          },
          {
            h2: 'Security will never be paid',
            body: 'A server raided because it did not pay is a failure for everyone. Sanctions, AutoMod, anti-raid, verification and logs stay in the free plan, and a test in Kotbo’s code fails if anyone removes them',
          },
          {
            h2: 'Free stats: 7 days of history',
            body: 'Analytics is open on the free plan over the last 7 days. Enough to see what is happening on your server this week',
            points: [
              'Open tabs: overview, messages, voice, heatmap, members, growth, moderation',
              'The other tabs and the per-channel or per-role filters are in the full plan. Each locked tab links to the same tab in the demo',
              'Kotbo records everything, even on the free plan: moving to the full plan opens the history already collected, nothing to rebuild',
            ],
          },
          {
            h2: 'What the full plan keeps',
            body: 'What no free bot does. This is where Kotbo stands apart',
            items: [
              {
                title: 'Full staff management',
                body: 'Hierarchy and org chart, recruitment, mentoring, meetings, time off, tracking lists, polls, discipline, reviews',
              },
              {
                title: 'AI and advanced protection',
                body: 'AegisAI moderation inside AutoMod, alt account detection, ban appeals',
                link: { feature: 'double_accounts', label: 'Read the alt accounts article' },
              },
              {
                title: 'Your community website',
                body: 'A site at your server’s address, with wiki, blog and forum',
              },
              {
                title: 'Advanced engagement',
                body: 'Seasons, prestige, clans, drops, economy and RPG, marketplace, quests, reputation',
              },
              {
                title: 'Run Kotbo from an AI, and cross-server',
                body: 'The MCP server to manage your server from Claude, ChatGPT or Gemini, and the modules that link several servers',
              },
              {
                title: 'Full Analytics',
                body: 'The whole history, every tab, and per-channel and per-role filters',
              },
            ],
          },
          {
            h2: 'See it before you pay',
            body: 'On a locked staff page, the Voir un exemple rempli button opens the same page in the public demo, with a sample team. Locked Analytics tabs link to the demo the same way. You see exactly what you unlock before taking out your card',
          },
          {
            h2: 'Start for free',
            body: 'Three minutes, no card',
            steps: [
              { title: 'Add Kotbo to your server', body: 'From the Add to Discord button on the site' },
              { title: 'Follow the setup flow', body: 'The dashboard asks which channel is for what and switches on the first modules' },
              { title: 'Pick Continue for free', body: 'At the plan step. You can move to the full plan later, from the Billing page' },
              { title: 'Switch on what you need', body: 'The other free modules switch on from the Modules page of the dashboard' },
            ],
          },
          {
            h2: 'One price, for every server',
            body: 'The full plan is called Plus and costs the same for every server, small or large: €5 a month, or €30 a year, excluding VAT. With a referral code from another server, it comes with a 15-day trial, then 10% off the first invoice. For a partnership or white label, the Custom plan is discussed by contact',
          },
          {
            h2: 'If your trial or subscription ends',
            body: 'The server no longer shuts down. It goes back to free: moderation, welcome and levels keep running, full-plan modules pause with their settings and data. A subscription brings them back as you left them',
          },
        ],
        faq: [
          {
            q: 'Does the free plan have a time limit?',
            a: 'No. It does not end and does not ask for a credit card',
          },
          {
            q: 'Are anti-raid and AutoMod really free?',
            a: 'Yes, as are sanctions, verification and logs. Only the AegisAI model, which reads the tone of messages, is in the full plan',
          },
          {
            q: 'Are stats limited on the free plan?',
            a: 'Yes, to 7 days of history and seven tabs. Kotbo keeps recording everything: the full plan opens the history already collected',
          },
          {
            q: 'Do I need a card to try the full plan?',
            a: 'Yes. The 15-day trial goes through a referral code and online payment, which asks for a card. The free plan never does',
          },
          {
            q: 'My server was already set up without a subscription: what happens?',
            a: 'The free modules you had switched on start running. Switch on the others from the Modules page of the dashboard',
          },
          {
            q: 'I already subscribe: what changes for me?',
            a: 'Nothing. Your plan still opens the whole catalogue, at the same price. If you are on Pro or Ultimate, you can switch to Plus from the Billing page to pay less',
          },
          {
            q: 'If I stop the full plan, do I lose my settings?',
            a: 'No. Paid modules pause with their settings and data, and pick up as they were if you subscribe again',
          },
        ],
      },
    },
  },
  {
    slug: 'documentation-kotbo-nouvelle-adresse',
    date: '2026-11-01',
    author: 'Klaynight',
    text: {
      fr: {
        h1: 'La documentation de Kotbo déménage sur kotbo.fr/docs',
        description:
          'Le guide de Kotbo quitte docs.kotbo.fr pour kotbo.fr/docs. Les anciens liens redirigent : ce qui change et ce que tu dois mettre à jour.',
        lead: 'La documentation de Kotbo n’est plus sur docs.kotbo.fr : elle se trouve maintenant sur kotbo.fr/docs, avec le reste du site. Rien à refaire de ton côté, les anciens liens continuent de fonctionner',
        sections: [
          {
            h2: 'Ce qui change',
            body: 'Le guide du dashboard, les pages Discord et l’aide gardent exactement le même contenu, en français et en anglais. Seule l’adresse bouge',
            points: [
              'Avant : docs.kotbo.fr',
              'Maintenant : kotbo.fr/docs',
              'Un bandeau sur la documentation rappelle le changement, tu peux le fermer',
            ],
          },
          {
            h2: 'Les anciens liens',
            body: 'Un lien docs.kotbo.fr/dashboard/moderation/sanctions t’amène directement sur kotbo.fr/docs/dashboard/moderation/sanctions. Les pages que tu as épinglées sur ton serveur, dans tes tickets ou dans ton règlement restent valables',
          },
          {
            h2: 'Pourquoi ce changement',
            body: 'Tout Kotbo est regroupé sous un seul domaine : le site, les fonctionnalités, le blog et maintenant la documentation. C’est plus simple à retenir, et les recherches sur kotbo.fr font aussi remonter le guide',
          },
          {
            h2: 'À mettre à jour de ton côté',
            body: 'Rien n’est obligatoire, mais si tu as copié des liens vers la documentation dans un salon, un message épinglé ou un site, tu peux les remplacer par la nouvelle adresse pour éviter la redirection',
          },
        ],
        faq: [
          {
            q: 'Les anciens liens vont-ils continuer de marcher ?',
            a: 'Oui. docs.kotbo.fr redirige vers la même page sur kotbo.fr/docs, chemin compris',
          },
          {
            q: 'Le contenu de la documentation change-t-il ?',
            a: 'Non. Le contenu est le même, seule l’adresse change',
          },
          {
            q: 'La recherche et le sélecteur de langue fonctionnent-ils toujours ?',
            a: 'Oui, la recherche et le passage du français à l’anglais fonctionnent comme avant sur la nouvelle adresse',
          },
        ],
      },
      en: {
        h1: 'Kotbo’s documentation moves to kotbo.fr/docs',
        description:
          'The Kotbo guide leaves docs.kotbo.fr for kotbo.fr/docs. Old links redirect automatically: what changes, what does not, and what to update on your side.',
        lead: 'Kotbo’s documentation is no longer at docs.kotbo.fr: it now lives at kotbo.fr/docs, alongside the rest of the site. Nothing to redo on your side, old links keep working',
        sections: [
          {
            h2: 'What changes',
            body: 'The dashboard guide, the Discord pages and the help section keep exactly the same content, in French and English. Only the address moves',
            points: [
              'Before: docs.kotbo.fr',
              'Now: kotbo.fr/docs',
              'A banner on the documentation reminds you of the change, and you can close it',
            ],
          },
          {
            h2: 'Old links',
            body: 'A docs.kotbo.fr/dashboard/moderation/sanctions link takes you straight to kotbo.fr/docs/dashboard/moderation/sanctions. Pages you pinned on your server, in your tickets or in your rules stay valid',
          },
          {
            h2: 'Why the change',
            body: 'All of Kotbo is gathered under a single domain: the site, the features, the blog and now the documentation. It is easier to remember, and searches on kotbo.fr surface the guide too',
          },
          {
            h2: 'What to update on your side',
            body: 'Nothing is required, but if you copied documentation links into a channel, a pinned message or a website, you can replace them with the new address to skip the redirect',
          },
        ],
        faq: [
          {
            q: 'Will old links keep working?',
            a: 'Yes. docs.kotbo.fr redirects to the same page on kotbo.fr/docs, path included',
          },
          {
            q: 'Does the documentation content change?',
            a: 'No. The content is the same, only the address changes',
          },
          {
            q: 'Do search and the language switcher still work?',
            a: 'Yes, search and switching between French and English work as before at the new address',
          },
        ],
      },
    },
  },
  {
    slug: 'aegisai-by-kotbo',
    date: '2026-10-28',
    author: 'Klaynight',
    text: {
      fr: {
        h1: 'AegisAI devient AegisAI by Kotbo',
        description:
          'AegisAI, l’IA qui repère les insultes et lit le ton des messages Discord, rejoint Kotbo. Rien ne change pour ton serveur, l’API passe sur aegisai.kotbo.fr.',
        lead: 'AegisAI, l’IA créée par Marvideo qui note la toxicité et l’émotion des messages, rejoint Kotbo et devient AegisAI by Kotbo. Si ton serveur l’utilise déjà, tu n’as rien à faire',
        sections: [
          {
            h2: 'D’où vient AegisAI',
            body: 'Marvideo, de marvideo.fr, a créé AegisAI : une API qui lit un message et renvoie sa note de toxicité et l’émotion qu’il porte. Kotbo s’en sert depuis la 9.5 pour repérer ce que les listes de mots bannis ratent : les fautes volontaires et les phrases polies mais méchantes',
          },
          {
            h2: 'Ce que veut dire la fusion',
            body: 'AegisAI passe sous la marque Kotbo. Marvideo continue de le développer, désormais avec Kotbo et au plus près du bot qui s’en sert',
          },
          {
            h2: 'Pour ton serveur, rien ne change',
            body: 'Le module AegisAI continue de tourner tel quel, rien n’est à réactiver',
            points: [
              'Tes seuils, tes exemptions et les modules dérivés gardent leurs réglages',
              'Le choix de partager ou non les messages pour entraîner le modèle reste celui de ton serveur, modifiable dans les réglages du module',
            ],
          },
          {
            h2: 'Pour les développeurs, l’API reste ouverte',
            body: 'AegisAI by Kotbo reste une API publique, ouverte aux projets hors Kotbo. Elle répond désormais à une seule adresse, aegisai.kotbo.fr : si ton code appelle encore l’ancienne, remplace-la',
          },
          {
            h2: 'Ce qui arrive',
            body: 'Rejoindre Kotbo donne à AegisAI de quoi grandir. Voici ce qui arrive, sans date pour l’instant',
            items: [
              { title: 'Beaucoup plus de messages', body: 'L’API va encaisser bien plus de messages à la seconde, pour suivre les gros serveurs aux heures de pointe' },
              { title: 'Un modèle plus juste', body: 'Les menaces mieux repérées, le chambrage entre amis moins souvent pris pour une insulte, les émotions en anglais plus fiables' },
              { title: 'Plus de 100 langues', body: 'AegisAI lira plus de 100 langues, au-delà du français et de l’anglais' },
            ],
          },
        ],
        faq: [
          {
            q: 'Dois-je faire quelque chose sur mon serveur ?',
            a: 'Non. Le module AegisAI continue de tourner avec tes réglages et le choix de partage de ton serveur',
          },
          {
            q: 'Peut-on encore utiliser AegisAI sans Kotbo ?',
            a: 'Oui. L’API reste ouverte aux autres projets, à l’adresse aegisai.kotbo.fr, désormais la seule',
          },
          {
            q: 'Qu’est-ce qu’AegisAI fait des messages de mon serveur ?',
            a: 'Kotbo envoie le texte des messages à l’API AegisAI, qui renvoie une note de toxicité et une émotion. Le partage des messages pour entraîner le modèle se choisit serveur par serveur',
          },
          {
            q: 'Quand arrivent les nouvelles langues ?',
            a: 'Il n’y a pas encore de date. Elles seront annoncées dans les notes de version à leur sortie',
          },
        ],
      },
      en: {
        h1: 'AegisAI becomes AegisAI by Kotbo',
        description:
          'AegisAI, the model that spots insults and reads the tone of Discord messages, joins Kotbo. Nothing changes for your server, the API moves to aegisai.kotbo.fr.',
        lead: 'AegisAI, the model built by Marvideo that scores the toxicity and emotion of messages, joins Kotbo and becomes AegisAI by Kotbo. If your server already uses it, there is nothing to do',
        sections: [
          {
            h2: 'Where AegisAI comes from',
            body: 'Marvideo, from marvideo.fr, built AegisAI: an API that reads a message and returns its toxicity score and the emotion it carries. Kotbo has used it since 9.5 to catch what banned-word lists miss: deliberate misspellings and polite but nasty sentences',
          },
          {
            h2: 'What the merger means',
            body: 'AegisAI moves under the Kotbo brand. Marvideo keeps building it, now with Kotbo and right next to the bot that uses it',
          },
          {
            h2: 'For your server, nothing changes',
            body: 'The AegisAI module keeps running as it is, there is nothing to turn back on',
            points: [
              'Your thresholds, exemptions and derived modules keep their settings',
              'Whether messages are shared to train the model is still your server’s choice, editable in the module settings',
            ],
          },
          {
            h2: 'For developers, the API stays open',
            body: 'AegisAI by Kotbo stays a public API, open to projects outside Kotbo. It now answers at a single address, aegisai.kotbo.fr: if your code still calls the old one, replace it',
          },
          {
            h2: 'What’s coming',
            body: 'Joining Kotbo gives AegisAI room to grow. Here is what’s coming, with no date yet',
            items: [
              { title: 'Many more messages', body: 'The API will handle far more messages per second, to keep up with large servers at peak hours' },
              { title: 'A fairer model', body: 'Threats caught more reliably, friendly banter less often taken for an insult, more accurate emotions in English' },
              { title: 'Over 100 languages', body: 'AegisAI will read over 100 languages, beyond French and English' },
            ],
          },
        ],
        faq: [
          {
            q: 'Do I need to do anything on my server?',
            a: 'No. The AegisAI module keeps running with your settings and your server’s sharing choice',
          },
          {
            q: 'Can AegisAI still be used without Kotbo?',
            a: 'Yes. The API stays open to other projects, at aegisai.kotbo.fr, now the only address',
          },
          {
            q: 'What does AegisAI do with my server’s messages?',
            a: 'Kotbo sends the text of messages to the AegisAI API, which returns a toxicity score and an emotion. Sharing messages to train the model is chosen server by server',
          },
          {
            q: 'When do the new languages arrive?',
            a: 'There is no date yet. They will be announced in the release notes when they ship',
          },
        ],
      },
    },
  },
];

/** Les billets publiés au jour du build. */
export const BLOG = ALL_BLOG.filter((post) => post.date <= TODAY);

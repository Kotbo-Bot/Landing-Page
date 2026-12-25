/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'messages-discord-sur-google', en: 'discord-messages-on-google' },
  date: '2026-11-30',
  author: 'Kotbo',
  modules: ['site'],
  series: 'growth',
  text: {
    fr: {
      title: 'Messages Discord sur Google : comment les retirer',
      h1: 'Tes messages Discord sur Google : ce qui change et comment le couper',
      description:
        'Des messages publics Discord pourront apparaître dans la recherche Google mi-décembre 2026. Les réglages admin et membre pour le refuser.',
      lead: 'Depuis le 16 novembre 2026, chaque serveur découvrable a une page web. À partir de mi-décembre, des messages de ses salons publics pourront y apparaître et remonter dans les moteurs de recherche. Voici qui est concerné et les deux réglages à connaître',
      sections: [
        {
          h2: 'Qui est concerné',
          body: 'Uniquement les serveurs découvrables. D’après l’annonce de Discord, il faut au moins 1 000 membres, huit semaines d’existence et respecter des critères d’activité et de sécurité',
          points: [
            'Les serveurs privés, les messages privés et les groupes ne sont pas concernés',
            'Seuls les salons publics, visibles par tout le serveur, peuvent participer',
            'Les membres de la tranche d’âge adolescente sont exclus d’office de l’affichage des messages',
            'Si l’admin ne change rien, les salons publics restent activés',
          ],
        },
        {
          h2: 'Le calendrier',
          body: 'Trois dates à retenir',
          items: [
            { title: '27 octobre 2026', body: 'Les réglages pour les administrateurs commencent à être déployés' },
            { title: '16 novembre 2026', body: 'Les pages web des serveurs ouvrent, avec des résumés automatiques des discussions, sans pseudos ni avatars' },
            { title: 'Mi-décembre 2026', body: 'Les messages des salons commencent à apparaître, progressivement, sans pseudo ni avatar à côté. Les messages envoyés avant ne sont pas repris' },
          ],
        },
        {
          h2: 'Si tu administres le serveur',
          body: 'Tout se passe dans les paramètres du serveur, menu Server Settings > Web Presence',
          steps: [
            { title: 'Ouvre Web Presence', body: 'La liste montre les salons publics qui participent' },
            { title: 'Choisis les salons', body: 'Garde ceux qui répondent à de vraies questions, retire les salons de discussion libre, ou désactive tout' },
            { title: 'Règle les résumés', body: 'Les résumés de salon se gèrent au même endroit : choisir leurs salons sources, les trier ou les couper. Un membre ne peut pas le faire à ta place' },
            { title: 'Préviens tes membres', body: 'Les salons concernés sont signalés par Discord, mais une annonce évite les mauvaises surprises' },
          ],
        },
        {
          h2: 'Si tu es membre',
          body: 'Ouvre User Settings > Data and Privacy et désactive « Show my message content from Discoverable channels on web pages ». Un seul réglage couvre tous les serveurs découvrables',
          points: [
            'Dans l’Union européenne, au Royaume-Uni, au Canada, au Brésil, en Australie et en Corée du Sud, il est désactivé par défaut',
            'Ailleurs, il est activé tant que tu ne le coupes pas',
            'Le désactiver ne retire pas les messages envoyés pendant qu’il était actif : il faut les supprimer de Discord',
          ],
        },
        {
          h2: 'Choisir ce que le web voit de ta communauté',
          body: 'Si tu veux être trouvé sans exposer tes discussions, publie des pages écrites pour ça. Le site communautaire de Kotbo donne à ton serveur une adresse publique, avec les pages, le wiki et le blog que tu rédiges toi-même dans le dashboard. Tu décides de chaque contenu mis en ligne',
        },
      ],
      faq: [
        { q: 'Mes anciens messages Discord vont-ils apparaître sur Google ?', a: 'Non. D’après Discord, les messages envoyés avant mi-décembre 2026 ne sont pas inclus, quel que soit ton réglage' },
        { q: 'Un serveur privé est-il concerné ?', a: 'Non. Seuls les serveurs découvrables sont concernés, et seulement leurs salons publics' },
        { q: 'Mon pseudo sera-t-il visible ?', a: 'Discord indique que ni pseudo ni avatar ne sont affichés à côté des messages et des résumés. Le texte, lui, reste lisible, donc évite d’y écrire des informations personnelles' },
      ],
    },
    en: {
      title: 'Discord messages on Google: how to opt out',
      h1: 'Your Discord messages on Google: what changes and how to turn it off',
      description:
        'Discord is creating web pages for discoverable servers, and public messages may show up in search from mid-December 2026. Admin and member settings to opt out.',
      lead: 'Since November 16, 2026, every discoverable server has a web page. From mid-December, messages from its public channels may appear there and in search engines. Here is who is affected and the two settings to know',
      sections: [
        {
          h2: 'Who is affected',
          body: 'Discoverable servers only. According to Discord’s announcement, they need at least 1,000 members, to be eight weeks old and to meet activity and safety requirements',
          points: [
            'Private servers, direct messages and group chats are not affected',
            'Only public channels, visible to everyone in the server, can take part',
            'Members in the teen age group are excluded from message display',
            'If the admin changes nothing, public channels stay on',
          ],
        },
        {
          h2: 'The timeline',
          body: 'Three dates to remember',
          items: [
            { title: 'October 27, 2026', body: 'Admin controls start rolling out' },
            { title: 'November 16, 2026', body: 'Server web pages open, with automated summaries of conversations, without usernames or avatars' },
            { title: 'Mid-December 2026', body: 'Channel messages start appearing gradually, without usernames or avatars next to them. Earlier messages are not included' },
          ],
        },
        {
          h2: 'If you run the server',
          body: 'Everything happens in Server Settings > Web Presence',
          steps: [
            { title: 'Open Web Presence', body: 'The list shows which public channels take part' },
            { title: 'Pick the channels', body: 'Keep the ones that answer real questions, remove casual chat channels, or opt everything out' },
            { title: 'Handle summaries', body: 'Channel summaries are managed in the same place: choose their source channels, curate them or turn them off. Members cannot do it for you' },
            { title: 'Tell your members', body: 'Discord labels affected channels, but an announcement avoids surprises' },
          ],
        },
        {
          h2: 'If you are a member',
          body: 'Open User Settings > Data and Privacy and turn off “Show my message content from Discoverable channels on web pages”. One setting covers every discoverable server',
          points: [
            'In the EU, UK, Canada, Brazil, Australia and South Korea, it is off by default',
            'Everywhere else, it is on until you turn it off',
            'Turning it off does not remove messages sent while it was on: delete them from Discord',
          ],
        },
        {
          h2: 'Choose what the web sees of your community',
          body: 'If you want to be found without exposing your chats, publish pages written for that. Kotbo’s community site gives your server a public address, with the pages, wiki and blog you write yourself in the dashboard. You decide every piece that goes online',
        },
      ],
      faq: [
        { q: 'Will my old Discord messages appear on Google?', a: 'No. According to Discord, messages sent before mid-December 2026 are not included, whatever your setting' },
        { q: 'Is a private server affected?', a: 'No. Only discoverable servers are affected, and only their public channels' },
        { q: 'Will my username be visible?', a: 'Discord says no username or avatar is shown next to messages and summaries. The text itself stays readable, so avoid personal details in it' },
      ],
    },
  },
};

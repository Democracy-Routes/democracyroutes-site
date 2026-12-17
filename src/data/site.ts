// Facts that are the same in every language. Edit here, rebuild, done.
export const site = {
  name: 'Democracy Routes',
  url: 'https://democracyroutes.com',
  contactUrl: 'https://www.linkedin.com/in/alessandro-aygun-suleyman-oppo/',
  contactLabel: 'Alessandro Oppo · LinkedIn',
  controller: '',
  links: {
    citizensApp: 'https://citizens.democracyroutes.com',
    citizensSource: 'https://github.com/Democracy-Routes/citizens',
    selfHosted: 'https://github.com/Democracy-Routes/self-hosted',
    nextcloudSource: 'https://github.com/Democracy-Routes/nextcloud-citizens',
    polisApp: 'https://polis.democracyroutes.com',
    polisSource: 'https://github.com/Democracy-Routes/polisorbis',
    github: 'https://github.com/Democracy-Routes',
    licence: 'https://www.gnu.org/licenses/agpl-3.0.html',
  },
};

export type Lang = 'en' | 'it' | 'fr' | 'de' | 'es';
export const langs: Lang[] = ['en', 'it', 'fr', 'de', 'es'];
export const defaultLang: Lang = 'en';
export const langNames: Record<Lang, string> = {
  en: 'English',
  it: 'Italiano',
  fr: 'Français',
  de: 'Deutsch',
  es: 'Español',
};

// `role` and `bio` take one text per language; a language left out falls back to English.
export type Member = {
  name: string;
  role: Partial<Record<Lang, string>>;
  bio: Partial<Record<Lang, string>>;
  links?: { label: string; url: string }[];
  // Square portrait in public/img/team/, 400 px. Without one the card shows the initial.
  photo?: string;
};
export const team: Member[] = [
  {
    name: 'Alessandro Oppo',
    photo: '/img/team/alessandro-oppo.jpg',
    role: { en: 'Founder', it: 'Fondatore', fr: 'Fondateur', de: 'Gründer', es: 'Fundador' },
    bio: {
      en: 'Started Democracy Routes in 2023. A former system administrator who went on to study history at the University of Milan, with a thesis on blockchains. Co-founder of the Democracy Innovators podcast.',
      it: "Ha avviato Democracy Routes nel 2023. Ex amministratore di sistema, ha poi studiato storia all'Università degli Studi di Milano, con una tesi sulle blockchain. Cofondatore del podcast Democracy Innovators.",
      fr: "A lancé Democracy Routes en 2023. Ancien administrateur système, il a ensuite étudié l'histoire à l'Université de Milan, avec un mémoire sur les blockchains. Cofondateur du podcast Democracy Innovators.",
      de: 'Hat Democracy Routes 2023 gestartet. Früher Systemadministrator, studierte er später Geschichte an der Universität Mailand und schrieb seine Abschlussarbeit über Blockchains. Mitgründer des Podcasts Democracy Innovators.',
      es: 'Puso en marcha Democracy Routes en 2023. Antiguo administrador de sistemas, estudió después Historia en la Universidad de Milán, con una tesis sobre blockchains. Cofundador del pódcast Democracy Innovators.',
    },
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/alessandro-aygun-suleyman-oppo/' },
      { label: 'alexoppo.com', url: 'https://alexoppo.com' },
      { label: 'Democracy Innovators', url: 'https://democracyinnovators.com' },
    ],
  },
  {
    name: 'Simone Vagnoni',
    photo: '/img/team/simone-vagnoni.jpg',
    role: {
      en: 'Researcher, AI and democratic deliberation',
      it: 'Ricercatore, IA e deliberazione democratica',
      fr: 'Chercheur, IA et délibération démocratique',
      de: 'Forscher, KI und demokratische Deliberation',
      es: 'Investigador, IA y deliberación democrática',
    },
    bio: {
      en: 'PhD candidate in Law, Science and Technology at the University of Bologna and in Artificial Intelligence at the Universidad Politécnica de Madrid. His research covers eParticipation and data-driven legislation, including the Deliberation Knowledge Graph, which connects institutional and civic debate.',
      it: "Dottorando in Law, Science and Technology all'Università di Bologna e in Intelligenza Artificiale alla Universidad Politécnica de Madrid. La sua ricerca riguarda l'eParticipation e la legislazione basata sui dati, e comprende il Deliberation Knowledge Graph, che collega il dibattito istituzionale e quello civico.",
      fr: "Doctorant en Law, Science and Technology à l'Université de Bologne et en intelligence artificielle à l'Universidad Politécnica de Madrid. Ses recherches portent sur l'eParticipation et la législation fondée sur les données, notamment le Deliberation Knowledge Graph, qui relie le débat institutionnel et le débat citoyen.",
      de: 'Doktorand in Law, Science and Technology an der Universität Bologna und in Künstlicher Intelligenz an der Universidad Politécnica de Madrid. Er forscht zu eParticipation und datengestützter Gesetzgebung, unter anderem am Deliberation Knowledge Graph, der institutionelle und zivilgesellschaftliche Debatten verbindet.',
      es: 'Doctorando en Law, Science and Technology en la Universidad de Bolonia y en Inteligencia Artificial en la Universidad Politécnica de Madrid. Investiga sobre eParticipation y legislación basada en datos, incluido el Deliberation Knowledge Graph, que conecta el debate institucional con el cívico.',
    },
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/simone-vagnoni-838363150/' },
      { label: 'stocastico96.github.io', url: 'https://stocastico96.github.io/' },
    ],
  },
];

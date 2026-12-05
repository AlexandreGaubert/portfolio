export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingMinutes: number;
  draft?: boolean;
};

export const posts: Post[] = [
  {
    slug: 'pourquoi-jecris-maintenant',
    title: 'Pourquoi j’écris, maintenant',
    excerpt:
      'Un premier billet, sur l’ouverture d’un coin d’Internet à soi — et ce qu’on s’y interdit.',
    date: '2026-05-11',
    readingMinutes: 4,
  },
  {
    slug: 'les-listes-virtualisees-ne-sont-pas-magiques',
    title: 'Les listes virtualisées ne sont pas magiques',
    excerpt:
      'Trois cas où la virtualisation coûte plus qu’elle ne rapporte, sur des projets que j’ai vus passer.',
    date: '2026-04-22',
    readingMinutes: 9,
  },
  {
    slug: 'merge-queue-mental-model',
    title: 'Le modèle mental d’une merge queue',
    excerpt:
      'Une merge queue n’est pas une file. C’est un pari sur le futur du repo — petit cadre pour raisonner dessus.',
    date: '2026-03-30',
    readingMinutes: 12,
  },
  {
    slug: 'typescript-erreur-narrative',
    title: 'TypeScript, ou l’erreur narrative',
    excerpt:
      'Trois ans plus tard : ce que je garde, ce que je rejette, et l’usage des types comme documentation.',
    date: '2026-02-14',
    readingMinutes: 7,
  },
  {
    slug: 'design-systems-petits-ateliers',
    title: 'Les design systems sont des petits ateliers',
    excerpt:
      'Penser le DS comme une boutique d’artisan plutôt qu’une usine. Conventions, exceptions, et la dette qu’on accepte.',
    date: '2026-01-08',
    readingMinutes: 6,
  },
];

export type Role = {
  company: string;
  role: string;
  period: string;
  href?: string;
};

export const roles: Role[] = [
  {
    company: 'Mergify',
    role: 'Frontend Engineer',
    period: '2023 →',
    href: 'https://mergify.com',
  },
  {
    company: 'Éditeur SaaS',
    role: 'Développeur front-end',
    period: '2020 – 2023',
  },
  {
    company: 'Service civique',
    role: 'Développeur d’application',
    period: '2019 – 2020',
  },
];

export const socials = [
  { label: 'Email', value: 'hello@alexandregaubert.com', href: 'mailto:hello@alexandregaubert.com' },
  { label: 'LinkedIn', value: 'alexandre-gaubert', href: 'https://www.linkedin.com/in/alexandre-gaubert/' },
  { label: 'GitHub', value: 'alexandregaubert', href: 'https://github.com/alexandregaubert' },
  { label: 'RSS', value: 'flux des essais', href: '/rss.xml' },
];

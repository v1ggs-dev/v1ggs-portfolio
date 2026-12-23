export const SITE = {
  handle: 'v1ggs',
  name: 'Vignesh Bordikar',
  domain: 'v1ggs.tech',
  url: 'https://v1ggs.tech',
  timezone: 'Asia/Kolkata',
  locationLabel: 'IN · IST',
  email: 'v1ggs.tech@gmail.com',
  githubUrl: 'https://github.com/v1ggs-dev',
  githubHandle: '@v1ggs-dev',
  twitterUrl: 'https://x.com/v1ggs_',
  twitterHandle: '@v1ggs_',
  discordUrl: 'https://discord.com/users/866585839407202305',
  discordHandle: '@v1ggs',
  avatarUrl: '/assets/avatar.jpg',
  defaultTitle: 'v1ggs — Vignesh Bordikar | Engineering & Gaming Communities',
  defaultDescription:
    'Portfolio of Vignesh Bordikar (v1ggs), an Electronics and Computer Engineering student building software, self-hosted infrastructure, and large-scale gaming communities.',
};

export const NAV_ITEMS = [
  { id: 'work', label: 'Work', href: '/#work' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'writing', label: 'Writing', href: '/posts' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
];

export const CATEGORY_STYLES = {
  Tech: {
    dot: 'bg-sky-500 dark:bg-sky-400',
    badge: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25',
  },
  Gaming: {
    dot: 'bg-indigo-500 dark:bg-indigo-400',
    badge: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25',
  },
  Design: {
    dot: 'bg-amber-500 dark:bg-amber-400',
    badge: 'bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/25',
  },
  Personal: {
    dot: 'bg-emerald-500 dark:bg-emerald-400',
    badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  },
};

export const SOCIAL_LINKS = [
  {
    id: 'github',
    name: 'GitHub',
    handle: SITE.githubHandle,
    url: SITE.githubUrl,
    description: 'Source code, experiments & self-hosted builds',
  },
  {
    id: 'twitter',
    name: 'X / Twitter',
    handle: SITE.twitterHandle,
    url: SITE.twitterUrl,
    description: 'Notes on engineering, gaming & esports',
  },
  {
    id: 'discord',
    name: 'Discord',
    handle: SITE.discordHandle,
    url: SITE.discordUrl,
    description: 'Direct messages & community work',
  },
];

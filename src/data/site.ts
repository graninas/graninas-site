export interface NavItem {
  href: string;
  label: string;
}

export interface SocialLink {
  href: string;
  label: string;
}

export const site = {
  title: 'Inside a Black Hole',
  tagline: 'Lambda calculus meets creativity',
  author: 'Alexander Granin',
  description:
    'Alexander Granin — software developer, speaker, researcher, and writer. Books on software design and architecture in Haskell, talks, CV and contacts, sci-fi and poetry.',
  about:
    'I’m software developer, researcher, speaker and writer. I like functional programming and Haskell. I’m also an experienced C++ developer, and have a fair amount of knowledge in C# and Python. I’m always open to the new opportunities.',
  nav: [
    { href: '/', label: 'Home' },
    { href: '/my-books/', label: 'My books' },
    { href: '/cv-contacts/', label: 'CV & Contacts' },
    { href: '/talks-eng/', label: 'My talks' },
    { href: '/creations/', label: 'My Sci-Fi & Poems' },
  ] as NavItem[],
  socials: [
    { href: 'https://github.com/graninas', label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/alexander-granin-46889236/', label: 'LinkedIn' },
    {
      href: 'https://novosibirsk.hh.ru/resume/d00c8bebff010830470039ed1f7762754c3369',
      label: 'HeadHunter',
    },
    { href: 'mailto:graninas@gmail.com', label: 'E-mail' },
    { href: 'https://vk.com/graninas', label: 'VK' },
    { href: 'https://www.facebook.com/alexandr.granin', label: 'Facebook' },
    { href: 'https://twitter.com/graninas', label: 'Twitter' },
    { href: 'https://habr.com/ru/users/graninas/posts/', label: 'Habr' },
    { href: 'https://www.youtube.com/channel/UC8QBEF4ZCjrGaKvGyfxJRGA', label: 'YouTube' },
  ] as SocialLink[],
};

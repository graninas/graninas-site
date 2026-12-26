export interface Book {
  title: string;
  subtitle?: string;
  publisher: string;
  year: number;
  cover: string;
  coverAlt: string;
  /** Страница книги на сайте (старый URL WordPress сохраняем). */
  pageUrl: string;
  buyUrl?: string;
}

export const books: Book[] = [
  {
    title: 'Functional Design and Architecture: Examples in Haskell',
    publisher: 'Manning Publications',
    year: 2024,
    cover: '/images/2024/09/screenshot-from-2024-09-22-13-15-36.png',
    coverAlt: 'Functional Design and Architecture: Examples in Haskell — book cover',
    pageUrl: '/functional-design-and-architecture-book/',
    buyUrl: 'https://www.manning.com/books/functional-design-and-architecture',
  },
  {
    title: 'Pragmatic Type-Level Design',
    publisher: 'LeanPub',
    year: 2024,
    cover: '/images/2025/06/ptld-cover-labeled.png',
    coverAlt: 'Pragmatic Type-Level Design — book cover',
    pageUrl: '/pragmatic-type-level-design-book/',
    buyUrl: 'https://leanpub.com/pragmatic-type-level-design',
  },
  {
    title: 'Проектирование на уровне типов. Системный взгляд на дизайн и архитектуру',
    publisher: 'ДМК-Пресс',
    year: 2025,
    cover:
      '/images/2025/06/d09fd180d0bed0b5d0bad182d0b8d180d0bed0b2d0b0d0bdd0b8d0b5-d0bdd0b0-d183d180d0bed0b2d0bdd0b5-d182d0b8d0bfd0bed0b2.jpg',
    coverAlt: 'Проектирование на уровне типов — обложка книги',
    pageUrl: '/проектирование-на-уровне-типов-систе/',
    buyUrl: 'https://dmkpress.com/catalog/computer/software_development/978-5-93700-379-9/',
  },
  {
    title: 'Functional Design and Architecture',
    subtitle: 'Early Edition',
    publisher: 'LeanPub',
    year: 2020,
    cover: '/images/2025/06/cover-new-1.png',
    coverAlt: 'Functional Design and Architecture (Early Edition) — book cover',
    pageUrl: '/functional-design-and-architecture-early-edition-leanpub-2020/',
    buyUrl: 'https://leanpub.com/functional-design-and-architecture',
  },
];

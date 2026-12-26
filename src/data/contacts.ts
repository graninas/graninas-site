export interface LinkItem {
  label: string;
  href: string;
}

export interface ProjectItem {
  label: string;
  href: string;
  description: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  summary?: string;
  projects?: LinkItem[];
  projectsNote?: string;
  responsibilities?: string;
  technologies?: string;
}

export const cv = {
  name: 'Alexander Granin',
  photo: '/images/2020/06/alexander-granin-c-russia-speaker.jpg',
  photoAlt: 'Alexander Granin speaking at C++ Russia',
  roles: ['Software Architect, Team Lead', 'Haskell Consultant'],
  bookNote: {
    prefix: 'Author of the book ',
    link: {
      label: 'Functional Design and Architecture (Second Edition)',
      href: 'https://www.manning.com/books/functional-design-and-architecture',
    },
  },
  credentials: ['Speaker, Researcher, Writer', 'Former C++ Russia Program Committee Member'],
  headline: 'Senior Haskell Architect, Haskell Team Lead',
  intro:
    'More than 10 years of experience, wide background. I know how to do things in Haskell. I developed a complete methodology and several notable techniques of Software Design. My Haskell code and ideas work in real production. I created a lot of materials on Software Design in Haskell, including the book, articles, showcase projects, talks.',
  servicesTitle: 'As a Haskell Consultant I know how to:',
  services: [
    'Listen to business and understand its needs and goals;',
    'Create web services, stateful distributed multithreaded concurrent apps; console apps; GUI and web apps;',
    'Deal with SQL DBs and NoSQL DBs, how to incorporate these systems into the app;',
    'Divide the code into layers, separate concerns, define subsystems and services;',
    'Assess and apply suitable design approaches;',
    'Make the code satisfying the requirements;',
    'Make the code of a good quality: testable, maintainable, simple, robust, well-structured;',
    'Do unit, functional, integration, property-based testing, and how to automate it;',
    'Not to play with Haskell, not to make overcomplicated or too smart code;',
    'Achieve goals;',
    'Lead a project, organise project documentation, setup efficient development processes, do a task management, define coding standards and practices;',
    'Manage a team of haskellers (from Junior to Senior);',
    'Promote your company in my public activities and help it to gain a better visibility and reputation.',
  ],

  benefitsTitle: 'Hire me, and you’ll also get:',
  benefits: [
    'Experienced PureScript and C++ developer, also know C# and Python',
    'Well-known speaker with more than 20 talks about Functional Programming in C++, Software Design and Architecture in Haskell, Functional Programming in general',
    'Community leader and active member able to hire a team of haskellers in a short time',
  ],
  projectsTitle: 'Author of these notable real world projects, showcases and articles:',
  projects: [
    {
      label: 'Purescript Presto',
      href: 'https://github.com/juspay/purescript-presto',
      description:
        'a real world framework I built for Juspay. It is a base for Juspay’s main product – a mobile application for instant money transactions and payments. The application has 200M installations in India. The framework is based on my design and ideas I’m describing in the book, articles and talks.',
    },
    {
      label: 'PureScript Presto.Backend',
      href: 'https://github.com/juspay/purescript-presto-backend',
      description:
        'a real world framework I was working on for Juspay. It has the same design as Presto but intended for backends and web services. It serves the main backend payments API for Juspay and processes 4 millions of transactions per day in India. The framework is based on my design and ideas I’m describing in the book, articles and talks.',
    },
    {
      label: 'Hierarchical Free Monads: The Most Developed Approach In Haskell',
      href: 'https://github.com/graninas/hierarchical-free-monads-the-most-developed-approach-in-haskell',
      description:
        'a big and important article about the approach I use to build my frameworks. The article is not only a technical introduction but also a philosophical reflection on Software Engineering in Haskell, and how to make the language more popular among businesses.',
    },
    {
      label: 'Automatic White-Box Testing with Free Monads',
      href: 'https://github.com/graninas/automatic-whitebox-testing-showcase',
      description:
        'article and showcase project about automatic creation of regression tests by designing a system that records the input, output and side-effects of a business application in production. This system is used in Juspay as a part of the Presto.Backend framework.',
    },
    {
      label: 'Hydra',
      href: 'https://github.com/graninas/Hydra',
      description:
        'a showcase project that demonstrates the principles of Software Design and Architecture in pure Functional Programming. It provides a framework implemented with several different approaches for easy comparison: Final Tagless, Free Monad, Church Encoded Free Monad. This project accompanies the book “Functional Design and Architecture”.',
    },
    {
      label: 'Node',
      href: 'https://github.com/graninas/Node',
      description:
        'a real world project I built for Enecuum (very fast: 5 months). It’s a full-fledged framework to build network actors and blockchain protocols, console applications, work with KV database and cryptography. It has a lot of features out-of-the-box. It’s well-structured and covered by tests. It has demo apps with rather complex business logic.',
    },
    {
      label: 'Building network actors with Node framework',
      href: 'https://gist.github.com/graninas/9beb8df5d88dda5fa21c47ce9bcb0e16',
      description: 'a tutorial how to use Node and a short introduction into Hierarchical Free Monads.',
    },
  ] as ProjectItem[],


  portfolioTitle: 'CV and Portfolio:',
  portfolio: [
    { label: 'GitHub', href: 'https://github.com/graninas' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alexander-granin-46889236/' },
    {
      label: 'HeadHunter',
      href: 'https://novosibirsk.hh.ru/resume/d00c8bebff010830470039ed1f7762754c3369',
    },
  ] as LinkItem[],
  contactsTitle: 'Contacts:',
  contacts: [
    { label: 'E-mail', href: 'mailto:graninas@gmail.com' },
    { label: 'Twitter', href: 'https://twitter.com/graninas' },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UC8QBEF4ZCjrGaKvGyfxJRGA' },
  ] as LinkItem[],
  skills: [
    { label: 'Experience', value: 'more than 10 years' },
    { label: 'Languages', value: 'Haskell, PureScript, C++, Python, C#.' },
    {
      label: 'Specialization',
      value:
        'Backend, DSLs, Functional Programming, Object-Oriented Programming, Desktop, Software Design and Architecture, Research, Multithreading and Concurrency, Testing, Databases, Algorithms, Web',
    },
    {
      label: 'Technologies',
      value:
        'STM, FRP, Design Patterns, STL, Boost, DSL/eDSL, SOLID, Databases, XML, JSON, SQL, NoSQL, RESTful, .NET, monads, TH, type-level, Free/freer, Effect systems, Unit / Functional / Integration / etc. testing, Regex',
    },
    {
      label: 'Frameworks and systems',
      value: 'WPF, Qt, Node.JS, RabbitMQ, Postgres, SQL Server, RocksDB, Sqlite',
    },
  ],
  experienceTitle: 'Work Experience',
  experience: [
    {
      company: 'Enecuum HK Limited',
      role: 'Haskell Team Lead and Architect',
      period: '08/2018 – 12/2018',
      summary:
        'Developing of the Enecuum blockchain: design and architecture of the project, research and implementation',
      projects: [{ label: 'Node', href: 'https://github.com/graninas/Node' }],
      responsibilities:
        'project leading, architecture and design decisions, task management, communications, tasks decomposition, analysis and project documentation, team leading and team management.',
      technologies:
        'Haskell, STM (Software Transactional Memory), Design Patterns, eDSLs, SOLID, JSON, NoSQL, TH, type-level, Free/freer, Effect systems, Multithreading and Concurrency, Testing',
    },
    {
      company: 'Restaumatic',
      role: 'Senior Developer (Haskell, PureScript)',
      period: '11/2017 – 08/2018',
      summary: 'Restaurant services development',
    },
    {
      company: 'Juspay',
      role: 'Haskell Architect, Senior Haskell Developer, Haskell Team Lead (Haskell, PureScript)',
      period: '06/2017 – 11/2017, 2019 – present',
      summary: 'Core frameworks development. Financial systems development.',
      projects: [
        { label: 'Purescript Presto', href: 'https://github.com/juspay/purescript-presto' },
        {
          label: 'PureScript Presto.Backend',
          href: 'https://github.com/juspay/purescript-presto-backend',
        },
      ],
      projectsNote: 'Haskell framework similar to Presto.Backend …and other projects',
      responsibilities:
        'Project leading, architecture and design decisions, management, task management, communications, tasks decomposition, analysis and project documentation, team leading and team management, code best practices',
      technologies:
        'Haskell, Purescript, STM (Software Transactional Memory), Design Patterns, eDSLs, SOLID, JSON, SQL, NoSQL, TH, type-level, Free/freer, Effect systems, Multithreading and Concurrency, Testing, servant, beam, aeson etc.',
    },
    {
      company: '2GIS',
      role: 'Senior C++ Developer (C++, Python)',
      period: '04/16 – 06/17',
      technologies: 'C++, XML, STL, Boost, Python',
    },
    {
      company: 'Kaspersky Lab',
      role: 'C++ Developer (C++, C#)',
      period: '05/12 – 04/16',
      technologies: 'C++, XML, STL, Boost, C#, WPF, .NET, SOLID, GRASP, SQL, SQL Server, Regex, Testing, Profiling',
    },
  ] as ExperienceEntry[],
};


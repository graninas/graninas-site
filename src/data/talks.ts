export interface LinkItem {
  label: string;
  href: string;
}

export interface Talk {
  title: string;
  /** Ссылка на видео или страницу доклада (если есть). */
  href?: string;
  conference: string;
  logo?: string;
  links?: LinkItem[];
}

export interface PodcastChapter {
  time: string;
  label: string;
  href: string;
}

export interface Podcast {
  title: string;
  href: string;
  logo: string;
  description?: string;
  chapters?: PodcastChapter[];
}

export interface CommunityBlock {
  title: string;
  items: LinkItem[];
  footer?: LinkItem;
}

export const talks: Talk[] = [
  {
    title: 'Type-level interfaces in Haskell and Rust (Eng)',
    href: 'https://youtu.be/vKAuSD0RnmY?si=JG4gHkjmgDSgdCBB',
    conference: 'Functional Conf 2025 online',
    logo: '/images/2019/11/functional-conf-logo-small.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/1Pi_p_a8Wvbl1MXNl_VsDMxcsSYq8FUPghZk8seVOvcs/edit?usp=sharing',
      },
      { label: 'Article (Eng)', href: 'https://github.com/graninas/type-level-interfaces-in-rust' },
    ],
  },
  {
    title: 'Functional Programming: Failed Successfully (Eng)',
    href: 'https://youtu.be/018K7z5Of0k?si=5w1BvNmD74l07m8r',
    conference: 'LambdaConf 2024',
    logo: '/images/2020/09/lambda-conf.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/10XX_g1pIWcVyH74M_pfwcXunCf8yMKhsk481aVqzEvY/edit?usp=sharing',
      },
    ],
  },
  {
    title: 'Similarities and dissimilarities of application architectures in OOP and FP (Rus)',
    href: 'https://t.co/rm2tESG4v6',
    conference: 'Archdays.ru, 2021',
    logo: '/images/2021/10/archdays.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/18FwiRJM8YWd1jksFHPXX2iEKjfJqVeN79_-c6K8hhFc/edit?usp=sharing',
      },
    ],
  },
  {
    title: 'Alexander Granin Uses Free Monads in Real Production (Eng)',
    href: 'https://www.youtube.com/watch?v=BN3JAuGlOgM',
    conference: 'Berlin Functional Programming Group Jan 2021',
    logo: '/images/2021/01/berlin-functional-programming-group-logo.jpg',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/1efzgPK0hKaepR_Ob08vltPLVz9RxLov1D8PiOowIF7Y/edit?usp=sharing',
      },
    ],
  },
  {
    title: 'Designing complex applications with Free monads (Eng)',
    conference: 'Lambda Conf Global Edition 2020',
    logo: '/images/2020/09/lambda-conf.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/1KbKkokKY4-ndGoYC5Z_3XGbbzhrQRo_WReOhjaAHvo4/edit?usp=sharing',
      },
    ],
  },
  {
    title: 'Concurrent applications with Free monads and STM (Eng)',
    href: 'https://www.youtube.com/watch?v=c-A46L8__IY',
    conference: 'Haskell Love 2020 online',
    logo: '/images/2020/08/haskelllove_logo_gradient1000-1-300x300-1.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/13VWurwQHCnCTz8EXXe3Bi6woteSwuQx84b-Ov-ftcJY/edit?usp=sharing',
      },
    ],
  },
  {
    title: 'Automatic Whitebox Testing with Free Monads (Eng)',
    href: 'https://www.youtube.com/watch?v=ciZL-adDpVQ',
    conference: 'f(by) 2020, Minsk, Belarus',
    logo: '/images/2020/01/fby-logo2.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://drive.google.com/open?id=1KJj0OIUdSmkEmWo_u0P1ZyCw28wqpNx8VXClKjpIzEo',
      },
    ],
  },
  {
    title: 'Hierarchical Free Monads and Software Design in Functional Programming (Eng)',
    href: 'https://www.youtube.com/watch?v=3GKQ4ni2pS0',
    conference: 'Functional Conf 2019, Bangalore, India',
    logo: '/images/2019/11/functional-conf-logo-small.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/1SYMIZ-LOI8Ylykz0PTxwiPuHN_02gIWh9AjJDO6xbvM/edit?usp=sharing',
      },
    ],
  },
  {
    title: 'Final Tagless vs Free Monads (Rus)',
    href: 'https://www.youtube.com/watch?v=u1GGqDQyGfc',
    conference: 'FPure 2019, Kazan',
    logo: '/images/2019/07/fpure_logo_red-1.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://drive.google.com/open?id=1VhS8ySgk2w5RoN_l_Ar_axcE4Dzf97zLw1uuzUJQbCo',
      },
    ],
  },
  {
    title: 'Like in Haskell: Final Tagless and eDSLs on concepts (Rus)',
    href: 'https://youtu.be/9-P7rRbsoZc',
    conference: 'C++ Russia 2020 online',
    logo: '/images/2019/02/c-russia-logo-3.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/1TOCsNYEYnT0VXcGQOZETxEv5W8SsXIa_G7z4BQbHsxg/edit?usp=sharing',
      },
    ],
  },

  {
    title: 'Monadic Parsers in C++ (Rus)',
    href: 'https://www.youtube.com/watch?v=q39PHTJDaLE',
    conference: 'C++ Russia 2019, Moscow',
    logo: '/images/2019/02/c-russia-logo-3.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/1zlwKBX8-DYVWUYmzvmKm7ggDVBugEJzY6OFSWjeQOA4/edit?usp=sharing',
      },
    ],
  },
  {
    title: 'Keynote: The Present and The Future of Functional Programming in C++ (Rus)',
    href: 'https://www.youtube.com/watch?v=BEmwnPGfcTU',
    conference: 'C++ Siberia 2019, Novosibirsk',
    logo: '/images/2019/02/c-russia-logo-3.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/1H7lgZf3wwmiKjuTfhxZTs1sFhYu5_QsPgQWKP-c1m1k/edit?usp=sharing',
      },
      {
        label: 'Materials',
        href: 'https://drive.google.com/drive/folders/1_0ouOaYZBIJi40SmlgKYl3eHac-SJplg?usp=sharing',
      },
    ],
  },
  {
    title: 'Functional Approach To Software Transactional Memory in C++ (Rus)',
    href: 'https://www.youtube.com/watch?v=VHZPcz8HwZs',
    conference: 'C++ Russia 2018, Saint-Petersburg',
    logo: '/images/2019/02/c-russia-logo-3.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/1_znOLZDKruKRNLA58TDlnXYQjTg9sXNJHPOLHfDTjeU/edit?usp=sharing',
      },
      { label: 'Talk (Eng)', href: 'https://www.youtube.com/live/Y06PP-YM3Yw?si=SU7shNBkJ4z-cuXk' },
      { label: 'cpp_stm_free library', href: 'https://github.com/graninas/cpp_stm_free' },
      { label: 'Tutorial (Eng)', href: 'https://gist.github.com/graninas/c7e0a603f3a22c7e85daa4599bf92525' },
      { label: 'Sample project cpp_philosophers_stm', href: 'https://github.com/graninas/cpp_philosophers_stm' },
      { label: 'Materials', href: 'https://drive.google.com/open?id=1wfAFtGDIGwVTaIhDEAg2c-4LrjkwE2Rk' },
    ],
  },
  {
    title: 'Functional Microscope: Lenses in C++ (Rus)',
    href: 'https://www.youtube.com/watch?v=7vyNRD1TRYs&index=4&list=PLH9u8ryqg1Ws77Qz6_yARdzpmxYgT8z0n',
    conference: 'C++ Siberia 2015, Novosibirsk',
    logo: '/images/2019/02/c-russia-logo-3.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'http://www.slideshare.net/alexandrgranin/functional-microscope-lenses-in-c',
      },
      { label: 'Library cpp_lenses', href: 'https://github.com/graninas/cpp_lenses' },
      {
        label: 'Materials',
        href: 'https://drive.google.com/drive/folders/0B1Rdr1fbS6M9fnFaaFkweUczdE15RVFFQy1Pczk2djNacmhBSlBPMlNHZFhBa1FxeWllbms?usp=sharing',
      },
    ],
  },
  {
    title: 'Functional Life: Parallel Cellular Automata and Comonads in C++ (Rus)',
    href: 'https://www.youtube.com/watch?v=iKrnGSkWPnw&index=4&list=PLH9u8ryqg1Ws77Qz6_yARdzpmxYgT8z0n',
    conference: 'C++ Russia 2016, Saint-Petersburg',
    logo: '/images/2019/02/c-russia-logo-3.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'http://www.slideshare.net/alexandrgranin/functional-life-parallel-cellular-automata-and-comonads',
      },
      { label: 'Showcase project CMLife', href: 'https://github.com/graninas/CMLife' },
      { label: 'Materials', href: 'https://drive.google.com/open?id=0B1Rdr1fbS6M9eFZFQTI1MjJ1cGc' },
    ],
  },
  {
    title: 'Functional Programming in C++ and Concurrent Calculations (Rus)',
    href: 'https://www.youtube.com/watch?v=0v0T_Mny7EY',
    conference: 'LambdaNsk, Novosibirsk, 2018',
    logo: '/images/2019/05/lambdansk-logo.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/1Fuq1EwaB3tKkNckLau56WhO_VtbNEDJb-Kc6MpfBi0k/edit?usp=sharing',
      },
    ],
  },
  {
    title: 'Declarative and Functional Design in C++11 (Rus)',
    href: 'https://youtu.be/tc8w8MbJQNs?t=9368',
    conference: 'C++ User Group, Novosibirsk, 2014',
    logo: '/images/2019/02/c-user-group-2.jpg',
    links: [{ label: 'Slides (Rus)', href: 'https://www.slideshare.net/alexandrgranin/ss-42203353' }],
  },
  {
    title: 'Let’s move from Ruby on Rails to Haskell (Rus)',
    href: 'https://www.youtube.com/watch?v=ONdqhK-r07o',
    conference: 'LambdaNsk, Highload Siberia++, 2018',
    logo: '/images/2019/05/lambdansk-logo.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/1JLleR_8ON3WjUrAT_EWG3dTe5MspRi6Fvc1ffik9PDU/edit?usp=sharing',
      },
    ],
  },
  {
    title: 'Product :: RubyOnRails -> Haskell (Eng)',
    conference: 'HasGeek / JSFoo, Bangalore, India, November 2019',
    logo: '/images/2019/11/has-geek-logo.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://docs.google.com/presentation/d/1pzJINFPWLgUwdek5ZeIFvWFRSDUV7LjTAFCfOVe7VlI/edit?usp=sharing',
      },
    ],
  },
  {
    title: 'Design of Big Applications in FP (Rus)',
    href: 'https://www.youtube.com/watch?v=gxIWhsJHXmM&index=6&list=PLH9u8ryqg1Ws77Qz6_yARdzpmxYgT8z0n',
    conference: 'FPConf 2015, Moscow',
    logo: '/images/2019/02/fpconf-logo.jpg',
    links: [
      { label: 'Slides (Rus)', href: 'https://www.slideshare.net/alexandrgranin/ss-51796554' },
      {
        label: 'Materials',
        href: 'https://drive.google.com/open?id=0B1Rdr1fbS6M9fmZQZFFUc05PcWQ1a0RIQ3lFTzhBeGllSGJCc2NCRWFwOWZQTVByZlEwYms',
      },
    ],
  },
  {
    title: 'Lenses – combinatorial manipulations by data (Rus)',
    href: 'https://www.youtube.com/watch?v=2mQKolkHK7M&index=12&list=PLH9u8ryqg1Ws77Qz6_yARdzpmxYgT8z0n',
    conference: 'Dev2Dev 2015, Krasnoyarsk',
    logo: '/images/2019/02/dev2dev.png',
    links: [
      { label: 'Slides (Rus)', href: 'https://www.slideshare.net/alexandrgranin/dev2dev' },
      {
        label: 'Materials',
        href: 'https://drive.google.com/open?id=0B1Rdr1fbS6M9fkdkRTBLLTRUeFFpcHFhM1ZqM2RWMW5lbG15UFRfbTgzbU0zcm1VTFpNclk',
      },
    ],
  },


  {
    title: 'The best FRP library is STM (Rus, live coding)',
    href: 'https://www.youtube.com/watch?v=L8rYYkQjzns',
    conference: 'FProg Spb June 2020',
    logo: '/images/2019/02/fprog-logo.png',
  },
  {
    title: 'Writing the Labyrinth game using Hydra framework (Rus, live coding)',
    href: 'https://www.youtube.com/watch?v=jkySjYYH6Co',
    conference: 'FProg Spb May 2020',
    logo: '/images/2019/02/fprog-logo.png',
  },
  {
    title: 'Haskell for mainstream developers (Rus)',
    conference: 'FProg Spb Octover 2019, Saint Petersburg',
    logo: '/images/2019/02/fprog-logo.png',
    links: [
      {
        label: 'Slides (Rus)',
        href: 'https://docs.google.com/presentation/d/1vbCFYYBWj6ZK6Jzxih-tZqYwkFd0sech5OjQbb0n_iw/edit?usp=sharing',
      },
    ],
  },
  {
    title: 'eDSL for Transition Graph using Free Monads and Existential Types (Rus)',
    href: 'https://www.youtube.com/watch?v=DhG00dyAN9g&list=PLH9u8ryqg1Ws77Qz6_yARdzpmxYgT8z0n',
    conference: 'FProg Spb апрель 2018, Saint-Petersburg',
    logo: '/images/2019/02/fprog-logo.png',
    links: [
      {
        label: 'Slides (Eng)',
        href: 'https://www.slideshare.net/alexandrgranin/transition-graph-using-free-monads-and-existentials',
      },
      { label: 'Materials', href: 'https://drive.google.com/open?id=1AQhenWx6ZdxB3BpmsZvhnrgUP9Imia4h' },
    ],
  },
  {
    title: 'You don’t understand FP (Rus)',
    href: 'https://www.youtube.com/watch?v=jSkYvNqQWqs&list=PLH9u8ryqg1Ws77Qz6_yARdzpmxYgT8z0n',
    conference: 'DevDay@2GIS December 2017, Novosibirsk',
    logo: '/images/2019/02/devday-logo.png',
    links: [
      { label: 'Slides (Eng)', href: 'https://www.slideshare.net/alexandrgranin/you-dont-understand-fp' },
      { label: 'Materials', href: 'https://drive.google.com/open?id=0B1Rdr1fbS6M9UElER3M3TkhrVFU' },
    ],
  },
  {
    title: 'Haskell (Rus)',
    href: 'https://www.youtube.com/watch?v=ieOhEX1RCB8&t=1s&index=9&list=PLH9u8ryqg1Ws77Qz6_yARdzpmxYgT8z0n',
    conference: 'DevDay@2GIS May 2013, Novosibirsk',
    logo: '/images/2019/02/devday-logo.png',
    links: [
      {
        label: 'Slides (Rus)',
        href: 'https://www.slideshare.net/alexandrgranin/haskell-lite-presentation-for-devday-about-haskell-language-22426736',
      },
      { label: 'Materials', href: 'https://drive.google.com/open?id=0B1Rdr1fbS6M9VE5Dc3BRRGU2V2c' },
    ],
  },
  {
    title: 'Back to the Future: Functional Programming Yesterday and Today (Rus)',
    href: 'https://www.youtube.com/watch?v=_hVgX-aKXBU&t=0s&index=8&list=PLH9u8ryqg1Ws77Qz6_yARdzpmxYgT8z0n',
    conference: 'TechTalks@NSU, 2015',
    logo: '/images/2019/02/tech-talks-nsu-logo.png',
    links: [
      { label: 'Slides (Rus)', href: 'https://www.slideshare.net/alexandrgranin/back-to-the-future-41252741' },
      { label: 'Materials', href: 'https://drive.google.com/open?id=0B1Rdr1fbS6M9SGJiRjVqbjBBbU0' },
    ],
  },
];

export const podcasts: Podcast[] = [
  {
    title: 'IT Beard podcast: Everything about Haskell (Rus)',
    href: 'https://youtu.be/fhMVCRWpNVc',
    logo: '/images/2021/10/itbeard.jpg',
    description:
      'The biggest Russian-speaking IT interview-like podcast. This episode is about Haskell with me as a guest.',
  },
  {
    title: '{ between brackets }: how to write technical books (Rus)',
    href: 'https://youtu.be/MzZeS9KywFE',
    logo: '/images/2023/03/between-brackets.png',
    description:
      'We talk about how and why to write technical books. Is it worth writing them, and what is the point for the developer',
  },
  {
    title: 'Architecture Weekly: Will ChatGPT make us unneeded? (Eng)',
    href: 'https://www.youtube.com/live/fxQ5nfXJauY?feature=share',
    logo: '/images/2023/03/architecture-weekly.jpg',
    description:
      'Will ChatGPT render developers obsolete? How many IT professionals may lose their jobs?',
  },
  {
    title: 'Inference Podcast #2: Haskell and FP in the industry (and the community) (Eng)',
    href: 'https://www.youtube.com/watch?v=szjEP5nJ5i0',
    logo: '/images/2021/06/inference-podcast.jpg',
    description:
      'With Michele Riva, we’re discussing the state of the FP and its place in the modern world.',
    chapters: [
      { time: '00:00', label: 'Introduction', href: 'https://www.youtube.com/watch?v=szjEP5nJ5i0&t=0s' },
      { time: '02:43', label: 'Alexander’s everyday tech stack', href: 'https://www.youtube.com/watch?v=szjEP5nJ5i0&t=163s' },
      { time: '05:46', label: 'What makes Haskell special?', href: 'https://www.youtube.com/watch?v=szjEP5nJ5i0&t=346s' },
      { time: '08:35', label: 'What was the hardest part of learning Haskell?', href: 'https://www.youtube.com/watch?v=szjEP5nJ5i0&t=515s' },
      { time: '10:33', label: 'Community support for learning Haskell', href: 'https://www.youtube.com/watch?v=szjEP5nJ5i0&t=633s' },
      { time: '12:51', label: 'Why is it so “hard” to enter the Haskell community?', href: 'https://www.youtube.com/watch?v=szjEP5nJ5i0&t=771s' },
      { time: '15:37', label: 'Can we encounter the same problems in other FP communities?', href: 'https://www.youtube.com/watch?v=szjEP5nJ5i0&t=937s' },
      { time: '20:56', label: 'Why did FP took such a long time to become so popular?', href: 'https://www.youtube.com/watch?v=szjEP5nJ5i0&t=1256s' },
      { time: '27:34', label: 'Will FP overcome the OOP world?', href: 'https://www.youtube.com/watch?v=szjEP5nJ5i0&t=1654s' },
      { time: '33:24', label: 'Can multi-paradigm languages make life harder for new developers?', href: 'https://www.youtube.com/watch?v=szjEP5nJ5i0&t=2004s' },
      { time: '37:25', label: 'Alexander’s thoughts about the future of FP', href: 'https://www.youtube.com/watch?v=szjEP5nJ5i0&t=2245s' },
    ],
  },


  {
    title: 'PodlodkaPodcast #297: Functional architecture',
    href: 'http://podlodka.io/297',
    logo: '/images/2019/11/podlodkapodcast-logo.jpg',
    description:
      'I love talking about functional architecture and design! This is a very deep episode of the Podlodka podcast on Software Engineering in Haskell and other FP languages.',
  },
  {
    title: 'PodlodkaPodcast #136: Modern C++ (Rus)',
    href: 'https://podlodka.io/136',
    logo: '/images/2019/11/podlodkapodcast-logo.jpg',
    description:
      'I’m talking about C++: the past, the present, and the future. About standards, philosophy, pitfalls, and community.',
  },
  {
    title: 'We are doomed (Rus)',
    href: 'https://youtu.be/I4fAsOIdAzE',
    logo: '/images/2021/06/d09cd18b-d0bed0b1d180d0b5d187d0b5d0bdd18b-1200x1200bb-75-1.jpg',
    description:
      'This is a free speech-style podcast. We’re talking about Functional Programming, programming books, non-programming books, reading, readers, our destiny, communities, haters, depression, and other stuff.',
  },
  {
    title:
      'Remote Talk Podcast. Novosibirsk, Haskell in production, Rust, problems of IT, Functional Programming (Rus)',
    href: 'https://soundcloud.com/csssr/aleksandr-granin-novosibirsk-haskell-na-prode-chem-khorosh-rust-problemy-razrabotki-po-i-fp-trend',
    logo: '/images/2020/10/remote-talk-csssr-vsawtdmdt4x.1400x1400.jpg',
    description:
      'I’m talking about my path in IT, about my book “Functional Design and Architecture”, about problems in IT, and about other stuff.',
  },
  {
    title: 'Pure Virtual Cast (Rus)',
    href: 'https://youtu.be/pp0AliGX1Ms',
    logo: '/images/2019/02/c-russia-logo-3.png',
    description:
      'I, Sergey Platonov and Alexey Veselovsky are discussing C++, salaries, jobs, functional programming.',
  },
  {
    title: 'C++ Russia 2019 Piter – interview (Rus)',
    href: 'https://youtu.be/SYqpeMW8Pek?t=11500',
    logo: '/images/2019/02/c-russia-logo-3.png',
    description:
      'I, Sergey Platonov and Eugene Trifonov are talking about the C++ Russia conference, about the Program Committee work, and how to get into the conference as a speaker.',
  },
  {
    title: 'Alexander Granin’s interview to Vishwas Narayan: Software Architecture (Eng)',
    href: 'https://www.youtube.com/watch?v=OEe0BCds9rk',
    logo: '/images/2020/11/coming-soon.jpg',
    description:
      'We’re talking about software architecture practices and approaches, and why software architecture is this today',
  },
  {
    title: 'Scalalaz – interview (FPure) (Rus)',
    href: 'https://scalalaz.ru/series-67.html',
    logo: '/images/2019/12/600x600bb.jpg',
    description: 'Interview to the Scalalaz podcast given at the FPure 2019 conference.',
  },
  {
    title: 'Bitcask Podcast #5 (Rus)',
    href: 'https://bitcask.live/2020/02/18/0x05-recursive-escalator/',
    logo: '/images/2020/02/bitcask-podcast.jpg',
    description: 'Talks about Scala and Haskell with Oli Makhasoeva.',
  },
];

export const communities: CommunityBlock[] = [
  {
    title: 'HEXLET MEETUPS',
    items: [
      {
        label: 'Frameworks in Functional Programming (Rus) – Alexey Pirogov, Alexander Granin',
        href: 'https://www.youtube.com/watch?v=vN3Ac0dwXdk',
      },
    ],
  },
  {
    title: 'LambdaNsk',
    items: [
      {
        label: 'Idiomatic Functional Code (slides, Rus)',
        href: 'https://www.slideshare.net/alexandrgranin/ss-46227384',
      },
      {
        label: 'Lenses – a combinatorial data manipulation (slides, Rus)',
        href: 'https://www.slideshare.net/alexandrgranin/ss-49695499',
      },
      {
        label: 'Design of big applications in functional languages (slides, Rus)',
        href: 'https://www.slideshare.net/alexandrgranin/design-of-big-applications-in-fp',
      },
    ],
  },
  {
    title: 'Lectures in 2GIS',
    items: [
      {
        label: 'Lecture 1. Principles and practices of Software Development (slides, Rus)',
        href: 'https://www.slideshare.net/alexandrgranin/principles-and-practices-of-software-development',
      },
      {
        label: 'Lecture 2. Liskov Substitution Principle (slides, Rus)',
        href: 'https://www.slideshare.net/alexandrgranin/2-principles-and-practices-of-software-development-2',
      },
      {
        label: 'Lecture 3. Law of Demeter (slides, Rus)',
        href: 'https://www.slideshare.net/alexandrgranin/demetras-law',
      },
    ],
  },
  {
    title: 'Hinteractive Cast',
    items: [
      { label: 'Hinteractive Cast 1', href: 'https://youtu.be/4E3DSUo7n74' },
      { label: 'Hinteractive Cast 2', href: 'https://youtu.be/yjwSRfFjKnM' },
    ],
    footer: { label: 'hinteractive showcase project', href: 'https://github.com/graninas/hinteractive' },
  },
  {
    title: 'Innopolis HR Meetup',
    items: [
      {
        label: 'GitHub is a mirror of a developer (slides, Rus)',
        href: 'https://www.slideshare.net/alexandrgranin/github-132386652',
      },
    ],
  },
];


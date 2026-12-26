export interface CreationsItem {
  permalink: string;
  label: string;
  /** Строка-подпись перед элементом (например, «Два связанных НФ рассказа:»). */
  lead?: string;
}

export interface CreationsSection {
  id: string;
  title: string;
  items?: CreationsItem[];
  /** Курсивные строки-заметки; `{doc}` заменяется ссылкой на документ DOCUMENT_LINK. */
  note?: string[];
  /** Строка с курсивной ссылкой и продолжением (для «Поэзии хаскеллистов»). */
  linkedIntro?: { permalink: string; linkLabel: string; after: string };
  extraTitle?: string;
  extra?: string[];
}

export const DOCUMENT_LINK = {
  href: 'https://docs.google.com/document/d/1pt8ty0gbqi4jT5AdRnR_1zcHdaoJSCx836iBJRHwP-4/edit?usp=sharing',
  label: 'данном документе',
};

export const creationsSections: CreationsSection[] = [
  {
    id: 'best-stories',
    title: 'Лучшие рассказы',
    items: [
      {
        permalink: '/2025/01/10/история-доктора-мотеки/',
        label: 'История доктора Мотеки (мистика, психологический триллер)',
      },
      {
        permalink: '/2026/07/19/для-колыбели-человечества/',
        label: 'Для колыбели человечества (сатирическая НФ)',
      },
      { permalink: '/2026/07/24/лунное-сияние/', label: 'Лунное сияние (твердая НФ)' },
      { permalink: '/2019/02/13/the-village/', label: 'Деревня (фантастика)' },
      { permalink: '/2019/02/13/limits-of-knowledge/', label: 'Границы познания (НФ)' },
    ],
  },
  {
    id: 'ether-world',
    title: 'Эфирный мир',
    note: [
      'Цикл рассказов в жанре НФ и научного фэнтези. Действие происходит в крайне интересной и необычной мультивселенной.',
      'Произведения изъяты ввиду переработки.',
      'Для интересующихся они доступны в {doc}.',
    ],
  },
  {
    id: 'other-stories',
    title: 'Прочие рассказы',
    items: [
      { permalink: '/2019/04/27/разговор-с-подсознанием/', label: 'Разговор с подсознанием (сюр)' },
      { permalink: '/2019/02/13/returning-to-the-life/', label: 'Возвращаясь к жизни (фэнтези)' },
      { permalink: '/2019/02/13/the-star-of-hope/', label: 'Звезда надежды (фэнтези)' },
      { permalink: '/2023/06/28/ai-unleashed/', label: 'AI Unleashed (Sci-Fi, English)' },
      { permalink: '/2024/05/20/марсианская-программа/', label: 'Марсианская программа (НФ)' },
      {
        permalink: '/2019/02/13/the-star-knowledge-rain/',
        label: '01 – Дождь звездных знаний',
        lead: 'Два связанных НФ рассказа:',
      },
      { permalink: '/2019/02/13/to-fall-asleep-between-stars/', label: '02 – Уснуть меж звезд' },
      {
        permalink: '/2025/07/17/микрорассказы-и-альтернативные-форм/',
        label: 'Микрорассказы и альтернативные формы',
      },
    ],
  },
  {
    id: 'misc',
    title: 'Прочее',
    note: [
      'Рассказы или эссе сомнительного качества.',
      'Трешачок, эксперименты.',
      'Изъяты. Для интересующихся доступны в {doc}.',
    ],
  },
];

export const poetryTitle = 'ПОЭЗИЯ';

export const poetrySections: CreationsSection[] = [
  {
    id: 'poetry-it',
    title: 'СТИХИ ПРО IT',
    items: [
      { permalink: '/2019/02/19/modern-developer/', label: 'Современный программист' },
      { permalink: '/2019/09/02/дух-матана-теорката/', label: 'Дух матана-теорката' },
      { permalink: '/2019/07/28/сложности-рекрутинга/', label: 'Сложности рекрутинга' },
      { permalink: '/2020/08/18/бог-и-хаскеллист/', label: 'Бог и Хаскеллист' },
      { permalink: '/2019/03/15/насильник-дед-и-хаскель/', label: 'Насильник-дед и Хаскель' },
      { permalink: '/2019/04/25/корабль-хаскель/', label: 'Корабль “Хаскель”' },
      { permalink: '/2019/08/30/борщевик/', label: 'Борщевик' },
      { permalink: '/2019/12/14/boring-haskell/', label: 'Boring Haskell' },
      {
        permalink: '/2022/07/03/не-звучен-тип-не-строен-стиль/',
        label: 'Не звучен тип, не строен стиль…',
      },
      {
        permalink: '/2019/02/15/cpp-saga/',
        label: 'Сага о С++ в трех частях и с одним дополнением',
      },
      {
        permalink: '/2019/10/04/ночной-променад-хаскеллистов/',
        label: 'Ночной променад хаскеллистов',
      },
      { permalink: '/2019/09/15/бабочка-по-имени-бравит/', label: 'Бабочка по имени Бравит' },
      { permalink: '/2019/03/16/о-завтипах-в-хаскеле/', label: 'О завтипах в Хаскеле' },
      { permalink: '/2019/05/17/диды-воевали-за-го/', label: '«Диды воевали за го…»' },
      { permalink: '/2023/06/29/а-из-зада/', label: 'А из зада…' },
    ],
  },
  {
    id: 'poetry',
    title: 'СТИХИ',
    items: [
      { permalink: '/2021/06/26/троя/', label: 'Троя' },
      { permalink: '/2020/04/24/о-нытье/', label: 'О нытье' },
      { permalink: '/2021/06/19/атлант/', label: 'Атлант' },
      { permalink: '/2021/05/31/всё-сместилось-в-2020-году/', label: 'Все сместилось в 2020 году' },
    ],
  },
  {
    id: 'graniki',
    title: 'ГРАНИКИ (всякая ерунда)',
    items: [
      { permalink: '/2023/06/30/граники/', label: 'Граники' },
      { permalink: '/2023/06/28/как-только-твиттер-ты-открыл/', label: 'Как только Твиттер ты открыл…' },
      { permalink: '/2023/06/29/городу-петербургу/', label: 'Городу Петербургу' },
      { permalink: '/2023/06/29/давид-открыл-киноканал/', label: 'Давид открыл киноканал…' },
      { permalink: '/2023/06/29/граф-и-полярный/', label: 'Граф и Полярный' },
      { permalink: '/2023/06/29/1984-всё/', label: '1984 всё' },
      { permalink: '/2023/06/29/толстой-пахал/', label: 'Толстой пахал…' },
      { permalink: '/2023/06/30/оскар-шредингера/', label: 'Оскар Шредингера' },
      { permalink: '/2025/11/27/не-блок/', label: 'Не Блок' },
    ],
  },
  {
    id: 'almost-poetry',
    title: 'ПОЧТИ ПОЭЗИЯ',
    items: [
      {
        permalink: '/2024/09/13/без-названия-я-шел-потом-меня-не-стало/',
        label: 'Без названия (“Я шел. Потом меня не стало.”)',
      },
      { permalink: '/2019/08/16/о-маразмах/', label: 'О маразмах' },
      { permalink: '/2019/02/28/стих-из-сна/', label: 'Стих из сна' },
      { permalink: '/2021/07/09/хаскель-меньшинство/', label: 'Хаскель-меньшинство' },
      { permalink: '/2019/03/02/sad-story/', label: 'Печальная история' },
      { permalink: '/2019/02/21/dwarf-fortress/', label: 'Dwarf Fortress (переделка песни)' },
      { permalink: '/2019/02/22/telegrams-net/', label: 'Сеть Телеграма' },
      { permalink: '/2019/02/28/умная-мыслишка/', label: 'Умная мыслишка' },
      {
        permalink: '/2019/03/02/программист-переделка-песни-музыкан/',
        label: 'Программист (переделка песни «Музыкант»)',
      },
      { permalink: '/2019/03/20/разное/', label: 'Разное' },
    ],
  },
  {
    id: 'haskellers-poetry',
    title: '«ПОЭЗИЯ ХАСКЕЛЛИСТОВ»',
    linkedIntro: {
      permalink: '/2019/02/15/haskellers-poetry/',
      linkLabel: 'Цикл (почти) стихов',
      after: ', родившихся во время творческих вечеров в чате хаскеллистов.',
    },
    extraTitle: 'Содержание:',
    extra: [
      'Пирожки про Вадлера',
      '«Снойман матом Кабал кроет…»',
      '«И тут врывается Питон!..»',
      '«Я помню чудное веселье…»',
      '«А из зада, как из ада…»',
      '«Спустилась холодная ночь…»',
      '«Кто от монадных статей потерял ключи? Не я!»',
      '«Я Хаскель выучить хотел…»',
      '«Я бабочка, которой снится Бравит…»',
    ],
  },
];


/** Готовые к отображению данные секции (после проверки ссылок по коллекции works). */
export interface CreationsGroupItem {
  href: string;
  label: string;
  lead?: string;
}

export interface CreationsGroupData {
  id: string;
  title: string;
  note: string[];
  items: CreationsGroupItem[];
  linkedIntro?: { href: string; label: string; after: string };
  extraTitle?: string;
  extra: string[];
}


import morkBorgCoverImg from '../assets/images/mork_borg_hero_1797262463554.jpg';

export type TopSectionId = 'start' | 'aos' | 'blades' | 'morkborg' | 'vtm';

export type AosSubtab = 'rules' | 'cheatsheet' | 'lore' | 'pregens' | 'talents';

export interface SystemSubtabConfig {
  id: string;
  label: string;
}

export interface SystemRegistryEntry {
  id: Exclude<TopSectionId, 'start'>;
  route: `/${string}`;
  navLabel: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  coverImage: string | null;
  theme: 'amber' | 'crimson' | 'morkborg' | 'vtm';
  subtabs?: SystemSubtabConfig[];
}

export interface ParsedRoute {
  section: TopSectionId;
  subtab?: string;
}

/**
 * Центральний реєстр розділів та ігрових систем.
 * Щоб додати нову систему у майбутньому:
 * 1. Додайте новий запис у SYSTEMS_REGISTRY.
 * 2. Зареєструйте компонент сторінки у App.tsx.
 */
export const SYSTEMS_REGISTRY: SystemRegistryEntry[] = [
  {
    id: 'aos',
    route: '/aos',
    navLabel: 'Age of Sigmar: Soulbound',
    title: 'Age of Sigmar: Soulbound',
    tagline: 'Героїчне високе фентезі у Смертних Краях',
    description:
      'Гра про Пов’язаних Душ — обраних героїв, покликаних богами боронити цивілізацію від сил Хаосу, Смерті та Руйнування.',
    highlights: [
      'Швидкий старт: формат DN X:Y та односторінкова шпаргалка сесії',
      'Міні-довідник 8 Країв, богів та рас + повний лор',
      '31 преген персонажа із 8 фракцій',
      'Довідник на 93 таланти та 75 див',
    ],
    coverImage: '/media/images/home_02.png',
    theme: 'amber',
    subtabs: [
      { id: 'rules', label: 'Правила системи' },
      { id: 'cheatsheet', label: 'Шпаргалка сесії' },
      { id: 'lore', label: 'Лор світу' },
      { id: 'pregens', label: 'Прегени (31)' },
      { id: 'talents', label: 'Таланти та дива' },
    ],
  },
  {
    id: 'blades',
    route: '/blades',
    navLabel: 'Клинки в пітьмі',
    title: 'Клинки в пітьмі (Blades in the Dark)',
    tagline: 'Похмурий індустріальний нуар у Доскволі',
    description:
      'Настільна рольова гра про зухвалу банду негідників, пограбування, інтриги та боротьбу за владу у місті вічної ночі.',
    highlights: [
      'Довідник по світу Доскволу та фракціях',
      'Ключові механіки: флешбеки, позиція та ефект',
      'Огляд 6 типів команд та районів міста',
      '7 україномовних буклетів персонажів у PDF',
    ],
    coverImage: null,
    theme: 'crimson',
  },
  {
    id: 'morkborg',
    route: '/morkborg',
    navLabel: 'MÖRK BORG',
    title: 'MÖRK BORG',
    tagline: 'Дум-метал темне фентезі про кінець світу',
    description:
      'Окультна OSR-гра з мінімумом правил і максимальною смертністю: прокляті землі, 7 Мізерій перед Апокаліпсисом та миттєве створення волоцюг.',
    highlights: [
      'Огляд Вмираючих Земель та інтерактивний календар 7 Мізерій',
      'Основи механіки d20 ± модифікатор проти DR12',
      'Інтегрований генератор персонажів Scvmbirther UA (11 класів)',
      'Інструментарій Майстра: d66-поява, скарби, пастки та кубики',
    ],
    coverImage: morkBorgCoverImg,
    theme: 'morkborg',
  },
  {
    id: 'vtm',
    route: '/vtm',
    navLabel: 'Вампіри: Маскарад',
    title: 'Вампіри: Маскарад (VtM 5e)',
    tagline: 'Особистісний і політичний жах у Світі Пітьми',
    description:
      'Гра 5-ї редакції про безсмертних Кревних у сучасних мегаполісах: війна сект, Шість Традицій, Голод і щонічна боротьба зі Звіром.',
    highlights: [
      'Огляд Світу Пітьми, сект, Шести Традицій і 9 родоводів Кревних',
      'Механіка «Системи Оповідача»: набори к10, Голод, Примуси та Резонанс',
      'Інтерактивний симулятор кидків VtM 5e і звірок Збурення',
      '10 Типів хижака, котерії та секція для майбутнього генератора персонажів',
    ],
    coverImage: null,
    theme: 'vtm',
  },
];

export const TOP_NAV_SECTIONS: { id: TopSectionId; route: string; label: string }[] = [
  { id: 'start', route: '/', label: 'Стартова · НРІ' },
  ...SYSTEMS_REGISTRY.map((sys) => ({
    id: sys.id,
    route: sys.route,
    label: sys.navLabel,
  })),
];

export function resolveSectionRoute(rawPath: string): ParsedRoute {
  const decoded = decodeURIComponent(rawPath || '').toLowerCase().replace(/^#/, '');

  // Vampire: The Masquerade 5e
  if (
    decoded.includes('/vtm') ||
    decoded.includes('vtm') ||
    decoded.includes('vampire') ||
    decoded.includes('вампір') ||
    decoded.includes('маскарад')
  ) {
    return { section: 'vtm' };
  }

  // MÖRK BORG
  if (
    decoded.includes('/morkborg') ||
    decoded.includes('morkborg') ||
    decoded.includes('mörk') ||
    decoded.includes('морк')
  ) {
    return { section: 'morkborg' };
  }

  // Blades in the Dark
  if (decoded.includes('клинки') || decoded.includes('/blades')) {
    return { section: 'blades' };
  }

  // Age of Sigmar: Soulbound (including legacy sub-routes)
  if (decoded.includes('/aos')) {
    if (decoded.includes('/cheatsheet') || decoded.includes('шпаргалка')) {
      return { section: 'aos', subtab: 'cheatsheet' };
    }
    if (decoded.includes('/lore')) return { section: 'aos', subtab: 'lore' };
    if (decoded.includes('/pregens')) return { section: 'aos', subtab: 'pregens' };
    if (decoded.includes('/talents')) return { section: 'aos', subtab: 'talents' };
    return { section: 'aos', subtab: 'rules' };
  }
  if (decoded.includes('/cheatsheet') || decoded.includes('шпаргалка')) {
    return { section: 'aos', subtab: 'cheatsheet' };
  }
  if (decoded.includes('лорна') || decoded.includes('/lore')) {
    return { section: 'aos', subtab: 'lore' };
  }
  if (decoded.includes('прегени') || decoded.includes('/pregens')) {
    return { section: 'aos', subtab: 'pregens' };
  }
  if (decoded.includes('таланти') || decoded.includes('/talents')) {
    return { section: 'aos', subtab: 'talents' };
  }
  if (decoded.includes('як-грати') || decoded.includes('/how-to-play')) {
    return { section: 'aos', subtab: 'rules' };
  }

  return { section: 'start' };
}

export function buildHashUrl(section: TopSectionId, subtab?: string): string {
  if (section === 'start') return '#/';
  if (section === 'aos') {
    return subtab && subtab !== 'rules' ? `#/aos/${subtab}` : '#/aos';
  }
  return `#/${section}`;
}

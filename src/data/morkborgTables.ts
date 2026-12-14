import {
  ArmorItem,
  CarryingContainer,
  CharacterClassId,
  ScrollItem,
  WeaponItem,
} from '../types/morkborg';

export interface ClassDefinition {
  id: CharacterClassId;
  nameUk: string;
  hpDie: number;
  omenDie: number;
  silverFormula: { count: number; sides: number; multiplier: number };
  maxWeaponDie: number;
  maxArmorDie: number;
  abilityDice: {
    strength: { count: number; offset: number };
    agility: { count: number; offset: number };
    presence: { count: number; offset: number };
    toughness: { count: number; offset: number };
  };
  classAbilityName: string;
  classAbilityDescription: string;
  origins: string[];
  starterFeatures: { name: string; description: string }[];
  startsWithScroll?: 'unclean' | 'sacred' | 'either';
}

export const MORKBORG_NAMES: string[] = [
  'Арґні',
  'Берґ',
  'Вілґо',
  'Ґорм',
  'Дорґ',
  'Єнґа',
  'Зарк',
  'Ільда',
  'Йот',
  'Карґ',
  'Квелл',
  'Клоґ',
  'Лейф',
  'Літ',
  'Мальґ',
  'Морґа',
  'Нірґ',
  'Нок',
  'Оґґ',
  'Орла',
  'Плінґ',
  'Раґн',
  'Ротґар',
  'Сварт',
  'Сіґґа',
  'Скорп',
  'Торґ',
  'Ульф',
  'Фенґ',
  'Фоґ',
  'Харґ',
  'Хельґа',
  'Ціґґ',
  'Шарк',
  'Ельд',
  'Яґо',
];

export const UNCLEAN_SCROLLS: ScrollItem[] = [
  {
    name: 'Пальми, що вкриті очима',
    type: 'Нечистий',
    effect: 'Істота стає невидимою на d6 раундів або доки не завдасть шкоди.',
  },
  {
    name: 'Язик Еріс',
    type: 'Нечистий',
    effect: 'Ціль у межах зору спантеличена та беззахисна протягом 10 хвилин.',
  },
  {
    name: 'Тевтронічний погляд',
    type: 'Нечистий',
    effect: 'Проникає крізь стіни та темряву; виявляє приховані пастки і таємниці.',
  },
  {
    name: 'Дев’ять фіолетових знаків',
    type: 'Нечистий',
    effect: 'Створює d2 примарних слуг, які б’ються на вашому боці d4 раунди.',
  },
  {
    name: 'Меццо-тинто смерті',
    type: 'Нечистий',
    effect: 'Усі істоти у радіусі 15 футів отримують d6 шкоди від кислотного попелу.',
  },
  {
    name: 'Крик ненародженого',
    type: 'Нечистий',
    effect: 'Вороги мусять пройти тест Моралі або тікати в жаху.',
  },
  {
    name: 'Психічне розщеплення',
    type: 'Нечистий',
    effect: 'Обрана ціль зазнає d10 психічної шкоди; ігнорує звичайну броню.',
  },
  {
    name: 'Корозія тіла',
    type: 'Нечистий',
    effect: 'Метал у руках супротивника іржавіє та розсипається в пил.',
  },
  {
    name: 'Танець мертвих кісток',
    type: 'Нечистий',
    effect: 'Піднімає d4 скелетів із найближчих решток на одну годину.',
  },
  {
    name: 'Прокляття чорної слини',
    type: 'Нечистий',
    effect: 'Ціль отруєна: втрачає d4 HP щораунду, доки не пройде тест Витривалості DR14.',
  },
];

export const SACRED_SCROLLS: ScrollItem[] = [
  {
    name: 'Милосердя вмираючого',
    type: 'Священний',
    effect: 'Зцілює d6+1 HP одній живій істоті або стабілізує Зламаного.',
  },
  {
    name: 'Прокляття святого Вальдра',
    type: 'Священний',
    effect: 'Сліпуче світло засліплює нежить і демонів на d4 раунди.',
  },
  {
    name: 'Слова захисту',
    type: 'Священний',
    effect: 'Тимчасова аура знижує всю отриману шкоду на -d4 протягом бою.',
  },
  {
    name: 'Очищення крові',
    type: 'Священний',
    effect: 'Знімає отруту, хворобу чи магічну інфекцію з однієї цілі.',
  },
  {
    name: 'Відлуння Першого Дзвону',
    type: 'Священний',
    effect: 'Приголомшує всіх ворогів навколо; наступні атаки проти них мають DR10.',
  },
  {
    name: 'Покаяння плоті',
    type: 'Священний',
    effect: 'Передає до 4 HP від заклинателя іншому союзнику, подвоюючи зцілення.',
  },
  {
    name: 'Щит Базиліска',
    type: 'Священний',
    effect: 'Відбиває одну ворожу магічну атаку назад у нападника.',
  },
  {
    name: 'Світло згаслого сонця',
    type: 'Священний',
    effect: 'Освітлює найтемнішу безодню на 1 годину; нежить отримує d4 шкоди на хід.',
  },
  {
    name: 'Вигнання скверни',
    type: 'Священний',
    effect: 'Змушує духів і потойбічних потвор відступити на 30 футів.',
  },
  {
    name: 'Остання сповідь',
    type: 'Священний',
    effect: 'Мертве тіло правдиво відповідає на 3 коротких запитання.',
  },
];

export const WEAPONS_TABLE: WeaponItem[] = [
  { name: 'Стегнова кістка', damage: 'd4', description: 'Імпровізована важка дубина.', slots: 1 },
  { name: 'Посох', damage: 'd4', description: 'Дерев’яна палиця мандрівника.', slots: 1 },
  { name: 'Короткий меч', damage: 'd4', description: 'Пощерблене лезо для ближнього бою.', slots: 1 },
  { name: 'Кинджал', damage: 'd4', description: 'Іржавий ніж; легко приховати.', slots: 1 },
  { name: 'Бойовий молот', damage: 'd6', description: 'Пробиває легку броню.', slots: 1 },
  { name: 'Довгий меч', damage: 'd8', description: 'Класичний клинок найманця.', slots: 1 },
  { name: 'Булава з шипами', damage: 'd6', description: 'Важка залізна головня.', slots: 1 },
  { name: 'Фланк (лук)', damage: 'd6', description: 'Далекобійний лук + d10+Свідомість стріл.', slots: 2 },
  { name: 'Ціп (ланцюговий)', damage: 'd8', description: 'Ігнорує щити; крит на 19-20 або ризик самопоранення.', slots: 1 },
  { name: 'Дворучний меч (Цвайхандер)', damage: 'd10', description: 'Потребує обох рук; жахлива сила.', slots: 2 },
];

export const ARMORS_TABLE: ArmorItem[] = [
  { name: 'Без броні', armorValue: '0', description: 'Лише лахміття та шрами.', slots: 0 },
  { name: 'Хутряна / Шкіряна броня', armorValue: '-d2', description: 'Легкий захист без штрафів.', slots: 1 },
  { name: 'Кольчуга', armorValue: '-d4', description: 'Середня броня: +2 DR на тести Спритності.', slots: 2 },
  { name: 'Латний обладунок', armorValue: '-d6', description: 'Важка броня: +4 DR на тести Спритності, +2 DR на Захист.', slots: 3 },
];

export const CONTAINERS_TABLE: CarryingContainer[] = [
  { name: 'Заплічний мішок', capacityBonus: 0 },
  { name: 'Подертий рюкзак', capacityBonus: 3 },
  { name: 'Шкіряний саквояж', capacityBonus: 2 },
  { name: 'В’ючний осел (живий ледве)', capacityBonus: 8 },
  { name: 'Дерев’яна тачка', capacityBonus: 6 },
  { name: 'Скриня на ланцюгах', capacityBonus: 4 },
];

export const GEAR_TABLE_A: { name: string; description: string; slots: number }[] = [
  { name: 'Мотузка (30 футів)', description: 'Міцна конопляна мотузка з вузлами.', slots: 1 },
  { name: 'Смолоскипи (d4 шт.)', description: 'Горять по 1 годині кожен.', slots: 1 },
  { name: 'Ліхтар з олією', description: 'Горить 6 годин на флязі олії.', slots: 1 },
  { name: 'Магнієвий факел', description: 'Сліпуче світло на 10 хвилин.', slots: 1 },
  { name: 'Водна бурдюга', description: 'Смердюча, але придатна вода.', slots: 1 },
  { name: 'Звичайні кайдани', description: 'Іржаві залізні наручники.', slots: 1 },
  { name: 'Котяча лапа-кішка (гак)', description: 'Для штурму стін або підземель.', slots: 1 },
  { name: 'Маленький небезпечний пес', description: 'HP d4+2, укус d4; шалений і вірний.', slots: 0 },
  { name: 'Мавпа-злодійка', description: 'Ігнорує накази, але краде блискуче.', slots: 0 },
  { name: 'Еліксир життя (1 доза)', description: 'Відновлює d6 HP та знімає інфекцію.', slots: 1 },
  { name: 'Важка кувалда', description: 'Для ламання дверей та замків.', slots: 2 },
  { name: 'Драбина (10 футів)', description: 'Хитка, але витримає одного волоцюгу.', slots: 2 },
];

export const GEAR_TABLE_B: { name: string; description: string; slots: number }[] = [
  { name: 'Відмички злодія', description: 'Для відкривання замків (DR12 Спритність).', slots: 1 },
  { name: 'Набір для ремонту', description: 'Кліщі, цвяхи, дріт.', slots: 1 },
  { name: 'Бомба з чорного пороху', description: 'Шкода d10 по площі; може здетонувати завчасно.', slots: 1 },
  { name: 'Сіль (мішечок)', description: 'Відлякує дрібних духів і маскує сморід.', slots: 1 },
  { name: 'Металеве дзеркальце', description: 'Дозволяє дивитися за ріг.', slots: 1 },
  { name: 'Кальтропи (шипи)', description: 'Зупиняють переслідувачів; шкода d4.', slots: 1 },
  { name: 'Фальшиві кістки для гри', description: 'Приносять срібло в тавернах, доки не спіймають.', slots: 1 },
  { name: 'Пацюк-розвідник у клітці', description: 'Перевіряє повітря на отруйні гази.', slots: 1 },
  { name: 'Пляшка найгіршого шнапсу', description: 'Або зігріє, або підпалить.', slots: 1 },
  { name: 'Голковий набір лікаря', description: '+1 до кидка стабілізації або зшивання ран.', slots: 1 },
  { name: 'Залізний лом', description: 'Бонус при виламуванні скринь.', slots: 1 },
  { name: 'Потертий молитовник', description: 'Захищає папір і привертає увагу інквізиції.', slots: 1 },
];

export const TERRIBLE_TRAITS: string[] = [
  'Вічно тремтячі руки',
  'Запах гнилої риби та сірки',
  'Нервовий сміх у найгірший момент',
  'Одне око біле й дивиться всередину черепа',
  'Клептоманія на дрібні мідяки',
  'Говорить про себе виключно у третій особі',
  'Постійна параноя щодо ворон',
  'Ненавидить будь-яке відкрите небо',
  'Зуби підпиляні у гострі трикутники',
  'Хронічний хрипкий кашель із кров’ю',
  'Надмірно ввічливий навіть до вбивць',
  'Колекціонує відрізані вуха чи нігті',
  'Бурмоче молитви невідомою мертвою мовою',
  'Ніколи не спить із заплющеними очима',
  'Вірить, що вже помер кілька років тому',
  'Боїться власної тіні при світлі смолоскипа',
  'Шкіра вкрита ритуальними опіками',
  'Постійно шукає отруту у власній їжі',
  'Непереборне бажання лічити сходинки',
  'Хвороблива пристрасть до сирого м’яса',
];

export const BROKEN_BODIES: string[] = [
  'Кульгає на праву ногу після тортур',
  'Немає двох пальців на провідній руці',
  'Обличчя понівечене старим опіком кислотою',
  'У ребрах застряг обламок іржавої стріли',
  'Втрачене ліве вухо та шмат щелепи',
  'Кривий хребет змушує ходити згорбленим',
];

export const BAD_HABITS: string[] = [
  'П’є воду з калюж',
  'Гризе нігті до крові',
  'Засинає на варті',
  'Хреститься перед кожним вбивством',
  'Лається на священні символи',
  'Краде черевики у мертвих',
  'Жує коріння, від якого чорніють ясна',
  'Розмовляє зі своєю зброєю',
  'Плює у колодязі на удачу',
  'Записує імена всіх, хто на нього косо глянув',
  'Перевіряє кожен труп, чи той справді мертвий',
  'Забирає свічки з могил',
  'Співає похоронні псалми пошепки',
  'Кидає монетку перед кожним рішенням',
  'Дряпає стіни кігтями уві сні',
  'Нюхає попіл згарищ',
  'Носить із собою камінь, який вважає братом',
  'Віддає останній сухар щурам',
  'Сміється, коли бачить чужу кров',
  'Викидає карту одразу після того, як її вивчив',
];

export const TROUBLING_TALES: string[] = [
  'Втік із в’язниці Ґріфта за ніч до страти',
  'З’їв останню собаку своєї роти під час облоги',
  'Спалив храм у Галґенбеґу через програні в кості штани',
  'Прокинувся в братській могилі без жодного спогаду',
  'Отруїв власного пана, але той досі приходить у снах',
  'Вкрав срібний зуб у верховного інквізитора',
  'Єдиний, хто повернувся з лісу Саркош при здоровому глузді (майже)',
  'Продав душу за буханець цвілого хліба під час голоду',
  'Бачив, як Двоглавий Василіск пророкував його ім’я',
  'Був катом, поки не впізнав на пласі власну матір',
  'Знайшов карту скарбів, але прочитав її догори дриґом',
  'Вижив після падіння в колодязь Долини Нещасних Мерців',
];

export const CLASSES_DATA: Record<CharacterClassId, ClassDefinition> = {
  fanged_deserter: {
    id: 'fanged_deserter',
    nameUk: 'Ікластий Дезертир',
    hpDie: 10,
    omenDie: 2,
    silverFormula: { count: 2, sides: 6, multiplier: 10 },
    maxWeaponDie: 10,
    maxArmorDie: 4,
    abilityDice: {
      strength: { count: 3, offset: 2 },
      agility: { count: 3, offset: -1 },
      presence: { count: 3, offset: -1 },
      toughness: { count: 3, offset: 0 },
    },
    classAbilityName: 'Ікласта паща',
    classAbilityDescription: 'Ви можете кусати в ближньому бою (атака DR10, шкода d6). Не може користуватися сувоями.',
    origins: [
      'Втік із кривавого полку Керґуса',
      'Колишній гладіатор підземель Ґріфта',
      'Десять років у найманцях Долини Мерців',
    ],
    starterFeatures: [
      {
        name: 'Брудне лахміття дезертира',
        description: 'Усі вороги мають +1 до кидка моралі, але переслідувачі впізнають ваш шеврон.',
      },
      {
        name: 'Смердюча гнила шкура',
        description: 'Навіть здичавілі собаки не хочуть кусати вас першими.',
      },
      {
        name: 'Закривавлений шолом капрала',
        description: 'Можна пожертвувати шоломом, щоб повністю поглинути одну критичну атаку.',
      },
    ],
  },
  gutterborn_scum: {
    id: 'gutterborn_scum',
    nameUk: 'Виродок Ринви',
    hpDie: 6,
    omenDie: 2,
    silverFormula: { count: 1, sides: 6, multiplier: 10 },
    maxWeaponDie: 6,
    maxArmorDie: 2,
    abilityDice: {
      strength: { count: 3, offset: -2 },
      agility: { count: 3, offset: 2 },
      presence: { count: 3, offset: 0 },
      toughness: { count: 3, offset: 0 },
    },
    classAbilityName: 'Тіньовий виживач',
    classAbilityDescription: 'Усі тести на крадіжку, скритність та ухилення мають знижену складність (DR10).',
    origins: [
      'Виріс у каналізації під Галґенбеґом',
      'Колишній розкрадач могил і чумних ям',
      'Шпигун злодійської гільдії Шлезвіга',
    ],
    starterFeatures: [
      {
        name: 'Пальці-кліщі',
        description: 'Сховані ножі завжди при вас — їх не знайдуть при поверхневому обшуку.',
      },
      {
        name: 'Чорна отрута в порожньому іклі',
        description: 'Вистачить на 3 нанесення: ціль отримує додаткові d4 шкоди (DR12 Витривалість).',
      },
      {
        name: 'Щуряча інтуїція',
        description: 'Складність виявлення пасток та засідок знижено на -2 DR.',
      },
    ],
  },
  esoteric_hermit: {
    id: 'esoteric_hermit',
    nameUk: 'Езотеричний Відлюдник',
    hpDie: 4,
    omenDie: 4,
    silverFormula: { count: 1, sides: 6, multiplier: 10 },
    maxWeaponDie: 4,
    maxArmorDie: 2,
    abilityDice: {
      strength: { count: 3, offset: -2 },
      agility: { count: 3, offset: 0 },
      presence: { count: 3, offset: 2 },
      toughness: { count: 3, offset: 0 },
    },
    classAbilityName: 'Шепіт Порожнечі',
    classAbilityDescription: 'Ви починаєте гру з випадковим сувоєм. Тести магії на -2 DR легші.',
    origins: [
      'Провів 20 років у печерах під Саркошем',
      'Вигнанець із вежі астрологів',
      'Останній хранитель заборонених сувоїв',
    ],
    startsWithScroll: 'either',
    starterFeatures: [
      {
        name: 'Камінь віщого шепоту',
        description: 'Раз на день відповідає на просте питання про небезпеку попереду.',
      },
      {
        name: 'Астрологічний маятник',
        description: 'Натякає, наскільки близько сьома Мізерія.',
      },
      {
        name: 'Маска з кори мертвого дуба',
        description: 'Дикі звірі впізнають у вас духа лісу й не нападають без провокації.',
      },
    ],
  },
  wretched_royalty: {
    id: 'wretched_royalty',
    nameUk: 'Жалюгідна Знать',
    hpDie: 6,
    omenDie: 2,
    silverFormula: { count: 4, sides: 6, multiplier: 10 },
    maxWeaponDie: 8,
    maxArmorDie: 3,
    abilityDice: {
      strength: { count: 3, offset: 0 },
      agility: { count: 3, offset: 0 },
      presence: { count: 3, offset: 0 },
      toughness: { count: 3, offset: 0 },
    },
    classAbilityName: 'Кров занепалих династій',
    classAbilityDescription: 'Володієте давнім гербом та двома королівськими привілеями або прокльонами.',
    origins: [
      'Останній спадкоємець спаленого замку',
      'Повалений принц із Керґуса',
      'Позашлюбний нащадок короля Фатума',
    ],
    starterFeatures: [
      {
        name: 'Меч занепалого роду',
        description: 'Добре збалансований; шкода +1 проти ворогів шляхетної крові.',
      },
      {
        name: 'Перстень з отруйною печаткою',
        description: 'Ще відкриває деякі стародавні гробниці та підвали аристократів.',
      },
      {
        name: 'Хворобливий лакей (або привид)',
        description: 'Носить смолоскип і тремтить від кожного звуку, має 3 HP.',
      },
    ],
  },
  heretical_priest: {
    id: 'heretical_priest',
    nameUk: 'Священник-Єретик',
    hpDie: 8,
    omenDie: 4,
    silverFormula: { count: 3, sides: 6, multiplier: 10 },
    maxWeaponDie: 8,
    maxArmorDie: 4,
    abilityDice: {
      strength: { count: 3, offset: 0 },
      agility: { count: 3, offset: 0 },
      presence: { count: 3, offset: 2 },
      toughness: { count: 3, offset: -2 },
    },
    classAbilityName: 'Анафема',
    classAbilityDescription: 'Можете використовувати священні та нечисті сувої навіть у легкій або середній броні.',
    origins: [
      'Відлучений від собору Двоглавого Василіска',
      'Проповідник кінця світу з берегів Веленда',
      'Втік із монастиря після кривавої ночі',
    ],
    startsWithScroll: 'sacred',
    starterFeatures: [
      {
        name: 'Священна булава-кадильниця',
        description: 'Завдає d6 шкоди +1 проти нежиті, випромінює густий чорний ладан.',
      },
      {
        name: 'Сувій Перевернутої Молитви',
        description: 'Може один раз перетворити критичну невдачу на звичайний промах.',
      },
      {
        name: 'Антиблагословення',
        description: 'Раз на день проклинає ворога: його атаки мають +2 DR.',
      },
    ],
  },
  occult_herbmaster: {
    id: 'occult_herbmaster',
    nameUk: 'Окультний Травник',
    hpDie: 6,
    omenDie: 2,
    silverFormula: { count: 2, sides: 6, multiplier: 10 },
    maxWeaponDie: 6,
    maxArmorDie: 2,
    abilityDice: {
      strength: { count: 3, offset: -2 },
      agility: { count: 3, offset: 0 },
      presence: { count: 3, offset: 0 },
      toughness: { count: 3, offset: 2 },
    },
    classAbilityName: 'Переносне вариво',
    classAbilityDescription: 'Щодня готуєте d4 дози випадкових відварів (зцілення, отрута, шаленство або параліч).',
    origins: [
      'Збирав трупні гриби на околицях Саркоша',
      'Учень спаленого алхіміка',
      'Постачальник зілля для підземних борделів',
    ],
    starterFeatures: [
      {
        name: 'Червона настоянка регенерації',
        description: 'Дві дози: кожна відновлює d6 HP та знімає біль.',
      },
      {
        name: 'Сумка з отруйними спорами',
        description: 'Засліплює та душиить ціль на d4 раунди (тест Витривалості DR12).',
      },
      {
        name: 'Кинджал-серп для зрізання коренів',
        description: 'Шкода d4; дозволяє добувати алхімічні компоненти з чудовиськ.',
      },
    ],
  },
  dead_gods_prophet: {
    id: 'dead_gods_prophet',
    nameUk: 'Пророк Мертвого Бога',
    hpDie: 6,
    omenDie: 4,
    silverFormula: { count: 2, sides: 6, multiplier: 10 },
    maxWeaponDie: 6,
    maxArmorDie: 2,
    abilityDice: {
      strength: { count: 3, offset: 0 },
      agility: { count: 3, offset: -1 },
      presence: { count: 3, offset: 2 },
      toughness: { count: 3, offset: -1 },
    },
    classAbilityName: 'Голос із Попілу',
    classAbilityDescription: 'Отримуєте видіння від давно забутого божества, що вимагає жертв.',
    origins: [
      'Прокинувся в руїнах храму, чиє ім’я стерте',
      'Народжений під час затемнення в Саркоші',
      'Єдиний слухач дзвону під землею',
    ],
    startsWithScroll: 'unclean',
    starterFeatures: [
      {
        name: 'Скрижаль Попілу',
        description: 'Раз на день поглинає магічний ефект і повертає 1 Знак.',
      },
      {
        name: 'Клеймо Мертвого Бога',
        description: 'Дає бонус +2 до тестів залякування фанатиків і сектантів.',
      },
      {
        name: 'Жертовний ніж із кістки',
        description: 'Додає +2 шкоди при вбивстві знерухомленої цілі.',
      },
    ],
  },
  sacrilegious_songbird: {
    id: 'sacrilegious_songbird',
    nameUk: 'Блюзнірський Співак',
    hpDie: 6,
    omenDie: 3,
    silverFormula: { count: 2, sides: 6, multiplier: 10 },
    maxWeaponDie: 6,
    maxArmorDie: 2,
    abilityDice: {
      strength: { count: 3, offset: -1 },
      agility: { count: 3, offset: 1 },
      presence: { count: 3, offset: 2 },
      toughness: { count: 3, offset: -2 },
    },
    classAbilityName: 'Реквієм приречених',
    classAbilityDescription: 'Ваш спів перетворює відчай на зброю: союзники раз за бій отримують -2 DR до атаки.',
    origins: [
      'Колишній півчий кафедрального хору Галґенбеґа',
      'Мандрівний бард, що оспівує чуму',
      'Втік із цирку страчених',
    ],
    starterFeatures: [
      {
        name: 'Лютня з ребер самогубці',
        description: 'Акорд змушує ворогів пройти тест Моралі DR12 або вагатися 1 раунд.',
      },
      {
        name: 'Кістяна флейта потойбіччя',
        description: 'Притягує або відлякує блукаючих духів у радіусі 30 футів.',
      },
      {
        name: 'Бубен із висушеної шкіри',
        description: 'Заглушує звуки бою чи кроків для союзників.',
      },
    ],
  },
  pale_one: {
    id: 'pale_one',
    nameUk: 'Блідий',
    hpDie: 8,
    omenDie: 3,
    silverFormula: { count: 1, sides: 6, multiplier: 10 },
    maxWeaponDie: 8,
    maxArmorDie: 3,
    abilityDice: {
      strength: { count: 3, offset: 0 },
      agility: { count: 3, offset: -1 },
      presence: { count: 3, offset: 1 },
      toughness: { count: 3, offset: 1 },
    },
    classAbilityName: 'Холодна кров безодні',
    classAbilityDescription: 'Нечутливі до холоду та звичайних хвороб; бачите в суцільній темряві.',
    origins: [
      'Виринув із замерзлих фіордів півночі',
      'Покинув власну могилу в Долині Мерців',
      'Вцілілий після ритуалу Безіменних Писань',
    ],
    starterFeatures: [
      {
        name: 'Погляд крижаної безодні',
        description: 'Паралізує переляканих ворогів на 1 раунд (DR12 Свідомість).',
      },
      {
        name: 'Шкіра мов мармур',
        description: 'Природний захист -1 від кожної отриманої атаки без броні.',
      },
      {
        name: 'Срібна голка в серці',
        description: 'Перший удар, що мав убити вас, залишає з 1 HP.',
      },
    ],
  },
  cursed_skinwalker: {
    id: 'cursed_skinwalker',
    nameUk: 'Проклятий Перевертень',
    hpDie: 8,
    omenDie: 2,
    silverFormula: { count: 1, sides: 6, multiplier: 10 },
    maxWeaponDie: 6,
    maxArmorDie: 2,
    abilityDice: {
      strength: { count: 3, offset: 2 },
      agility: { count: 3, offset: 1 },
      presence: { count: 3, offset: -2 },
      toughness: { count: 3, offset: 1 },
    },
    classAbilityName: 'Звірина подоба',
    classAbilityDescription: 'Можете набувати форми звіра (кігті d6, ухилення DR10), але ризикуєте не повернутися людиною.',
    origins: [
      'Проклятий відьмою з околиць Саркоша',
      'Нащадок давнього звір-культу Керґуса',
      'Укушений пекельним гончаком у катакомбах',
    ],
    starterFeatures: [
      {
        name: 'Подоба Чорного Вовка',
        description: 'У звіриній подобі подвійна швидкість пересування та гострий нюх.',
      },
      {
        name: 'Подоба Крука-Падальщика',
        description: 'Здатність ковзати з висоти та бачити слабкі місця ворогів.',
      },
      {
        name: 'Подоба Сірого Вепра',
        description: 'Додаткові +2 HP та шалений таран у першому раунді бою.',
      },
    ],
  },
  forlorn_philosopher: {
    id: 'forlorn_philosopher',
    nameUk: 'Зневірений Філософ',
    hpDie: 4,
    omenDie: 4,
    silverFormula: { count: 3, sides: 6, multiplier: 10 },
    maxWeaponDie: 4,
    maxArmorDie: 2,
    abilityDice: {
      strength: { count: 3, offset: -2 },
      agility: { count: 3, offset: -1 },
      presence: { count: 3, offset: 3 },
      toughness: { count: 3, offset: 0 },
    },
    classAbilityName: 'Цинічний аналіз',
    classAbilityDescription: 'Перед боєм можете назвати слабкість ворога: перша атака союзника має -4 DR.',
    origins: [
      'Викладач спаленої академії Ґріфта',
      'Автор трактату про марність буття',
      'Колишній радник божевільного герцога',
    ],
    startsWithScroll: 'either',
    starterFeatures: [
      {
        name: 'Трактат про неминучу смерть',
        description: 'Містить зашифровані формули; +2 до тестів знань і розшифрування.',
      },
      {
        name: 'Маятник абсурду',
        description: 'Дає змогу перекинути один провалений тест Свідомості на день.',
      },
      {
        name: 'Розбиті скельця істини',
        description: 'Дозволяють бачити ілюзії та приховані двері.',
      },
    ],
  },
};

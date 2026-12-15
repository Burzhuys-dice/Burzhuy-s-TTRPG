import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ImageWithFallback } from './SectionRenderer';

interface DieDefinition {
  id: string;
  label: string;
  sides: number;
  range: string;
  usage: string;
}

const POLYHEDRAL_DICE: DieDefinition[] = [
  {
    id: 'd4',
    label: 'd4',
    sides: 4,
    range: '1–4',
    usage: 'Пірамідка. Мала шкода (наприклад, від кинджала) або дрібні випадкові ефекти.',
  },
  {
    id: 'd6',
    label: 'd6',
    sides: 6,
    range: '1–6',
    usage: 'Класичний кубик. Основа багатьох систем пулу кубиків (Soulbound, Клинки в пітьмі).',
  },
  {
    id: 'd8',
    label: 'd8',
    sides: 8,
    range: '1–8',
    usage: 'Восьмигранник. Шкода середньої зброї, лікування або запас здоров’я деяких класів.',
  },
  {
    id: 'd10',
    label: 'd10',
    sides: 10,
    range: '1–10',
    usage: 'Десятигранник. Популярний у похмурих та готичних іграх; пара d10 утворює відсотки.',
  },
  {
    id: 'd12',
    label: 'd12',
    sides: 12,
    range: '1–12',
    usage: 'Дванадцятигранник. Важка дворучна зброя або потужні рідкісні події.',
  },
  {
    id: 'd20',
    label: 'd20',
    sides: 20,
    range: '1–20',
    usage: 'Найвідоміший кубик у НРІ. Перевірки дій та ударів у D&D чи MÖRK BORG.',
  },
  {
    id: 'd100',
    label: 'd100',
    sides: 100,
    range: '1–100',
    usage: 'Кидок на відсотки (два d10: десятки й одиниці). Часто у детективних і горор-іграх.',
  },
];

const SYSTEM_ENGINES = [
  {
    name: 'Системи на d20',
    summary:
      'Для більшості перевірок кидається один двадцятигранний кубик, до результату додається характеристика персонажа і порівнюється зі складністю (наприклад, Dungeons & Dragons, MÖRK BORG).',
  },
  {
    name: 'Пул кубиків (Dice Pool)',
    summary:
      'Ви збираєте жменю однакових кубиків (найчастіше d6 або d10) за своїми навичками й рахуєте, скільки з них показали потрібний результат (наприклад, Soulbound, Клинки в пітьмі).',
  },
  {
    name: 'Системи на відсотках (d100)',
    summary:
      'Уміння героя записані у відсотках (скажімо, «Скритність 65%»). Щоб досягти успіху, на двох десятигранних кубиках потрібно викинути менше або рівно за це число (наприклад, Call of Cthulhu).',
  },
  {
    name: 'Наративні системи',
    summary:
      'Менше фокусуються на математиці й більше — на кінематографічному розвитку історії, де проміжний результат («успіх, але з ускладненням») трапляється частіше за сухе «так/ні» (наприклад, FATE, PbtA).',
  },
];

const FIRST_SESSION_CHECKLIST = [
  {
    title: 'Компанія з 3–5 гравців та 1 Майстра Гри',
    detail: 'Це найкомфортніший розмір групи, щоб кожен устигав діяти й спілкуватися.',
  },
  {
    title: '2–4 години вільного часу',
    detail: 'Достатньо, щоб познайомитися зі світом і пройти одну завершену пригоду (ваншот).',
  },
  {
    title: 'Аркуш персонажа (чарник)',
    detail: 'На першу гру зазвичай беруть готового героя (прегена), щоб одразу грати без підготовки.',
  },
  {
    title: 'Кубики або телефон із дайсролером',
    detail: 'Фізичні кубики приємно тримати в руках, але будь-який онлайн-ролер працює так само добре.',
  },
  {
    title: 'Олівець, нотатник і відкритість до імпровізації',
    detail: 'Занотовувати імена персонажів, зачіпки й смішні моменти за столом.',
  },
];

const BEGINNER_MYTHS = [
  {
    myth: '«Треба спершу прочитати всю книгу правил»',
    reality:
      'Зовсім ні. Для старту достатньо розуміти загальну ідею — Майстер Гри підкаже потрібний кидок прямо під час сцени.',
  },
  {
    myth: '«Потрібно говорити різними голосами й бути актором»',
    reality:
      'Акторство — лише за бажанням. Можна спокійно описувати вчинки від третьої особи: «Мій герой чемно просить пропустити нас».',
  },
  {
    myth: '«У НРІ можна програти через невдалий кидок»',
    reality:
      'Провал на кубику не означає кінець гри. Це поворот сюжету, який підкидає нову халепу й робить історію яскравішою.',
  },
  {
    myth: '«Це зобов’язує ходити на ігри щотижня роками»',
    reality:
      'Можна почати з ваншоту — самостійної пригоди на один вечір, яка має чіткий початок і фінал.',
  },
];

const BEGINNER_GLOSSARY = [
  {
    term: 'Сеттинг (Setting)',
    definition:
      'Вигаданий світ, у якому відбуваються події: його закони, магія, технології, мапа й атмосфера (високе фентезі, кіберпанк, темний нуар тощо).',
  },
  {
    term: 'Ваншот (One-shot)',
    definition:
      'Коротка самостійна пригода на одну ігрову зустріч (зазвичай 3–4 години) із завершеним сюжетом. Ідеальний формат для знайомства з НРІ.',
  },
  {
    term: 'Кампанія (Campaign)',
    definition:
      'Довга історія з багатьох послідовних зустрічей, схожа на серіал, де персонажі ростуть, змінюють світ і пам’ятають наслідки минулих рішень.',
  },
  {
    term: 'Чарник (Character Sheet)',
    definition:
      'Аркуш вашого персонажа: там записані його ім’я, сильні й слабкі сторони, навички, спорядження та особливі вміння.',
  },
  {
    term: 'НІП / NPC',
    definition:
      'Неігровий персонаж (Non-Player Character) — усі герої світу, якими керує Майстер Гри: трактирники, стражники, союзники та лиходії.',
  },
  {
    term: 'Перевірка (Check / Roll)',
    definition:
      'Кидок кубиків у момент, коли результат дії не очевидний і є ризик (перелізти через мур, переконати вартового, ухилитися від пастки).',
  },
  {
    term: 'Нульова сесія (Session 0)',
    definition:
      'Попередня зустріч до початку гри: команда обговорює тон пригоди, створює пов’язаних між собою героїв і домовляється про межі комфорту.',
  },
  {
    term: 'Метагеймінг (Metagaming)',
    definition:
      'Використання персонажем знань, які має сам гравець, але не може мати герой (наприклад, читання підказок чи слабкостей монстра з книги).',
  },
];

const DieGlyph: React.FC<{ sides: number }> = ({ sides }) => {
  switch (sides) {
    case 4:
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8 text-amber-800" aria-hidden="true">
          <polygon
            points="18,4 32,30 4,30"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8 text-amber-800" aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="24"
            height="24"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );
    case 8:
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8 text-amber-800" aria-hidden="true">
          <polygon
            points="18,3 31,18 18,33 5,18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="5" y1="18" x2="31" y2="18" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
        </svg>
      );
    case 10:
    case 100:
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8 text-amber-800" aria-hidden="true">
          <polygon
            points="18,3 31,15 18,33 5,15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <polyline
            points="5,15 18,21 31,15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.55"
          />
        </svg>
      );
    case 12:
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8 text-amber-800" aria-hidden="true">
          <polygon
            points="18,3 32,13 27,30 9,30 4,13"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" className="h-8 w-8 text-amber-800" aria-hidden="true">
          <polygon
            points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <polygon
            points="18,9 26,23 10,23"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.55"
          />
        </svg>
      );
  }
};

export const GeneralTtrpgGuide: React.FC = () => {
  const [sceneOutcome, setSceneOutcome] = useState<'success' | 'fail'>('success');
  const [diceRolls, setDiceRolls] = useState<Record<string, number>>({});

  const rollDie = (die: DieDefinition) => {
    const value = Math.floor(Math.random() * die.sides) + 1;
    setDiceRolls((prev) => ({ ...prev, [die.id]: value }));
  };

  return (
    <div className="space-y-16">
      {/* 01. What is TTRPG */}
      <article className="grid gap-8 md:grid-cols-12 md:items-stretch">
        <div className="md:col-span-5 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100">
          <ImageWithFallback
            src="/media/images/how-to-play_01.jpg"
            alt="Учасники за столом під час настільної рольової гри"
            className="h-full min-h-[240px] w-full object-cover"
          />
        </div>

        <div className="md:col-span-7 flex flex-col justify-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
            01 · Головна ідея
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 text-balance">
            Що таке Настільні Рольові Ігри (НРІ)?
          </h3>
          <p className="text-[15px] sm:text-base leading-relaxed text-stone-700">
            НРІ — це жива спільна історія, яку компанія друзів вигадує прямо за столом (або онлайн).
            Уявіть книгу чи фільм, де кожен учасник бере на себе роль одного з головних героїв і сам
            вирішує, що той скаже, зробить або на що зважиться.
          </p>
          <p className="text-[15px] sm:text-base leading-relaxed text-stone-700">
            В основі будь-якої НРІ лежать три речі: уявний світ (<em>сеттинг</em>), спільна пригода
            та набір правил (<em>механіка</em>), що допомагає чесно вирішити, чи вдався ризикований
            вчинок. Тут немає переможців і переможених — усі грають в одній команді заради яскравої
            історії.
          </p>
          <p className="text-[15px] sm:text-base leading-relaxed text-stone-600">
            Найчастіше НРІ називають «театром уяви»: на столі можуть лежати мапи, фігурки чи картки,
            та головні події розгортаються у розмові й вашій уяві.
          </p>
        </div>
      </article>

      {/* 02. Roles: Player vs GM */}
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
            02 · Ролі за столом
          </p>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
            Хто такий Гравець, а хто Майстер Гри?
          </h3>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
            <div className="h-52 w-full overflow-hidden border-b border-stone-200 bg-stone-100">
              <ImageWithFallback
                src="/media/images/how-to-play_04.png"
                alt="Ілюстрація ролі гравця в НРІ"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 space-y-2.5">
              <h4 className="font-display text-xl font-bold text-stone-900">Гравець</h4>
              <p className="text-[15px] leading-relaxed text-stone-700">
                Кожен гравець створює одного власного персонажа — своє альтер еґо у вигаданому
                світі. Ви описуєте, що герой говорить, думає та робить, приймаєте рішення у складних
                ситуаціях і кидаєте кубики, коли дія потребує перевірки.
              </p>
            </div>
          </article>

          <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
            <div className="h-52 w-full overflow-hidden border-b border-stone-200 bg-stone-100">
              <ImageWithFallback
                src="/media/images/how-to-play_05.png"
                alt="Ілюстрація ролі Майстра Гри"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 space-y-2.5">
              <h4 className="font-display text-xl font-bold text-stone-900">Майстер Гри (МГ)</h4>
              <p className="text-[15px] leading-relaxed text-stone-700">
                Ведучий, режисер і арбітр. МГ описує світ довкола героїв, озвучує всіх зустрічних
                персонажів (союзників, торговців, ворогів), підкидає випробування, стежить за
                правилами й визначає, як світ реагує на вчинки команди.
              </p>
            </div>
          </article>
        </div>

        <div className="rounded-xl border border-stone-200 bg-[#F5F1E9] px-5 py-4 text-sm sm:text-[15px] leading-relaxed text-stone-700">
          <strong className="font-semibold text-stone-900">Важливо: </strong>
          у НРІ гравці — не пасивні глядачі готового сценарію. Ви можете шукати нестандартні обхідні
          шляхи, домовлятися замість бійки й «сходити з підготовлених рейок». Саме у спільному
          діалозі та імпровізації народжуються найцікавіші повороти сюжету.
        </div>
      </div>

      {/* 03. Step-by-step Scene Example */}
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
              03 · Приклад живої сцени
            </p>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
              Як насправді проходить один хід розмови?
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm text-stone-600">
              Уся гра складається з простого циклу: опис ситуації → намір героя → перевірка (якщо є
              ризик) → новий поворот історії.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 self-start rounded-lg border border-stone-200 bg-[#F5F1E9] p-1"
            role="group"
            aria-label="Варіант результату кидка"
          >
            <button
              type="button"
              onClick={() => setSceneOutcome('success')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                sceneOutcome === 'success'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Якщо успіх
            </button>
            <button
              type="button"
              onClick={() => setSceneOutcome('fail')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                sceneOutcome === 'fail'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Якщо провал
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-stone-200 bg-white p-5 space-y-2">
            <p className="font-mono text-xs font-semibold tabular-nums text-amber-800">
              01 · МГ описує сцену
            </p>
            <p className="text-sm leading-relaxed text-stone-700">
              «Перед вами старий підвісний міст над ущелиною. Дошки прогнили, а позаду вже чути
              крики переслідувачів».
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-5 space-y-2">
            <p className="font-mono text-xs font-semibold tabular-nums text-amber-800">
              02 · Гравець заявляє дію
            </p>
            <p className="text-sm leading-relaxed text-stone-700">
              «Я обв’язуюся мотузкою і швидко перебігаю міст першим, щоб на тому боці закріпити її
              для решти команди».
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-5 space-y-2">
            <p className="font-mono text-xs font-semibold tabular-nums text-amber-800">
              03 · МГ просить кидок
            </p>
            <p className="text-sm leading-relaxed text-stone-700">
              «Тут є ризик оступитися! Зроби перевірку Спритності: кидай{' '}
              <span className="font-mono font-semibold text-stone-900">d20 + 2</span>. Потрібно{' '}
              <span className="font-mono font-semibold tabular-nums text-stone-900">12</span> або
              більше».
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-[#F5F1E9] p-5 space-y-2">
            <p className="font-mono text-xs font-semibold tabular-nums text-stone-900">
              {sceneOutcome === 'success'
                ? '04 · Випало 16 (Успіх)'
                : '04 · Випало 7 (Провал)'}
            </p>
            <p className="text-sm leading-relaxed text-stone-700">
              {sceneOutcome === 'success'
                ? '«Ти легко перелітаєш крізь хисткі дошки й надійно зав’язуєш канат. Союзники встигають перебратися без втрат».'
                : '«Під ногою тріскає дошка! Ти дивом хапаєшся за трос і не падаєш, але гучний тріск видає вашу позицію — вороги вже на краю».'}
            </p>
          </div>
        </div>
      </div>

      {/* 04. Dice & Mechanics Guide */}
      <div className="space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
            04 · Кубики та механіки
          </p>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
            Як читати позначення кубиків і навіщо потрібні правила?
          </h3>
          <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-stone-700">
            Поки герої просто розмовляють чи оглядають кімнату, правила не заважають. Та щойно дія
            стає ризикованою (вибити двері, переконати вартового, кинути закляття), в гру вступають
            кубики. Запис на кшталт{' '}
            <span className="font-mono font-semibold text-stone-900">d20</span> означає{' '}
            «один двадцятигранний кубик» (від англ. <em>dice</em>), а{' '}
            <span className="font-mono font-semibold text-stone-900">2d6 + 3</span> — «кинути два
            шестигранні кубики, скласти їх і додати 3».
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-medium text-stone-500">
              Натисніть на будь-який кубик, щоб зробити пробний кидок
            </p>
            {Object.keys(diceRolls).length > 0 && (
              <button
                type="button"
                onClick={() => setDiceRolls({})}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-stone-900 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Скинути</span>
              </button>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {POLYHEDRAL_DICE.map((die) => {
              const lastRoll = diceRolls[die.id];
              return (
                <button
                  key={die.id}
                  type="button"
                  onClick={() => rollDie(die)}
                  className="group flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 text-left transition-colors hover:border-amber-800/50 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <DieGlyph sides={die.sides} />
                      <div>
                        <p className="font-mono text-lg font-bold text-stone-900">{die.label}</p>
                        <p className="font-mono text-xs tabular-nums text-stone-500">
                          {die.range}
                        </p>
                      </div>
                    </div>

                    {lastRoll !== undefined ? (
                      <span className="font-mono text-xl font-bold tabular-nums text-amber-900">
                        {lastRoll}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-stone-400 group-hover:text-amber-800 transition-colors">
                        Кинути
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-stone-600">{die.usage}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 border-t border-stone-200 pt-8">
          <h4 className="font-display text-xl font-bold text-stone-900">
            Основні типи ігрових рушіїв
          </h4>
          <div className="grid gap-4 md:grid-cols-2">
            {SYSTEM_ENGINES.map((engine) => (
              <div
                key={engine.name}
                className="rounded-xl border border-stone-200 bg-white p-5 space-y-1.5"
              >
                <h5 className="font-display text-lg font-semibold text-stone-900">{engine.name}</h5>
                <p className="text-sm leading-relaxed text-stone-700">{engine.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 05. First Session Checklist & Beginner Myths */}
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
            05 · Підготовка без стресу
          </p>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
            Що потрібно для першої гри та чого не варто боятися
          </h3>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
            <h4 className="font-display text-xl font-bold text-stone-900">
              Чеклист першої сесії
            </h4>
            <ol className="space-y-3.5">
              {FIRST_SESSION_CHECKLIST.map((item, idx) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold tabular-nums text-amber-800 pt-1 shrink-0">
                    0{idx + 1}.
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-stone-900">{item.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-stone-600">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-[#F5F1E9] p-6 space-y-4">
            <h4 className="font-display text-xl font-bold text-stone-900">
              Типові страхи новачків
            </h4>
            <dl className="divide-y divide-stone-200/80">
              {BEGINNER_MYTHS.map((entry) => (
                <div key={entry.myth} className="py-3 first:pt-0 last:pb-0">
                  <dt className="text-sm font-semibold text-stone-900">{entry.myth}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-stone-700">{entry.reality}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* 06. Beginner Glossary */}
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
            06 · Словничок новачка
          </p>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
            Короткі пояснення слів, які ви почуєте за столом
          </h3>
        </div>

        <dl className="grid gap-x-8 gap-y-5 border-t border-stone-200 pt-6 md:grid-cols-2">
          {BEGINNER_GLOSSARY.map((item) => (
            <div key={item.term} className="border-b border-stone-200/70 pb-4">
              <dt className="font-display text-lg font-bold text-stone-900">{item.term}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-stone-700">{item.definition}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

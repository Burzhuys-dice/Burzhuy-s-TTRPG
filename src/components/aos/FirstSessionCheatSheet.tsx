import React from 'react';
import { ArrowRight, Printer } from 'lucide-react';
import { NavigateFn } from '../../types/site';

interface FirstSessionCheatSheetProps {
  onNavigate: NavigateFn;
}

const DN_TABLE = [
  { dn: '2:1', label: 'Дуже легко', ex: 'Залізти на невисокий мур' },
  { dn: '3:1', label: 'Легко', ex: 'Видертися на дерево' },
  { dn: '4:1', label: 'Середньо (база)', ex: 'Звичайна перевірка чи зустріч' },
  { dn: '5:1', label: 'Важко', ex: 'Скеля під час зливи' },
  { dn: '6:1', label: 'Дуже важко', ex: 'Гладкий крижаний обрив' },
];

const LADDER_ROWS = [
  { diff: 'Ваш показник на 2+ вище', dn: 'DN 2' },
  { diff: 'Ваш показник на 1 вище', dn: 'DN 3' },
  { diff: 'Показники рівні', dn: 'DN 4' },
  { diff: 'Ваш показник на 1 нижче', dn: 'DN 5' },
  { diff: 'Ваш показник на 2+ нижче', dn: 'DN 6' },
];

const ARCHETYPE_NOTES = [
  {
    who: 'Харадронці (Kharadron)',
    tip: 'Залежать від ефірного костюма (Aether-rig) і потребують технічного ремонту між пригодами.',
  },
  {
    who: 'Пломеборці (Fyreslayers)',
    tip: 'Не носять звичайної броні — замість неї вживлюють руни ur-gold (ліміт за Душею).',
  },
  {
    who: 'Сильванети (Sylvaneth)',
    tip: 'Мають природну Броню 2 і не носять обладунків; поза Ґіраном відрізані від Spirit-Song.',
  },
  {
    who: 'Грозовикуті (Stormcast)',
    tip: 'Не входять до Пов’язаних Душ (Binding) і не використовують Вогонь Душі; натомість перековуються після смерті.',
  },
  {
    who: 'Заклиначі (Spellcasters)',
    tip: 'Мають окремі закляття та таблицю магічного провалу (Price of Failure) — варто прочитати заздалегідь.',
  },
];

export const FirstSessionCheatSheet: React.FC<FirstSessionCheatSheetProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-8 pb-16 sm:px-8 space-y-6">
      {/* Header & Print Action */}
      <div className="flex flex-col gap-4 border-b border-stone-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
            Age of Sigmar: Soulbound · Пам’ятка гравця
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-4xl font-bold text-stone-900">
            Шпаргалка першої сесії
          </h1>
          <p className="mt-1.5 text-sm text-stone-600">
            Усі ключові формули, дії в бою та ресурси на одній сторінці — тримайте відкритою під час гри.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-900 px-4 py-2 text-xs sm:text-sm font-semibold text-[#FBF9F5] hover:bg-amber-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            <span>Друкувати / PDF</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/aos/pregens')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-stone-800 hover:border-amber-800/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Прегени (31)</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main 2-column compact cheat sheet grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Card 1: Checks, Training vs Focus, DN & Degrees */}
        <section className="rounded-xl border border-stone-200 bg-white p-5 space-y-4">
          <div className="border-b border-stone-200 pb-2.5 flex items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-stone-900">
              1. Перевірки DN X:Y та кубики
            </h2>
            <span className="text-xs font-mono-code text-stone-500">Пул = Атрибут + Тренування</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 text-xs sm:text-sm">
            <div className="rounded-lg border border-stone-200 bg-[#FBF9F5] p-3">
              <p className="font-semibold text-amber-950">Тренування (Training)</p>
              <p className="mt-0.5 text-stone-700">
                <strong>+1d6 у пул</strong> за кожен рівень <em>до</em> кидка (макс. 3).
              </p>
            </div>
            <div className="rounded-lg border border-stone-200 bg-[#FBF9F5] p-3">
              <p className="font-semibold text-amber-950">Фокус (Focus)</p>
              <p className="mt-0.5 text-stone-700">
                <strong>+1 до грані</strong> кубиків <em>після</em> кидка (ділиться між кубиками).
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-stone-200 text-stone-500">
                  <th className="py-1.5 pr-3 font-semibold">DN</th>
                  <th className="py-1.5 pr-3 font-semibold">Складність</th>
                  <th className="py-1.5 font-semibold">Орієнтир</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700">
                {DN_TABLE.map((row) => (
                  <tr key={row.dn}>
                    <td className="py-1.5 pr-3 font-mono-code font-bold text-amber-900 tabular-nums">
                      {row.dn}
                    </td>
                    <td className="py-1.5 pr-3 font-medium text-stone-900">{row.label}</td>
                    <td className="py-1.5 text-stone-600">{row.ex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-stone-200 pt-3 text-xs text-stone-600 space-y-1">
            <p>
              <strong className="text-stone-900">Зустрічні (Opposed):</strong> базова DN 4:1;{' '}
              <em>Перевага</em> знижує поріг на 1 (DN 3), <em>Невигода</em> підвищує на 1 (DN 5).
            </p>
            <p>
              <strong className="text-stone-900">Ступені успіху:</strong> зайві +1–2 успіхи = малий
              бонус; +3 і більше = великий сюжетний/тактичний бонус.
            </p>
          </div>
        </section>

        {/* Card 2: Combat Turn & Zones */}
        <section className="rounded-xl border border-stone-200 bg-white p-5 space-y-4">
          <div className="border-b border-stone-200 pb-2.5 flex items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-stone-900">
              2. Хід у бою та Зони
            </h2>
            <span className="text-xs font-mono-code text-stone-500">1 раунд ≈ 6 сек</span>
          </div>

          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            <strong className="text-stone-900">Ініціатива:</strong>{' '}
            <span className="font-mono-code tabular-nums">
              Розум + Тренування (Пильність + Рефлекси)
            </span>
            . Ходять від найвищої до найнижчої; при нічиї з ворогом герой іде першим.
          </p>

          <div className="grid grid-cols-2 gap-2.5 text-xs sm:text-sm">
            <div className="rounded-lg border border-stone-200 bg-[#FBF9F5] p-3">
              <p className="font-semibold text-stone-900">Вільна дія (Free)</p>
              <p className="mt-0.5 text-stone-600">
                Дістати зброю, відкрити двері, випити зілля або рух <strong>у своїй Зоні</strong>.
              </p>
            </div>
            <div className="rounded-lg border border-stone-200 bg-[#FBF9F5] p-3">
              <p className="font-semibold text-stone-900">Рух (Move)</p>
              <p className="mt-0.5 text-stone-600">
                Перейти до <strong>сусідньої Зони</strong> (можна ділити до і після Дії).
              </p>
            </div>
            <div className="rounded-lg border border-stone-200 bg-[#FBF9F5] p-3">
              <p className="font-semibold text-stone-900">Дія (Action)</p>
              <p className="mt-0.5 text-stone-600">
                Атака, Натиск (Charge), Допомога (+1d6+Трен. союзнику), Захист, Ухилення, Закляття.
              </p>
            </div>
            <div className="rounded-lg border border-stone-200 bg-[#FBF9F5] p-3">
              <p className="font-semibold text-stone-900">Реакція / Екстра</p>
              <p className="mt-0.5 text-stone-600">
                Поза ходом (таланти на кшталт <em>Unbind</em>), або +1 Дія за{' '}
                <strong>1 Завзяття</strong>.
              </p>
            </div>
          </div>

          <div className="border-t border-stone-200 pt-3 text-xs text-stone-600 space-y-1">
            <p>
              <strong className="text-stone-900">Дистанції:</strong> <em>Впритул (Close)</em> — рука
              до руки · <em>Коротка (Short)</em> — та сама Зона · <em>Середня (Medium)</em> — сусідня
              Зона · <em>Довга (Long)</em> — через 2 Зони.
            </p>
            <p>
              <strong className="text-stone-900">Важливо:</strong> вихід з ближнього бою без штрафу
              (якщо у ворога немає спецриси); кожне перевищення дальності зброї знижує Accuracy на 1
              крок.
            </p>
          </div>
        </section>

        {/* Card 3: Attack Ladder, Damage, Toughness & Wounds */}
        <section className="rounded-xl border border-stone-200 bg-white p-5 space-y-4">
          <div className="border-b border-stone-200 pb-2.5 flex items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-stone-900">
              3. Атака, Сходинка та Шкода
            </h2>
            <span className="text-xs font-mono-code text-stone-500">Тільки X, без Complexity</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Сходинка (The Ladder)
              </p>
              <p className="mt-1 text-xs text-stone-600">
                Порівняйте <strong>Melee / Accuracy</strong> із <strong>Defence</strong> цілі:
              </p>
              <table className="mt-2 w-full text-xs border-collapse">
                <tbody className="divide-y divide-stone-100">
                  {LADDER_ROWS.map((r) => (
                    <tr key={r.dn}>
                      <td className="py-1 pr-2 text-stone-700">{r.diff}</td>
                      <td className="py-1 font-mono-code font-bold text-amber-900 text-right tabular-nums">
                        {r.dn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-1.5 text-[11px] text-stone-500">
                Шкала: Poor (1–2) → Average (3–4) → Good (5–6) → Great (7–8) → Superb (9–10) →
                Extraordinary (11–12).
              </p>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="rounded-lg border border-stone-200 bg-[#FBF9F5] p-3">
                <p className="font-semibold text-stone-900">Розрахунок шкоди</p>
                <p className="mt-1 font-mono-code text-xs font-bold text-amber-950">
                  Шкода = Зайві успіхи + Зброя − Броня
                </p>
                <p className="mt-1 text-xs text-stone-600">
                  1-й успіх потрібен для влучання, кожен наступний (S) додає +1 до шкоди.
                </p>
              </div>
              <div className="rounded-lg border border-stone-200 bg-[#FBF9F5] p-3">
                <p className="font-semibold text-stone-900">Витривалість → Рани</p>
                <p className="mt-1 text-xs text-stone-600 leading-relaxed">
                  <strong>Витривалість (Т+Р+Д)</strong> знімається першою (відновлюється між боями
                  через <em>Take a Breather</em>). Коли вона = 0, удар завдає Ран:{' '}
                  <span className="font-mono-code tabular-nums">1</span> = 1 кліт.,{' '}
                  <span className="font-mono-code tabular-nums">2–4</span> = 2 кліт.,{' '}
                  <span className="font-mono-code tabular-nums">5+</span> = 3 кліт. Коли клітинки
                  заповнені → <strong>Mortally Wounded</strong> (тест смерті DN 4 найвищим
                  Атрибутом).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Card 4: Mettle, Soulfire, Doom */}
        <section className="rounded-xl border border-stone-200 bg-white p-5 space-y-4">
          <div className="border-b border-stone-200 pb-2.5 flex items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-stone-900">
              4. Ресурси: Завзяття, Вогонь Душі, Приреченість
            </h2>
            <span className="text-xs font-mono-code text-stone-500">Усі трати узгоджені</span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div className="rounded-lg border border-stone-200 bg-[#FBF9F5] p-3.5">
              <div className="flex items-baseline justify-between">
                <p className="font-semibold text-stone-900">Завзяття (Mettle) — особистий ресурс</p>
                <span className="font-mono-code text-xs text-amber-900 tabular-nums">
                  Макс = Душа ÷ 2 (вгору) · +1/хід
                </span>
              </div>
              <ul className="mt-1.5 list-disc pl-4 space-y-0.5 text-xs text-stone-700">
                <li>
                  <strong>Додаткова Дія:</strong> взяти ще одну Дію у свій хід.
                </li>
                <li>
                  <strong>2× Тренування / 2× Фокус:</strong> подвоїти бонус на 1 кидок у бою.
                </li>
                <li>
                  <strong>Таланти і Дива:</strong> оплата спеціальних здібностей.
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-stone-200 bg-[#FBF9F5] p-3.5">
              <div className="flex items-baseline justify-between">
                <p className="font-semibold text-stone-900">Вогонь Душі (Soulfire) — пул Пов’язаних Душ</p>
                <span className="font-mono-code text-xs text-amber-900 tabular-nums">
                  = гравці без Stormcast
                </span>
              </div>
              <ul className="mt-1.5 list-disc pl-4 space-y-0.5 text-xs text-stone-700">
                <li>
                  <strong>До кидка:</strong> усі кубики в пулі рахуються як{' '}
                  <span className="font-mono-code font-bold">6</span> (максимум успіхів).
                </li>
                <li>
                  <strong>Після кидка:</strong> перекинути будь-які невдалі кубики.
                </li>
                <li>
                  <strong>Миттєвий підйом:</strong> відновити все Завзяття, всю Витривалість (Дія), або
                  врятувати союзника від <em>Mortally Wounded</em> (Дія).
                </li>
              </ul>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              <strong className="text-stone-900">Приреченість (Doom):</strong> стартує з 1. Зростає від
              смерті героя, втечі, ігнорування загроз або трати Вогню Душі без згоди Пов’язаних Душ. Висока
              Приреченість посилює ворогів.
            </p>
          </div>
        </section>
      </div>

      {/* Bottom full-width strip: Worked 1-turn example + Beginner Character Traps */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-xl border border-stone-200 bg-[#F5F1E9] p-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
            Наскрізний приклад одного ходу
          </p>
          <h2 className="font-display text-xl font-bold text-stone-900">
            Як проходить 1 атака в бою від початку до кінця
          </h2>
          <ol className="space-y-1.5 text-xs sm:text-sm text-stone-700 list-decimal pl-5">
            <li>
              <strong>Рух і Дія:</strong> Лицарка Вел (Melee <em>Good</em>) переходить у сусідню
              Зону (Move) й б’є Кривавого Воїна (Defence <em>Average</em>) бойовим мечем (Шкода{' '}
              <span className="font-mono-code">1 + S</span>).
            </li>
            <li>
              <strong>Визначення DN:</strong> <em>Good</em> на 1 крок вище за <em>Average</em> →{' '}
              <strong className="font-mono-code text-amber-950">DN 3</strong>.
            </li>
            <li>
              <strong>Кидок і Фокус:</strong> Тіло (4) + Тренування (1) ={' '}
              <span className="font-mono-code">5d6</span>. Випало{' '}
              <span className="font-mono-code">1, 2, 3, 5, 6</span> (3 успіхи). Фокус (1) підіймає{' '}
              <span className="font-mono-code">2 → 3</span> → разом <strong>4 успіхи</strong>.
            </li>
            <li>
              <strong>Шкода:</strong> 1 успіх на влучання + <strong>3 зайвих успіхи</strong> + 1
              базова шкода меча = <strong>5 шкоди</strong>. У ворога Броня 1 → він отримує{' '}
              <strong className="font-mono-code">5 − 1 = 4</strong> шкоди у Витривалість.
            </li>
          </ol>
        </section>

        <section className="lg:col-span-5 rounded-xl border border-stone-200 bg-white p-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
            Перед вибором прегена
          </p>
          <h2 className="font-display text-xl font-bold text-stone-900">
            5 особливостей архетипів для новачків
          </h2>
          <ul className="space-y-2 text-xs text-stone-700">
            {ARCHETYPE_NOTES.map((item) => (
              <li key={item.who} className="leading-relaxed">
                <strong className="text-stone-900">{item.who}:</strong> {item.tip}
              </li>
            ))}
          </ul>
          <div className="no-print pt-1 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/aos/pregens')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 hover:text-amber-700 cursor-pointer"
            >
              <span>Обрати готового персонажа</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/aos/talents')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 hover:text-amber-700 cursor-pointer"
            >
              <span>Переглянути Таланти та Дива</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

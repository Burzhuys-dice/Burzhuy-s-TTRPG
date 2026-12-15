import React from 'react';
import {
  Activity,
  ArrowRight,
  Brain,
  CheckCircle2,
  Dices,
  Flame,
  HeartPulse,
  Shield,
  Sparkles,
  Swords,
  Target,
  Zap,
} from 'lucide-react';
import { NavigateFn } from '../../types/site';

interface AosCoreRulesProps {
  onNavigate?: NavigateFn;
}

export const AosCoreRules: React.FC<AosCoreRulesProps> = ({ onNavigate }) => {
  const scrollToSimulator = () => {
    const el = document.getElementById('aos-dn-basics');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="space-y-10">
      {/* Hero / Header Card */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs">
        <div className="border-b border-stone-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
            Основи системи · Soulbound Core Rules
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
            Основні правила Age of Sigmar: Soulbound
          </h2>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-stone-700">
            Правила Soulbound створені для підтримки <strong>динамічного, героїчного та кінематографічного</strong>{' '}
            стилю гри. Ви керуєте могутніми чемпіонами, об’єднаними у загін Пов’язаних Душ, здатними
            на рівних протистояти незліченним ордам Хаосу та колосальним чудовиськам Смертних Країв.
          </p>
        </div>

        {/* 3 Pillars of the System */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-stone-200 bg-[#FBF9F5] p-4">
            <div className="flex items-center gap-2 text-amber-900">
              <Swords className="h-4 w-4 shrink-0" />
              <span className="font-display font-semibold text-stone-900 text-sm">
                Кінематографічний темп
              </span>
            </div>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-600">
              Швидкі вирішення дій без зайвої мікрорутини. Герої рубають посіпак натовпами, наче в
              епічному бойовику.
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-[#FBF9F5] p-4">
            <div className="flex items-center gap-2 text-amber-900">
              <Dices className="h-4 w-4 shrink-0" />
              <span className="font-display font-semibold text-stone-900 text-sm">
                Тільки кубики d6
              </span>
            </div>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-600">
              Усі кидки в системі здійснюються пулом звичайних шестигранних кісток (d6) — вам не
              потрібні складні набори поліедрів.
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-[#FBF9F5] p-4">
            <div className="flex items-center gap-2 text-amber-900">
              <Flame className="h-4 w-4 shrink-0" />
              <span className="font-display font-semibold text-stone-900 text-sm">
                Пов’язані Душі
              </span>
            </div>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-600">
              Загін об’єднаний спільною божественною магією, має спільний резерв Вогню Душі та
              покриває слабкості один одного.
            </p>
          </div>
        </div>
      </div>

      {/* Block 1: Character Sheet & 3 Core Attributes */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs">
        <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-amber-800">
          <Activity className="h-4 w-4" />
          <span>Розділ 1</span>
        </div>
        <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
          Чарник та Три головні Атрибути
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600">
          Під час створення персонажа ви отримуєте Аркуш персонажа (Чарник). Фундаментом будь-якої
          дії є три Атрибути — кожен має показник зазвичай від <strong>1 до 5+</strong>. Значення
          Атрибуту — це кількість <strong>базових шестигранних кісток (d6)</strong>, які ви кидаєте
          під час перевірок.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {/* Body */}
          <div className="flex flex-col justify-between rounded-xl border border-amber-900/20 bg-[#FDFBF7] p-5">
            <div>
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <span className="font-display text-lg font-bold text-stone-900">Тіло (Body)</span>
                <span className="font-mono-code text-xs font-bold text-amber-900">Фізична сила</span>
              </div>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-stone-700">
                Визначає фізичну міць, витривалість, координацію, спритність, швидкість бігу та
                важкість ударів у бою.
              </p>
              <div className="mt-4 border-t border-stone-200/80 pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  Пов’язані навички:
                </p>
                <p className="mt-1 text-xs text-stone-800">
                  Атлетика, Володіння Зброєю, Балістика, Спритність, Кремезність, Непомітність.
                </p>
              </div>
            </div>
            <div className="mt-4 rounded-lg bg-white border border-stone-200 px-3 py-2 text-xs text-stone-600">
              <span className="font-semibold text-stone-900">Приклад:</span> підняти важку браму,
              перестрибнути прірву або розрубати щит ворога.
            </div>
          </div>

          {/* Mind */}
          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-[#FBF9F5] p-5">
            <div>
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <span className="font-display text-lg font-bold text-stone-900">Розум (Mind)</span>
                <span className="font-mono-code text-xs font-bold text-stone-700">Інтелект & Чуття</span>
              </div>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-stone-700">
                Визначає гостроту чуттів, ерудицію, пам'ять, логіку, здатність помічати небезпеку та
                тонке розуміння магії.
              </p>
              <div className="mt-4 border-t border-stone-200/80 pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  Пов’язані навички:
                </p>
                <p className="mt-1 text-xs text-stone-800">
                  Знання Магії, Пильність, Чародійство, Майстрування, Знання, Медицина, Природа,
                  Виживання, Хитрощі.
                </p>
              </div>
            </div>
            <div className="mt-4 rounded-lg bg-white border border-stone-200 px-3 py-2 text-xs text-stone-600">
              <span className="font-semibold text-stone-900">Приклад:</span> розпізнати вороже
              закляття, вистежити звіра в тумані або помітити засідку.
            </div>
          </div>

          {/* Soul */}
          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-[#FBF9F5] p-5">
            <div>
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <span className="font-display text-lg font-bold text-stone-900">Душа (Soul)</span>
                <span className="font-mono-code text-xs font-bold text-amber-900">Воля & Харизма</span>
              </div>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-stone-700">
                Визначає незламність волі, віру в богів, силу харизми, духовний опір порчі Хаосу та
                здатність надихати побратимів.
              </p>
              <div className="mt-4 border-t border-stone-200/80 pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  Пов’язані навички:
                </p>
                <p className="mt-1 text-xs text-stone-800">
                  Поводження з Тваринами, Відданість, Рішучість, Розваги, Залякування, Інтуїція,
                  Теологія.
                </p>
              </div>
            </div>
            <div className="mt-4 rounded-lg bg-white border border-stone-200 px-3 py-2 text-xs text-stone-600">
              <span className="font-semibold text-stone-900">Приклад:</span> вистояти перед жахом
              демона, закликати Диво бога чи переконати ватажка.
            </div>
          </div>
        </div>
      </div>

      {/* Block 2: Skills — Training vs Focus */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs">
        <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-amber-800">
          <Target className="h-4 w-4" />
          <span>Розділ 2</span>
        </div>
        <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
          Навички: Тренування проти Фокусу
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600">
          Кожна Навичка прив’язана до одного з трьох Атрибутів і розвивається за двома незалежними
          шкалами (від 0 до 3 рівнів). Рівень 0 — непідготовлений новачок; 1 — навчений спеціаліст; 2
          — загартований ветеран; 3 — геній своєї справи.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {/* Training */}
          <div className="rounded-xl border border-stone-200 bg-stone-50/80 p-5">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div>
                <span className="font-display text-lg font-bold text-stone-900">
                  Тренування (Training)
                </span>
                <p className="text-xs text-stone-500">Діє ДО кидка кубиків</p>
              </div>
              <span className="rounded-md bg-stone-900 px-2.5 py-1 text-xs font-mono-code font-bold text-white">
                +1d6 до пулу за рівень
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-stone-700">
              Показує практичний досвід і кількість годин занять. Кожен рівень Тренування додає{' '}
              <strong>+1 кубик d6</strong> до вашого пулу для перевірки.
            </p>
            <div className="mt-4 rounded-lg bg-white border border-stone-200/90 p-3 text-xs leading-relaxed text-stone-700">
              <span className="font-semibold text-stone-900">Формула пулу:</span>{' '}
              <code className="font-mono-code font-bold text-amber-900">
                Кількість d6 = Атрибут + Тренування
              </code>
              <p className="mt-1 text-stone-600">
                Якщо Тіло 3, а Атлетика має Тренування 1, ви кидаєте{' '}
                <strong className="text-stone-900">4 кубики d6</strong>.
              </p>
            </div>
          </div>

          {/* Focus */}
          <div className="rounded-xl border border-stone-200 bg-stone-50/80 p-5">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div>
                <span className="font-display text-lg font-bold text-stone-900">Фокус (Focus)</span>
                <p className="text-xs text-stone-500">Діє ПІСЛЯ кидка кубиків</p>
              </div>
              <span className="rounded-md bg-amber-900 px-2.5 py-1 text-xs font-mono-code font-bold text-white">
                +1 до грані за рівень
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-stone-700">
              Показує філігранну точність і вміння адаптуватися. Після того як кубики випали, ви
              можете додати <strong>+1 до результату</strong> граней кубиків за кожне очко Фокусу.
            </p>
            <div className="mt-4 rounded-lg bg-white border border-stone-200/90 p-3 text-xs leading-relaxed text-stone-700">
              <span className="font-semibold text-stone-900">Гнучке коригування:</span>{' '}
              <span className="text-stone-600">
                Очки Фокусу можна розділити між кількома кубиками (наприклад, перетворити грань 3 на 4
                або 5 на 6), щоб досягти потрібного порогу успіху.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Block 3: Vitality, Defense & Combat Stats */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs">
        <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-amber-800">
          <Shield className="h-4 w-4" />
          <span>Розділ 3</span>
        </div>
        <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
          Живучість, Броня та Ресурси в бою
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600">
          У боях виживання героя визначають чотири ключові параметри. Знання того, як вони
          взаємодіють, допоможе вашому загону вистояти в найзапекліших сутичках.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Toughness */}
          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-[#FBF9F5] p-5">
            <div>
              <div className="flex items-center gap-2 text-stone-900">
                <HeartPulse className="h-5 w-5 text-amber-800 shrink-0" />
                <span className="font-display font-bold text-base">Витривалість</span>
              </div>
              <p className="mt-1 text-xs text-stone-500 font-mono-code">Toughness (Буфер бою)</p>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-stone-700">
                Здатність витримувати втому, синці, ухилятися від смертельних ударів і зберігати
                дихання. Всі влучні удари спершу зменшують саме Витривалість.
              </p>
            </div>
            <div className="mt-4 border-t border-stone-200 pt-3 text-xs text-stone-600">
              Коли падає до <strong className="text-red-800 font-mono-code">0</strong>, подальша шкода
              починає завдавати <strong>Ран</strong>.
            </div>
          </div>

          {/* Armour */}
          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-[#FBF9F5] p-5">
            <div>
              <div className="flex items-center gap-2 text-stone-900">
                <Shield className="h-5 w-5 text-amber-800 shrink-0" />
                <span className="font-display font-bold text-base">Броня</span>
              </div>
              <p className="mt-1 text-xs text-stone-500 font-mono-code">Armour (Зменшення шкоди)</p>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-stone-700">
                Обладунки, щити або магічні бар’єри. Показник Броні віднімається безпосередньо від
                вхідної шкоди кожної ворожої атаки.
              </p>
            </div>
            <div className="mt-4 border-t border-stone-200 pt-3 text-xs text-stone-600">
              Зменшує шкоду <em>до</em> того, як вона спише Витривалість чи проб’є Рану.
            </div>
          </div>

          {/* Wounds */}
          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-[#FBF9F5] p-5">
            <div>
              <div className="flex items-center gap-2 text-stone-900">
                <Activity className="h-5 w-5 text-red-800 shrink-0" />
                <span className="font-display font-bold text-base">Рани</span>
              </div>
              <p className="mt-1 text-xs text-stone-500 font-mono-code">Wounds (Травми тіла)</p>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-stone-700">
                Серйозні переломи, кровотечі та рани. Кожен герой має певну кількість комірок Ран.
                Отримання надлишкової шкоди заповнює ці комірки.
              </p>
            </div>
            <div className="mt-4 border-t border-stone-200 pt-3 text-xs text-stone-600">
              Максимум Ран переводить у стан{' '}
              <strong className="text-red-900 font-semibold">Смертельно Поранений</strong>.
            </div>
          </div>

          {/* Mettle */}
          <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-[#FBF9F5] p-5">
            <div>
              <div className="flex items-center gap-2 text-stone-900">
                <Zap className="h-5 w-5 text-amber-700 shrink-0" />
                <span className="font-display font-bold text-base">Завзяття</span>
              </div>
              <p className="mt-1 text-xs text-stone-500 font-mono-code">Mettle (Пальне героїзму)</p>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-stone-700">
                Внутрішня іскра волі та рішучості. Дозволяє зробити <strong>додаткову Дію</strong> у
                свій хід або активувати виняткові Таланти та Дива.
              </p>
            </div>
            <div className="mt-4 border-t border-stone-200 pt-3 text-xs text-stone-600">
              У Пов’язаних Душ відновлюється{' '}
              <strong className="text-stone-900">щораунду на початку ходу</strong>!
            </div>
          </div>
        </div>
      </div>

      {/* Block 4: How Tests Work & Detailed Walkthrough */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs">
        <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-amber-800">
          <Dices className="h-4 w-4" />
          <span>Розділ 4</span>
        </div>
        <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
          Як влаштована перевірка: Пул кубиків та DN X:Y
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600">
          Усі ризиковані дії та конфлікти у грі вирішуються єдиним універсальним алгоритмом перевірки
          за формулою <strong>DN X:Y</strong> (Difficulty Number).
        </p>

        {/* 4 Steps */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-stone-200/90 bg-[#FBF9F5] p-4">
            <span className="font-mono-code text-xs font-bold text-amber-900">Крок 1</span>
            <p className="mt-1 font-display font-semibold text-stone-900">Зберіть Пул кубиків</p>
            <p className="mt-2 text-xs text-stone-600 leading-relaxed">
              Складіть значення відповідного Атрибуту та рівень Тренування Навички. Додайте бонуси
              спорядження чи допомоги союзників.
            </p>
          </div>

          <div className="rounded-xl border border-stone-200/90 bg-[#FBF9F5] p-4">
            <span className="font-mono-code text-xs font-bold text-amber-900">Крок 2</span>
            <p className="mt-1 font-display font-semibold text-stone-900">Дізнайтеся DN X:Y</p>
            <p className="mt-2 text-xs text-stone-600 leading-relaxed">
              МГ оголошує поріг <code className="font-mono-code font-bold">X</code> (мінімум на грані d6,
              зазвичай 4) та <code className="font-mono-code font-bold">Y</code> (скільки всього Успіхів
              потрібно, зазвичай 1 чи 2).
            </p>
          </div>

          <div className="rounded-xl border border-stone-200/90 bg-[#FBF9F5] p-4">
            <span className="font-mono-code text-xs font-bold text-amber-900">Крок 3</span>
            <p className="mt-1 font-display font-semibold text-stone-900">Киньте всі d6</p>
            <p className="mt-2 text-xs text-stone-600 leading-relaxed">
              Киньте весь пул одночасно. Кожен кубик, значення якого дорівнює або перевищує{' '}
              <code className="font-mono-code font-bold">X</code>, є <strong>Успіхом</strong>.
            </p>
          </div>

          <div className="rounded-xl border border-stone-200/90 bg-[#FBF9F5] p-4">
            <span className="font-mono-code text-xs font-bold text-amber-900">Крок 4</span>
            <p className="mt-1 font-display font-semibold text-stone-900">Застосуйте Фокус</p>
            <p className="mt-2 text-xs text-stone-600 leading-relaxed">
              Якщо очок успіху не вистачає до <code className="font-mono-code font-bold">Y</code>,
              додайте очки Фокусу до граней кубиків, щоб підняти їх до порогу{' '}
              <code className="font-mono-code font-bold">X</code>.
            </p>
          </div>
        </div>

        {/* Narrative Example Card */}
        <div className="mt-8 rounded-xl border border-amber-900/25 bg-[#FAF7F0] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-900/15 pb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-900">
                Практичний приклад у грі
              </span>
              <h4 className="font-display text-lg font-bold text-stone-900">
                Стрибок через прірву з гострими шипами
              </h4>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold text-amber-950 bg-amber-900/10 border border-amber-900/20 px-3 py-1 rounded-md">
              Складність: DN 4:2
            </span>
          </div>

          <div className="mt-4 grid gap-6 md:grid-cols-12 text-sm leading-relaxed text-stone-700">
            <div className="md:col-span-7 space-y-3">
              <p>
                <strong>Ситуація:</strong> Герой Вільям Тернер тікає від загону скавенів і мусить
                перестрибнути глибоке провалля, на дні якого стирчать іржаві шипи.
              </p>
              <p>
                <strong>Вимога МГ:</strong> Потрібна перевірка <strong>Тіла (Атлетики)</strong> зі
                складністю <code className="font-mono-code font-bold text-amber-900">DN 4:2</code>. Це
                означає: на кубиках потрібно отримати щонайменше <strong>два Успіхи</strong> з
                гранями <strong>4, 5 або 6</strong>.
              </p>
              <p>
                <strong>Параметри Вільяма:</strong> Атрибут Тіла = <strong>3</strong>, Навичка
                Атлетика = <strong>Тренування 1</strong> та <strong>Фокус 1</strong>.
              </p>
            </div>

            <div className="md:col-span-5 rounded-lg border border-stone-200 bg-white p-4 space-y-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  1. Пул Вільяма (3 + 1 = 4d6):
                </p>
                <div className="mt-2 flex items-center gap-2 font-mono-code">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-800 bg-amber-900 text-white font-bold">
                    6
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300 bg-stone-50 text-stone-700 font-bold">
                    3
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-stone-100 text-stone-400">
                    2
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-stone-100 text-stone-400">
                    1
                  </span>
                </div>
              </div>

              <div className="text-xs text-stone-600">
                Випало <span className="font-mono-code font-bold text-stone-900">[6, 3, 2, 1]</span>.
                Кубик <code className="font-mono-code font-bold">6</code> — це один успіх. Але потрібно
                два!
              </div>

              <div className="border-t border-stone-100 pt-2 text-xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-900">
                  2. Застосування Фокусу (+1):
                </p>
                <p className="mt-1 text-stone-700">
                  Вільям додає своє очко Фокусу до кубика <code className="font-mono-code font-bold">3</code>,
                  перетворюючи його на <code className="font-mono-code font-bold text-emerald-800">4</code>!
                </p>
                <div className="mt-2 flex items-center gap-2 text-emerald-800 font-semibold">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>2 успіхи (6 і 4) — провалля подолано!</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Link to Interactive Dice Tester */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-stone-200 bg-[#F5F1E9] p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-900">
              Інтерактивний тренажер
            </p>
            <p className="mt-1 font-display text-base sm:text-lg font-bold text-stone-900">
              Хочете спробувати механіку кидка власноруч?
            </p>
            <p className="mt-0.5 text-xs text-stone-600">
              Нижче розташований інтерактивний симулятор перевірок з вибором складності та повзунками
              Тренування й Фокусу.
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToSimulator}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-900 px-4 py-2.5 text-xs font-semibold text-[#FBF9F5] hover:bg-amber-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Випробувати тренажер кидка</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};

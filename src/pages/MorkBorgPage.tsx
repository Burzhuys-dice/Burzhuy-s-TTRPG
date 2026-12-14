import React, { useState } from 'react';
import { ArrowDown, BookOpen, Dices, Flame, RotateCcw, Skull } from 'lucide-react';
import morkBorgHeroImg from '../assets/images/mork_borg_hero_1797262463554.jpg';
import { ScvmbirtherGenerator } from '../components/morkborg/ScvmbirtherGenerator';
import { roll } from '../utils/dice';

interface RegionInfo {
  name: string;
  subtitle: string;
  description: string;
  span?: string;
}

const REGIONS: RegionInfo[] = [
  {
    name: 'Галґенбеґ',
    subtitle: 'Столиця шибениць і Собор Двоглавого Василіска',
    description:
      'Найбільше місто Вмираючих Земель, де під тінню гігантського собору верховний інквізитор Йос спалює єретиків, а на кожному перехресті скриплять вішальники.',
    span: 'md:col-span-2',
  },
  {
    name: 'Ґріфт',
    subtitle: 'Місто Короля Фатума',
    description:
      'Сіре й голодне королівство на заході, де влада належить безсмертному та божевільному правителю, а підземелля кишать приреченими в’язнями.',
  },
  {
    name: 'Керґус',
    subtitle: 'Крижана імперія Графині Анталії',
    description:
      'Північні снігові пустки й багряні льодовики. Тут мешкають найманці, кровожерливі культи та бліді мешканці безлюдних фйордів.',
  },
  {
    name: 'Саркош',
    subtitle: 'Проклятий ліс, що поглинає землі',
    description:
      'Древній морок густого лісу, куди бояться заходити навіть мисливці. Тумани Саркоша ховають нечестиві руїни та відьомські вівтарі.',
    span: 'md:col-span-2',
  },
];

const MISERIES_LIST = [
  'Народження пурпурної комети й зникнення зірок у Саркоші.',
  'Чорний дощ топить поля Веленда; мертві встають без поклику.',
  'Двоглавий Василіск прорікає голод, і золото перетворюється на попіл.',
  'Море під Ґріфтом замерзає, а під кригою чути дзвони.',
  'Сонце гасне на три дні; кров у жилах стає холодною.',
  'Стіни Галґенбеґа тріскаються, випускаючи давніх потвор із безодні.',
  'Сьома Мізерія: Світ згоряє дотла. Спаліть книгу правил і почніть спочатку.',
];

const PAGE_NAV_LINKS = [
  { id: 'morkborg-world', label: 'Вмираючі Землі' },
  { id: 'morkborg-mechanics', label: 'Основи механіки' },
  { id: 'morkborg-miseries', label: 'Сім Мізерій' },
  { id: 'scvmbirther-app', label: 'Генератор Scvmbirther UA' },
];

export const MorkBorgPage: React.FC = () => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [doomDie, setDoomDie] = useState<number>(20);
  const [miseriesCount, setMiseriesCount] = useState<number>(1);
  const [lastDoomMessage, setLastDoomMessage] = useState<string>(
    'Кожного світанку ведучий кидає кубик Пророцтва. Випала 1 — світ наближається до загибелі.'
  );

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleRollDoom = () => {
    const result = roll(doomDie);
    if (result === 1) {
      setMiseriesCount((prev) => {
        const next = Math.min(7, prev + 1);
        setLastDoomMessage(
          `Випало 1 на d${doomDie}! Настає Мізерія #${next}: ${MISERIES_LIST[next - 1]}`
        );
        return next;
      });
    } else {
      setLastDoomMessage(
        `На d${doomDie} випало ${result}. Світанок минув без нової Мізерії — поки що.`
      );
    }
  };

  return (
    <div className="bg-[#0b0b0b] text-[#e0dfd5] pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-stone-800 bg-[#0b0b0b]">
        {!heroImgFailed ? (
          <img
            src={morkBorgHeroImg}
            alt="Зруйнований готичний собор і мандрівник зі смолоскипом у світі MÖRK BORG"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
          />
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-64 w-full opacity-25 text-stone-800"
          >
            <path
              fill="currentColor"
              d="M0,320 L0,210 L65,210 L90,115 L115,210 L185,210 L215,90 L245,210 L320,210 L355,140 L390,210 L470,210 L515,45 L560,210 L650,210 L685,120 L720,210 L810,210 L850,70 L890,210 L980,210 L1020,135 L1060,210 L1145,210 L1200,170 L1200,320 Z"
            />
          </svg>
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0b] via-[#0b0b0b]/85 to-[#0b0b0b]/60" />

        <div className="relative z-10 mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-xs font-mono font-semibold uppercase tracking-widest text-[#fee715]">
            MÖRK BORG · Брутальне темне фентезі · Bare Bones Edition
          </p>
          <h1
            className="mt-3 max-w-2xl font-heading font-black uppercase tracking-tight text-white"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', lineHeight: 1.08 }}
          >
            Вмираючий світ, де кожен герой — лише волоцюга перед кінцем часів
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-stone-300">
            Правила-мінімум у стилі дум-метал артбуку: жодної балаканини про героїзм, смертельні
            бої на перевірках <span className="text-[#fee715] font-semibold">DR12</span>, прокляті
            сувої та миттєвий генератор недовговічних авантюристів.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => jumpTo('scvmbirther-app')}
              className="inline-flex items-center gap-2 bg-[#fee715] px-5 py-2.5 text-sm font-heading font-black uppercase text-black border-2 border-black shadow-[3px_3px_0px_#ff0055] hover:bg-[#ffe000] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Skull className="h-4 w-4" />
              <span>Створити персонажа</span>
            </button>
            <button
              type="button"
              onClick={() => jumpTo('morkborg-world')}
              className="inline-flex items-center gap-2 border border-stone-700 bg-stone-900/80 px-5 py-2.5 text-sm font-medium text-stone-200 hover:border-[#fee715]/60 hover:text-[#fee715] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              <span>Світ та основи гри</span>
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Section Jump Bar */}
      <div className="border-b border-stone-800 bg-[#111111]">
        <div className="mx-auto flex max-w-5xl items-center gap-2 overflow-x-auto px-5 py-3 sm:px-8">
          {PAGE_NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => jumpTo(link.id)}
              className="border border-stone-800 bg-[#181818] px-3 py-1.5 text-xs font-medium text-stone-300 hover:border-[#fee715]/60 hover:text-[#fee715] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl px-5 pt-12 sm:px-8 space-y-16">
        {/* 01. World Overview */}
        <section id="morkborg-world" className="scroll-mt-24 space-y-6">
          <div className="border-b border-stone-800 pb-4">
            <p className="text-xs font-mono uppercase tracking-widest text-[#ff0055]">
              01. Світ гри
            </p>
            <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-black uppercase text-[#fee715]">
              Вмираючі Землі та чотири прокляті краї
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-stone-300">
              Світ MÖRK BORG доживає останні роки під пильним наглядом Двоглавих Василісків.
              Більшість мешканців змирилися з кінцем, та жменька шукачів срібла й далі спускається
              в склепи та катакомби.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {REGIONS.map((reg) => (
              <article
                key={reg.name}
                className={`border border-stone-800 bg-[#121212] p-5 space-y-2 ${reg.span || ''}`}
              >
                <p className="text-xs font-mono text-stone-400">{reg.subtitle}</p>
                <h3 className="font-heading text-xl font-black uppercase text-[#fee715]">
                  {reg.name}
                </h3>
                <p className="text-sm leading-relaxed text-stone-300">{reg.description}</p>
              </article>
            ))}

            <article className="md:col-span-3 border border-stone-800 bg-[#151214] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#ff0055]">Серце безодні</p>
                <h3 className="font-heading text-lg font-black uppercase text-white">
                  Долина Нещасних Мерців
                </h3>
                <p className="text-sm leading-relaxed text-stone-300 max-w-3xl">
                  Земля без жодного дерева чи сонячного променя. Сюди стікаються ті, хто не може
                  померти остаточно, і саме звідси походять найтемніші пророцтва про кінець світу.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* 02. Core Mechanics */}
        <section id="morkborg-mechanics" className="scroll-mt-24 space-y-6">
          <div className="border-b border-stone-800 pb-4">
            <p className="text-xs font-mono uppercase tracking-widest text-[#ff0055]">
              02. Як грати
            </p>
            <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-black uppercase text-[#fee715]">
              Основи механіки MÖRK BORG
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-stone-300">
              Правила вміщуються на кількох сторінках і не перевантажують стіл розрахунками —
              увесь фокус на небезпеці, винахідливості та прийнятті наслідків.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-stone-800 bg-[#121212] p-6 space-y-3">
              <h3 className="font-heading text-lg font-black uppercase text-white">
                Перевірки роблять лише гравці
              </h3>
              <p className="text-sm leading-relaxed text-stone-300">
                Кожна дія, що має ризик, перевіряється кидком{' '}
                <strong className="text-[#fee715] font-mono">d20 ± Модифікатор</strong> проти
                складності <strong className="text-white font-mono">DR</strong> (стандарт —{' '}
                <span className="font-mono text-[#fee715]">DR12</span>). Ведучий не кидає кубики на
                атаки монстрів: замість цього гравець кидає захист (Спритність DR12).
              </p>
              <div className="pt-2 border-t border-stone-800 text-xs font-mono text-stone-400 flex flex-wrap gap-x-4 gap-y-1 tabular-nums">
                <span>DR8 · Легко</span>
                <span>DR12 · Стандарт</span>
                <span>DR14 · Важко</span>
                <span>DR18 · Майже неможливо</span>
              </div>
            </div>

            <div className="border border-stone-800 bg-[#121212] p-6 space-y-3">
              <h3 className="font-heading text-lg font-black uppercase text-white">
                Чотири характеристики та Знаки долі
              </h3>
              <p className="text-sm leading-relaxed text-stone-300">
                Персонаж має <strong className="text-white">Силу</strong> (ближній бій),{' '}
                <strong className="text-white">Спритність</strong> (ухилення та скритність),{' '}
                <strong className="text-white">Свідомість</strong> (стрільба, увага, магія) і{' '}
                <strong className="text-white">Витривалість</strong> (HP та опір отрутам).{' '}
                <strong className="text-[#fee715]">Знаки (Omens)</strong> дозволяють перекинути
                кубик, знизити DR на 4 або зменшити отриману шкоду на d6.
              </p>
              <div className="pt-2 border-t border-stone-800 text-xs font-mono text-stone-400">
                Смерть завжди поруч: на 0 HP кидайте d4 за таблицею Зламаного тіла.
              </div>
            </div>
          </div>
        </section>

        {/* 03. Seven Miseries Interactive Tracker */}
        <section id="morkborg-miseries" className="scroll-mt-24 space-y-6">
          <div className="border-b border-stone-800 pb-4">
            <p className="text-xs font-mono uppercase tracking-widest text-[#ff0055]">
              03. Календар Некрубеля
            </p>
            <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-black uppercase text-[#fee715]">
              Пророцтво Сімох Мізерій
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-stone-300">
              Коли на світанку на кубику Пророцтва випадає <span className="font-mono text-[#ff0055]">1</span>,
              збувається чергова Мізерія. Сьома означає остаточний кінець світу.
            </p>
          </div>

          <div className="border border-stone-800 bg-[#121212] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800 pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-stone-400 mr-1">Кубик Пророцтва:</span>
                {[
                  { d: 100, label: 'd100 · Довга' },
                  { d: 20, label: 'd20 · Стандарт' },
                  { d: 10, label: 'd10 · Коротка' },
                  { d: 6, label: 'd6 · Одноразова' },
                ].map((opt) => (
                  <button
                    key={opt.d}
                    type="button"
                    onClick={() => setDoomDie(opt.d)}
                    className={`px-3 py-1.5 text-xs font-mono border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      doomDie === opt.d
                        ? 'border-[#fee715] bg-[#fee715] text-black font-bold'
                        : 'border-stone-700 bg-[#1a1a1a] text-stone-300 hover:border-stone-500'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRollDoom}
                  className="inline-flex items-center gap-2 bg-[#ff0055] hover:bg-[#e0004c] text-white px-4 py-2 text-xs font-heading font-bold uppercase border border-black shadow-[2px_2px_0px_#000] whitespace-nowrap cursor-pointer"
                >
                  <Dices className="h-4 w-4" />
                  <span>Кинути d{doomDie} на світанку</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMiseriesCount(1);
                    setLastDoomMessage('Календар скинуто до Першої Мізерії.');
                  }}
                  title="Скинути календар"
                  className="p-2 border border-stone-700 bg-[#1a1a1a] text-stone-300 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {MISERIES_LIST.map((text, idx) => {
                const step = idx + 1;
                const active = step <= miseriesCount;
                const isSeventh = step === 7 && active;
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => {
                      setMiseriesCount(step);
                      setLastDoomMessage(`Мізерія #${step}: ${text}`);
                    }}
                    className={`py-2 px-1 border text-center font-heading font-black text-sm tabular-nums transition-colors cursor-pointer ${
                      isSeventh
                        ? 'border-[#ff0055] bg-[#ff0055] text-white'
                        : active
                        ? 'border-[#fee715] bg-[#fee715]/15 text-[#fee715]'
                        : 'border-stone-800 bg-[#161616] text-stone-500 hover:text-stone-300'
                    }`}
                  >
                    {step}
                  </button>
                );
              })}
            </div>

            <div className="flex items-start gap-3 bg-[#171416] border border-stone-800 p-3.5 text-sm font-mono text-stone-200">
              <Flame
                className={`h-4 w-4 shrink-0 mt-0.5 ${
                  miseriesCount === 7 ? 'text-[#ff0055]' : 'text-[#fee715]'
                }`}
              />
              <span>{lastDoomMessage}</span>
            </div>
          </div>
        </section>

        {/* 04. Integrated Scvmbirther UA Character Generator */}
        <section id="scvmbirther-app" className="scroll-mt-24 space-y-6">
          <div className="border-b border-stone-800 pb-4">
            <p className="text-xs font-mono uppercase tracking-widest text-[#ff0055]">
              04. Інтерактивний інструмент
            </p>
            <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-black uppercase text-[#fee715]">
              Генератор персонажів Scvmbirther UA
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-stone-300">
              Згенеруйте випадкового або класового персонажа з усім спорядженням, сувоями та
              вадами. У вкладках доступні інструменти Ведучого, таблиці скарбів, пасток та
              короткий довідник правил.
            </p>
          </div>

          <ScvmbirtherGenerator />
        </section>
      </div>
    </div>
  );
};

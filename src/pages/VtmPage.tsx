import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  BookOpen,
  Dices,
  Droplets,
  Flame,
  RotateCcw,
  Shield,
  Users,
} from 'lucide-react';
import {
  VTM_ATTRIBUTES,
  VTM_CLANS,
  VTM_COMPULSIONS,
  VTM_DIFFICULTIES,
  VTM_DISCIPLINES,
  VTM_PREDATOR_TYPES,
  VTM_RESONANCES,
  VTM_SECTS,
  VTM_SETTING_PILLARS,
  VTM_SKILLS,
  VTM_TRADITIONS,
} from '../data/vtmGuide';
import { VtmCharacterGenerator } from '../components/vtm/VtmCharacterGenerator';
import { resolveMediaUrl } from '../utils/paths';
import { roll } from '../utils/dice';

function getClanSymbolUrl(clanId: string): string {
  const map: Record<string, string> = {
    brujah: '/media/vtm/clans/brujah.png',
    ventrue: '/media/vtm/clans/ventrue.png',
    gangrel: '/media/vtm/clans/gangrel.png',
    malkavian: '/media/vtm/clans/malkavian.png',
    nosferatu: '/media/vtm/clans/nosferatu.png',
    toreador: '/media/vtm/clans/toreador.png',
    tremere: '/media/vtm/clans/tremere.png',
    caitiff: '/media/vtm/clans/caitiff.png',
    thinblood: '/media/vtm/clans/thinblood.png',
  };
  return resolveMediaUrl(map[clanId] || '/media/vtm/clans/caitiff.png');
}

function getNormalDieIcon(val: number): string {
  if (val === 10) return resolveMediaUrl('/media/vtm/dice/critical.png');
  if (val >= 6) return resolveMediaUrl('/media/vtm/dice/success.png');
  return resolveMediaUrl('/media/vtm/dice/failure.png');
}

function getHungerDieIcon(val: number): string {
  if (val === 10) return resolveMediaUrl('/media/vtm/dice/hunger-critical.png');
  if (val === 1) return resolveMediaUrl('/media/vtm/dice/bestial-failure.png');
  if (val >= 6) return resolveMediaUrl('/media/vtm/dice/hunger-success.png');
  return resolveMediaUrl('/media/vtm/dice/hunger-failure.png');
}

const PAGE_NAV_LINKS = [
  { id: 'vtm-setting', label: 'Світ Пітьми' },
  { id: 'vtm-sects', label: 'Секти й Традиції' },
  { id: 'vtm-clans', label: 'Клани й Дисципліни' },
  { id: 'vtm-mechanics', label: 'Система Оповідача' },
  { id: 'vtm-hunger', label: 'Голод і Звір' },
  { id: 'vtm-blood-humanity', label: 'Кров і Людяність' },
  { id: 'vtm-hunting-coterie', label: 'Полювання й Котерія' },
  { id: 'vtm-generator', label: 'Генератор персонажів' },
];

interface PoolRollResult {
  normalDice: number[];
  hungerDice: number[];
  successes: number;
  criticalPairs: number;
  isMessyCrit: boolean;
  hasHungerOne: boolean;
  difficulty: number;
  outcomeLabel: string;
  outcomeType: 'crit' | 'messy' | 'success' | 'beast-fail' | 'fail';
}

function evaluateVtmPool(
  poolSize: number,
  hunger: number,
  difficulty: number
): PoolRollResult {
  const clampedPool = Math.max(1, Math.min(15, poolSize));
  const actualHunger = Math.min(clampedPool, Math.max(0, Math.min(5, hunger)));
  const normalCount = clampedPool - actualHunger;

  const normalDice = Array.from({ length: normalCount }, () => roll(10));
  const hungerDice = Array.from({ length: actualHunger }, () => roll(10));

  const allDice = [...normalDice, ...hungerDice];
  const baseSuccesses = allDice.filter((d) => d >= 6).length;
  const tensNormal = normalDice.filter((d) => d === 10).length;
  const tensHunger = hungerDice.filter((d) => d === 10).length;
  const totalTens = tensNormal + tensHunger;
  const criticalPairs = Math.floor(totalTens / 2);
  const totalSuccesses = baseSuccesses + criticalPairs * 2;

  const isCrit = criticalPairs > 0 && totalSuccesses >= difficulty;
  const isMessyCrit = isCrit && tensHunger > 0;
  const hasHungerOne = hungerDice.some((d) => d === 1);
  const passed = totalSuccesses >= difficulty;

  if (isMessyCrit) {
    return {
      normalDice,
      hungerDice,
      successes: totalSuccesses,
      criticalPairs,
      isMessyCrit: true,
      hasHungerOne,
      difficulty,
      outcomeLabel: `Брутальний критичний результат (${totalSuccesses} усп. проти складності ${difficulty})`,
      outcomeType: 'messy',
    };
  }
  if (isCrit) {
    return {
      normalDice,
      hungerDice,
      successes: totalSuccesses,
      criticalPairs,
      isMessyCrit: false,
      hasHungerOne,
      difficulty,
      outcomeLabel: `Критичний успіх (${totalSuccesses} усп. проти складності ${difficulty})`,
      outcomeType: 'crit',
    };
  }
  if (passed) {
    return {
      normalDice,
      hungerDice,
      successes: totalSuccesses,
      criticalPairs,
      isMessyCrit: false,
      hasHungerOne,
      difficulty,
      outcomeLabel: `Вдала перевірка (${totalSuccesses} усп., надлишок ${totalSuccesses - difficulty})`,
      outcomeType: 'success',
    };
  }
  if (hasHungerOne) {
    return {
      normalDice,
      hungerDice,
      successes: totalSuccesses,
      criticalPairs,
      isMessyCrit: false,
      hasHungerOne: true,
      difficulty,
      outcomeLabel: `Звіриний провал (${totalSuccesses} з ${difficulty} усп. і «1» на кістці Голоду)`,
      outcomeType: 'beast-fail',
    };
  }
  return {
    normalDice,
    hungerDice,
    successes: totalSuccesses,
    criticalPairs,
    isMessyCrit: false,
    hasHungerOne: false,
    difficulty,
    outcomeLabel:
      totalSuccesses === 0
        ? `Абсолютний провал (0 з ${difficulty} усп.)`
        : `Провал (${totalSuccesses} з ${difficulty} усп. — можливий успіх ціною втрат)`,
    outcomeType: 'fail',
  };
}

export const VtmPage: React.FC = () => {
  const [clanFilter, setClanFilter] = useState<'all' | 'core' | 'outsider'>('all');
  const [selectedClanId, setSelectedClanId] = useState<string>('brujah');
  const [poolSize, setPoolSize] = useState<number>(6);
  const [hungerLevel, setHungerLevel] = useState<number>(2);
  const [difficulty, setDifficulty] = useState<number>(3);
  const [lastRoll, setLastRoll] = useState<PoolRollResult | null>(null);
  const [rouseResult, setRouseResult] = useState<{ val: number; success: boolean } | null>(null);

  const visibleClans = useMemo(() => {
    if (clanFilter === 'all') return VTM_CLANS;
    return VTM_CLANS.filter((c) => c.category === clanFilter);
  }, [clanFilter]);

  const activeClan = useMemo(() => {
    return visibleClans.find((c) => c.id === selectedClanId) || visibleClans[0] || VTM_CLANS[0];
  }, [visibleClans, selectedClanId]);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleRollPool = () => {
    setLastRoll(evaluateVtmPool(poolSize, hungerLevel, difficulty));
  };

  const handleRouseCheck = () => {
    const val = roll(10);
    setRouseResult({ val, success: val >= 6 });
  };

  return (
    <div className="bg-[#0b090c] text-stone-200 pb-16">
      {/* Nocturnal Hero Banner */}
      <section className="relative overflow-hidden border-b border-red-950/60 bg-[#0b090c]">
        {/* Gothic Cathedral & Ankh Silhouette SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-64 w-full opacity-25 text-red-950"
        >
          <path
            fill="currentColor"
            d="M0,320 L0,210 L40,210 L40,145 L62,115 L84,145 L84,225 L130,225 L130,175 L170,175 L170,240 L215,240 L215,105 L240,70 L265,105 L265,205 L315,205 L315,150 L370,150 L370,230 L435,230 L435,120 L460,58 L485,120 L485,200 L560,200 L560,130 L585,40 L610,130 L610,210 L680,210 L680,140 L735,140 L735,220 L795,220 L795,95 L825,65 L855,95 L855,195 L920,195 L920,155 L980,155 L980,235 L1045,235 L1045,115 L1070,82 L1095,115 L1095,205 L1155,205 L1155,165 L1200,165 L1200,320 Z"
          />
        </svg>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-red-950/25 via-[#0b090c]/85 to-[#0b090c]" />

        <div className="relative z-10 mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-red-400">
            Світ Пітьми · 5-та редакція · Особистісний і політичний жах
          </p>
          <h1
            className="mt-3 max-w-2xl font-display font-bold text-white"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)', lineHeight: 1.08 }}
          >
            Вампіри: Маскарад
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-stone-300">
            Настільна рольова гра про безсмертних хижаків у сучасному світі, що з останніх сил
            тримаються за залишки людяності, ведуть приховану війну за владу та борються зі
            спрагою внутрішнього Звіра.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => jumpTo('vtm-mechanics')}
              className="inline-flex items-center gap-2 rounded-lg bg-red-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              <span>Ключові механіки</span>
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => jumpTo('vtm-generator')}
              className="inline-flex items-center gap-2 rounded-lg border border-stone-700 bg-stone-900/85 px-5 py-2.5 text-sm font-medium text-stone-200 hover:border-red-500/50 hover:text-red-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Users className="h-4 w-4" />
              <span>Генератор персонажів</span>
            </button>
          </div>
        </div>
      </section>

      {/* Section Jump Bar */}
      <div className="border-b border-stone-800 bg-[#121014]">
        <div className="mx-auto flex max-w-5xl items-center gap-2 overflow-x-auto px-5 py-3 sm:px-8">
          {PAGE_NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => jumpTo(link.id)}
              className="rounded-lg border border-stone-800 bg-stone-900/90 px-3 py-1.5 text-xs font-medium text-stone-300 hover:border-red-500/50 hover:text-red-300 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl px-5 pt-12 sm:px-8 space-y-16">
        {/* 01. Setting: World of Darkness */}
        <section id="vtm-setting" className="scroll-mt-24 space-y-6">
          <div className="border-b border-red-900/40 pb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-400">
              01. Сетінг
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Світ Пітьми та ночі сучасності
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-stone-300">
              Події розгортаються у похмурому дзеркалі нашого сьогодення. Смертні живуть звичним
              життям під прицілом камер та новинних стрічок, не підозрюючи, що містом керують
              безсмертні Кревні, які переховують своє існування за завісою Маскараду.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {VTM_SETTING_PILLARS.map((pillar) => (
              <article
                key={pillar.term}
                className="rounded-xl border border-stone-800 bg-[#141116] p-5 space-y-2"
              >
                <p className="text-xs font-medium text-red-300/90">{pillar.subtitle}</p>
                <h3 className="font-display text-xl font-bold text-white">{pillar.term}</h3>
                <p className="text-sm leading-relaxed text-stone-300">{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 02. Sects & Six Traditions */}
        <section id="vtm-sects" className="scroll-mt-24 space-y-8">
          <div className="border-b border-red-900/40 pb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-400">
              02. Суспільство Кревних
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Секти, політика та Шість Традицій
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-stone-300">
              Смертельні загрози Другої Інквізиції та масовий відхід старійшин на Поклик розкололи
              безсмертне суспільство. Кожен Кревний змушений обирати бік або ризикувати виживанням
              наодинці.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {VTM_SECTS.map((sect) => (
              <article
                key={sect.name}
                className="rounded-xl border border-stone-800 bg-[#141116] p-6 space-y-3"
              >
                <div>
                  <p className="text-xs text-red-300/90">{sect.subtitle}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">{sect.name}</h3>
                </div>
                <p className="text-sm leading-relaxed text-stone-300">{sect.description}</p>
                <div className="border-t border-stone-800/90 pt-3 text-xs text-stone-400">
                  <span className="font-semibold text-stone-300">Ключові інституції: </span>
                  {sect.keyRoles.join(' · ')}
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-xl border border-stone-800 bg-[#141116] p-6 space-y-4">
            <div className="flex flex-col gap-1 border-b border-stone-800 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-xl font-bold text-red-200">
                Шість Традицій Камарильї
              </h3>
              <span className="text-xs text-stone-400">
                Неписаний закон, що утримує Кревних від знищення
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {VTM_TRADITIONS.map((tr) => (
                <div key={tr.number} className="space-y-1">
                  <p className="font-display text-base font-bold text-white">
                    <span className="font-mono text-red-400 mr-2 tabular-nums">{tr.number}.</span>
                    {tr.name}
                  </p>
                  <p className="text-sm leading-relaxed text-stone-300">{tr.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03. Clans & Disciplines */}
        <section id="vtm-clans" className="scroll-mt-24 space-y-8">
          <div className="border-b border-red-900/40 pb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-400">
              03. Родоводи ночі
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Клани, Позакланові та Дисципліни
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-stone-300">
              Кров кожного з семи основних кланів дарує три фірмові Дисципліни, але несе унікальне
              Прокляття та Клановий примус. Поза цією системою стоять Каїтифи та Рідкокровці.
            </p>
          </div>

          {/* Interactive Clan Selector */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-stone-800 bg-[#141116] p-1">
                {[
                  { id: 'all', label: 'Усі (9)' },
                  { id: 'core', label: 'Основні клани (7)' },
                  { id: 'outsider', label: 'Каїтифи й Рідкокровці (2)' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      const next = tab.id as 'all' | 'core' | 'outsider';
                      setClanFilter(next);
                      const firstMatch =
                        next === 'all'
                          ? VTM_CLANS[0]
                          : VTM_CLANS.find((c) => c.category === next);
                      if (firstMatch) setSelectedClanId(firstMatch.id);
                    }}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      clanFilter === tab.id
                        ? 'bg-red-900 text-white'
                        : 'text-stone-400 hover:text-stone-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <span className="text-xs text-stone-400">
                Оберіть клан, щоб переглянути Дисципліни та Прокляття
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2 content-start">
                {visibleClans.map((clan) => {
                  const active = activeClan.id === clan.id;
                  return (
                    <button
                      key={clan.id}
                      type="button"
                      onClick={() => setSelectedClanId(clan.id)}
                      className={`rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-red-500/70 bg-red-950/35 text-white'
                          : 'border-stone-800 bg-[#141116] text-stone-300 hover:border-stone-700 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={getClanSymbolUrl(clan.id)}
                          alt={clan.name}
                          referrerPolicy="no-referrer"
                          className="h-7 w-7 shrink-0 object-contain invert opacity-85"
                        />
                        <div className="min-w-0">
                          <p className="font-display text-base font-bold">{clan.name}</p>
                          <p className="mt-0.5 text-[11px] text-stone-400 truncate">
                            {clan.disciplines.join(' · ')}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <article className="lg:col-span-7 rounded-xl border border-stone-800 bg-[#141116] p-6 space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-stone-800 pb-3">
                  <div>
                    <p className="text-xs text-red-300">{activeClan.epithets}</p>
                    <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                      {activeClan.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-stone-300">
                      {activeClan.archetypeRole}
                    </p>
                  </div>
                  <img
                    src={getClanSymbolUrl(activeClan.id)}
                    alt={activeClan.name}
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 shrink-0 object-contain invert opacity-90"
                  />
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-stone-300">
                  {activeClan.summary}
                </p>

                <dl className="space-y-3 border-t border-stone-800 pt-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-red-300">
                      Кланові Дисципліни
                    </dt>
                    <dd className="mt-0.5 font-medium text-white">
                      {activeClan.disciplines.join(' · ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-red-300">
                      Прокляття клану
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-stone-300">{activeClan.bane}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-red-300">
                      Клановий примус · {activeClan.compulsion}
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-stone-300">
                      {activeClan.compulsionEffect}
                    </dd>
                  </div>
                </dl>
              </article>
            </div>
          </div>

          {/* All Disciplines Overview */}
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-red-200">
              Усі Дисципліни базової книги
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {VTM_DISCIPLINES.map((disc) => (
                <div
                  key={disc.name}
                  className="rounded-xl border border-stone-800 bg-[#141116] p-4 space-y-1.5"
                >
                  <p className="text-xs text-red-300/90">{disc.focus}</p>
                  <h4 className="font-display text-lg font-bold text-white">{disc.name}</h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-stone-300">
                    {disc.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04. Core Mechanics: Storyteller System + Dice Simulator */}
        <section id="vtm-mechanics" className="scroll-mt-24 space-y-8">
          <div className="border-b border-red-900/40 pb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-400">
              04. Основи механіки
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Система Оповідача: к10, Складність та Шкали
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-stone-300">
              Грою править оповідь, а кістки кидають лише тоді, коли дія ризикована або драматична.
              Набір формується з Характеристики й Навички (або Дисципліни) у десятигранних кістках
              (к10).
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-stone-800 bg-[#141116] p-6 space-y-3">
              <h3 className="font-display text-xl font-bold text-white">
                Перевірки, Успіхи та Критичні пари
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-stone-300">
                <li>
                  <strong className="text-white">Цільове число завжди 6+:</strong> кожна кістка
                  зі значенням 6–9 дає 1 успіх; «10» («0» на к10) — це 1 успіх і шанс на
                  критичний результат.
                </li>
                <li>
                  <strong className="text-red-300">Критичний успіх:</strong> кожна пара десяток
                  (00) рахується за <span className="font-mono tabular-nums">4</span> успіхи разом
                  і додає оповідної переваги.
                </li>
                <li>
                  <strong className="text-white">Надлишок і ціна втрат:</strong> успіхи понад
                  складність посилюють ефект або шкоду. Якщо бракує успіхів, але є хоча б один —
                  Оповідач може запропонувати вдалу перевірку ціною втрат.
                </li>
                <li>
                  <strong className="text-white">Прискорення гри:</strong> при наборі вдвічі
                  більшому за складність діє автоматично вдала перевірка; Оповідач також може
                  «взяти половину» набору противника у протистояннях.
                </li>
              </ul>
            </article>

            <article className="rounded-xl border border-stone-800 bg-[#141116] p-6 space-y-3">
              <h3 className="font-display text-xl font-bold text-white">
                Шкали Здоров’я, Сили волі та Ушкодження
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-stone-300">
                <li>
                  <strong className="text-white">Здоров’я = Витривалість + 3</strong> ·{' '}
                  <strong className="text-white">Сила волі = Витримка + Рішучість</strong>.
                </li>
                <li>
                  <strong className="text-red-300">Легкі (/) та Важкі (X) ушкодження:</strong>{' '}
                  вампіри ділять навпіл легкі фізичні ушкодження від кулаків чи звичайних куль,
                  округлюючи вниз. Вогонь, сонячне світло та кігті надприродних істот завдають
                  важких ушкоджень.
                </li>
                <li>
                  <strong className="text-white">Витрата Сили волі:</strong> позначте 1 легке
                  ушкодження сили волі, щоб перекинути до 3 звичайних кісток (але ніколи кістки
                  Голоду!) або на 1 хід приборкати шаленство.
                </li>
                <li>
                  <strong className="text-white">Спеціалізації й Командна робота:</strong>{' '}
                  відповідна спеціалізація додає <span className="font-mono">+1</span> кістку;
                  помічники в команді додають по <span className="font-mono">+1</span> кістці до
                  найбільшого набору.
                </li>
              </ul>
            </article>
          </div>

          {/* Difficulties Table + Interactive Dice Pool Roller */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 rounded-xl border border-stone-800 bg-[#141116] p-5 space-y-3">
              <h3 className="font-display text-lg font-bold text-white">Шкала складності</h3>
              <div className="divide-y divide-stone-800/80 text-xs sm:text-sm">
                {VTM_DIFFICULTIES.map((row) => (
                  <div key={row.level} className="py-2 flex items-start gap-3">
                    <span className="font-mono font-bold text-red-300 w-7 shrink-0 tabular-nums">
                      {row.level}
                    </span>
                    <div>
                      <span className="font-semibold text-white">{row.name}</span>
                      <span className="text-stone-400"> — {row.example}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-red-900/40 bg-[#161116] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Інтерактивний симулятор кидка VtM 5e
                  </h3>
                  <p className="text-xs text-stone-400">
                    Звичайні к10 замінюються червоними кістками Голоду (до розміру набору)
                  </p>
                </div>
                {lastRoll && (
                  <button
                    type="button"
                    onClick={() => setLastRoll(null)}
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-700 px-2.5 py-1 text-xs text-stone-300 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Скинути</span>
                  </button>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-stone-400 mb-1.5">
                    Набір кісток (к10):{' '}
                    <span className="font-mono font-bold text-white tabular-nums">{poolSize}</span>
                  </label>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPoolSize((v) => Math.max(1, v - 1))}
                      className="rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-sm font-bold text-stone-200 hover:border-red-500/50 cursor-pointer"
                    >
                      −
                    </button>
                    <span className="flex-1 text-center font-mono text-base font-bold text-white tabular-nums">
                      {poolSize}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPoolSize((v) => Math.min(15, v + 1))}
                      className="rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-sm font-bold text-stone-200 hover:border-red-500/50 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-400 mb-1.5">
                    Голод (0–5):{' '}
                    <span className="font-mono font-bold text-red-400 tabular-nums">
                      {hungerLevel}
                    </span>
                  </label>
                  <div className="flex items-center gap-1">
                    {[0, 1, 2, 3, 4, 5].map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => setHungerLevel(h)}
                        className={`flex-1 rounded-md border py-1.5 font-mono text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                          hungerLevel === h
                            ? 'border-red-500 bg-red-900 text-white'
                            : 'border-stone-700 bg-stone-900 text-stone-300 hover:border-stone-500'
                        }`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-400 mb-1.5">
                    Складність:{' '}
                    <span className="font-mono font-bold text-white tabular-nums">
                      {difficulty}
                    </span>
                  </label>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setDifficulty((v) => Math.max(1, v - 1))}
                      className="rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-sm font-bold text-stone-200 hover:border-red-500/50 cursor-pointer"
                    >
                      −
                    </button>
                    <span className="flex-1 text-center font-mono text-base font-bold text-white tabular-nums">
                      {difficulty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDifficulty((v) => Math.min(7, v + 1))}
                      className="rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-sm font-bold text-stone-200 hover:border-red-500/50 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleRollPool}
                  className="inline-flex items-center gap-2 rounded-lg bg-red-900 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Dices className="h-4 w-4" />
                  <span>Кинути набір ({poolSize} к10)</span>
                </button>
                <button
                  type="button"
                  onClick={handleRouseCheck}
                  className="inline-flex items-center gap-2 rounded-lg border border-stone-700 bg-stone-900 px-4 py-2 text-xs font-semibold text-stone-200 hover:border-red-500/50 hover:text-red-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Droplets className="h-4 w-4 text-red-400" />
                  <span>Звірка Збурення (1 к10)</span>
                </button>
              </div>

              {lastRoll && (
                <div className="space-y-3 rounded-lg border border-stone-800 bg-[#0e0c10] p-4">
                  <p
                    className={`text-sm font-semibold ${
                      lastRoll.outcomeType === 'messy' || lastRoll.outcomeType === 'beast-fail'
                        ? 'text-red-300'
                        : lastRoll.outcomeType === 'crit' || lastRoll.outcomeType === 'success'
                        ? 'text-amber-200'
                        : 'text-stone-300'
                    }`}
                  >
                    {lastRoll.outcomeLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {lastRoll.normalDice.map((d, idx) => (
                      <div
                        key={`n-${idx}`}
                        title={`Звичайна кістка: ${d}`}
                        className="flex flex-col items-center gap-0.5 rounded-md border border-stone-800 bg-stone-950/90 px-1.5 py-1"
                      >
                        <img
                          src={getNormalDieIcon(d)}
                          alt={String(d)}
                          referrerPolicy="no-referrer"
                          className="h-6 w-6 object-contain"
                        />
                        <span className="font-mono text-[10px] font-bold text-stone-300 tabular-nums">
                          {d}
                        </span>
                      </div>
                    ))}
                    {lastRoll.hungerDice.map((d, idx) => (
                      <div
                        key={`h-${idx}`}
                        title={`Кістка Голоду: ${d}`}
                        className="flex flex-col items-center gap-0.5 rounded-md border border-red-900/70 bg-red-950/50 px-1.5 py-1"
                      >
                        <img
                          src={getHungerDieIcon(d)}
                          alt={String(d)}
                          referrerPolicy="no-referrer"
                          className="h-6 w-6 object-contain"
                        />
                        <span className="font-mono text-[10px] font-bold text-red-300 tabular-nums">
                          {d}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-stone-400">
                    Темні кубики — звичайні · Червоні кубики — кістки Голоду
                  </p>
                </div>
              )}

              {rouseResult && (
                <div className="rounded-lg border border-stone-800 bg-[#0e0c10] px-4 py-2.5 text-xs text-stone-200">
                  <span className="font-semibold text-red-300">Звірка Збурення: </span>
                  <span className="font-mono font-bold tabular-nums">[{rouseResult.val}]</span> —{' '}
                  {rouseResult.success
                    ? 'Успіх (6+): Голод залишається без змін.'
                    : 'Провал (1–5): Голод зростає на +1.'}
                </div>
              )}
            </div>
          </div>

          {/* 9 Attributes & 27 Skills */}
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-stone-800 bg-[#141116] p-5 space-y-4">
              <h3 className="font-display text-lg font-bold text-white">9 Характеристик</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {VTM_ATTRIBUTES.map((cat) => (
                  <div key={cat.group}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-red-300 mb-1.5">
                      {cat.group}
                    </p>
                    <ul className="space-y-1 text-sm text-stone-300">
                      {cat.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-stone-800 bg-[#141116] p-5 space-y-4">
              <h3 className="font-display text-lg font-bold text-white">27 Навичок</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {VTM_SKILLS.map((cat) => (
                  <div key={cat.group}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-red-300 mb-1.5">
                      {cat.group}
                    </p>
                    <ul className="space-y-1 text-xs sm:text-sm text-stone-300">
                      {cat.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 05. Hunger, Compulsions & Frenzy */}
        <section id="vtm-hunger" className="scroll-mt-24 space-y-8">
          <div className="border-b border-red-900/40 pb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-400">
              05. Серце 5-ї редакції
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Голод, Кістки Голоду, Примуси та Шаленство
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-stone-300">
              Замість старого запасу очок крові у 5-й редакції діє шкала Голоду від 0 до 5.
              Коли ви пробуджуєтеся на заході сонця чи збурюєте Кров, ризикуєте посилити потяг
              Звіра.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <article className="rounded-xl border border-stone-800 bg-[#141116] p-5 space-y-2">
              <h3 className="font-display text-lg font-bold text-red-300">
                Звірка Збурення (Rouse Check)
              </h3>
              <p className="text-sm leading-relaxed text-stone-300">
                Щовечора при пробудженні, для Рум’янцю життя, зцілення чи активації сил Дисциплін
                кидається 1 к10. На 6+ Голод не росте; на 1–5 — Голод +1. За Голоду 5 свідомо
                Збурювати Кров неможливо.
              </p>
            </article>

            <article className="rounded-xl border border-stone-800 bg-[#141116] p-5 space-y-2">
              <h3 className="font-display text-lg font-bold text-red-300">
                Брутальний критичний і Звіриний провал
              </h3>
              <p className="text-sm leading-relaxed text-stone-300">
                Пара десяток із кісткою Голоду — <strong className="text-white">Брутальний критичний результат</strong>{' '}
                (успіх через жорстокість, Пляму чи зрив Маскараду). Невдалий кидок із «1» на кістці
                Голоду — <strong className="text-white">Звіриний провал</strong> і пробудження
                Примусу.
              </p>
            </article>

            <article className="rounded-xl border border-stone-800 bg-[#141116] p-5 space-y-2">
              <h3 className="font-display text-lg font-bold text-red-300">
                Три види Шаленства
              </h3>
              <p className="text-sm leading-relaxed text-stone-300">
                <strong className="text-white">Люте</strong> (образа, напад на котерію),{' '}
                <strong className="text-white">Голодне</strong> (спрага при Голоді 4–5 і виді
                крові) та <strong className="text-white">Панічне / Ротшрек</strong> (вогонь чи
                сонце). Опір: Сила волі + 1/3 Людяності. Можна «осідлати хвилю».
              </p>
            </article>
          </div>

          <div className="rounded-xl border border-stone-800 bg-[#141116] p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-800 pb-3">
              <h3 className="font-display text-xl font-bold text-white">
                Таблиця випадкових Примусів (к10)
              </h3>
              <span className="text-xs text-stone-400">
                Спрацьовують при Звіриному провалі; силу волі не можна витратити на ігнорування
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {VTM_COMPULSIONS.map((c) => (
                <div key={c.name} className="space-y-1">
                  <p className="font-display text-base font-bold text-white">
                    <span className="font-mono text-red-400 mr-2 tabular-nums">{c.roll}</span>
                    {c.name}
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-stone-300">{c.rule}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06. Blood Potency, Resonance & Humanity */}
        <section id="vtm-blood-humanity" className="scroll-mt-24 space-y-8">
          <div className="border-b border-red-900/40 pb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-400">
              06. Прокляття й Мораль
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Сила Крові, Резонанс і Шкала Людяності
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-stone-300">
              Покоління задає межі могутності віте, емоційний стан смертних забарвлює Резонанс крові,
              а Людяність, Переконання й Опори не дають персонажу перетворитися на бездумного
              упиря.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-stone-800 bg-[#141116] p-6 space-y-3">
              <div className="flex items-center gap-2 text-red-300">
                <Flame className="h-4 w-4" />
                <h3 className="font-display text-xl font-bold text-white">
                  Покоління, Сила Крові та Вразливості
                </h3>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-stone-300">
                <li>
                  <strong className="text-white">Сила Крові (0–10):</strong> визначає бонус до
                  Сплеску Крові, кількість зцілених ушкоджень за звірку Збурення, бонусні кістки
                  Дисциплін і Згубність Прокляття, але ускладнює втамування Голоду тваринами чи
                  пакетами крові.
                </li>
                <li>
                  <strong className="text-white">Рум’янець життя:</strong> 1 звірка Збурення
                  повертає тепло шкіри, пульс та людський вигляд на ніч.
                </li>
                <li>
                  <strong className="text-white">Кровні пута й Гулі:</strong> тричі випита віте з
                  вени формує міцні Пута (міць до 6); смертний чи тварина, напоєна віте, стає
                  безсмертним гулем із силою Дисципліни 1-го рівня.
                </li>
                <li>
                  <strong className="text-red-300">Діаблері й Остаточна смерть:</strong> осушення
                  іншого вампіра дає досвід і шанс знизити Покоління ціною Людяності та чорних
                  прожилок в аурі.
                </li>
              </ul>
            </article>

            <article className="rounded-xl border border-stone-800 bg-[#141116] p-6 space-y-3">
              <div className="flex items-center gap-2 text-red-300">
                <Shield className="h-4 w-4" />
                <h3 className="font-display text-xl font-bold text-white">
                  Людяність, Переконання, Опори й Плями
                </h3>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-stone-300">
                <li>
                  <strong className="text-white">Опори й Переконання:</strong> 1–3 смертних, які
                  втілюють особисті моральні межі персонажа. Їхнє псування чи загибель завдає
                  додаткових Плям.
                </li>
                <li>
                  <strong className="text-white">Плями та Каяття:</strong> порушення Принципів
                  хроніки чи жорстокість залишають Плями справа наліво на шкалі Людяності (0–10).
                  Наприкінці сесії кидаються незайняті комірки — хоча б 1 успіх (6+) зберігає
                  Людяність.
                </li>
                <li>
                  <strong className="text-red-300">Деградація та Васайл:</strong> переповнення
                  шкали Плямами дає стан ослаблення (−2 кістки) і важкі ушкодження Сили волі. На
                  Людяності 0 персонаж стає упирем під контролем Оповідача.
                </li>
                <li>
                  <strong className="text-white">Утамування Голоду до 0:</strong> досягається лише
                  повним осушенням (убивством) людини.
                </li>
              </ul>
            </article>
          </div>

          <div className="rounded-xl border border-stone-800 bg-[#141116] p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-800 pb-3">
              <h3 className="font-display text-xl font-bold text-white">
                Резонанс крові та Чотири рідини
              </h3>
              <span className="text-xs text-stone-400">
                Темпераменти: Врівноважений · Швидкоминучий · Інтенсивний · Різкий (Дискразія)
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {VTM_RESONANCES.map((res) => (
                <div key={res.name} className="space-y-1.5">
                  <p className="font-display text-base font-bold text-red-200">{res.name}</p>
                  <p className="text-xs leading-relaxed text-stone-300">{res.emotions}</p>
                  <p className="text-[11px] font-medium text-stone-400 pt-1 border-t border-stone-800/80">
                    {res.disciplines}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07. Predator Types & Coterie */}
        <section id="vtm-hunting-coterie" className="scroll-mt-24 space-y-8">
          <div className="border-b border-red-900/40 pb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-400">
              07. Полювання та Команда
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Типи хижака та Володіння котерії
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-stone-300">
              Кожен Кревний виробив власний спосіб добувати кров, що формує його стартові навички й
              Дисципліни. У місті гравці об’єднуються в котерію, спільно утримуючи Володіння та
              інтригуючи через систему Послуг.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {VTM_PREDATOR_TYPES.map((pred) => (
              <article
                key={pred.name}
                className="rounded-xl border border-stone-800 bg-[#141116] p-5 space-y-2"
              >
                <h3 className="font-display text-lg font-bold text-white">{pred.name}</h3>
                <p className="text-sm leading-relaxed text-stone-300">{pred.method}</p>
                <p className="pt-2 border-t border-stone-800/90 text-xs text-red-200/90">
                  {pred.bonuses}
                </p>
              </article>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-xl border border-stone-800 bg-[#141116] p-5 space-y-2">
              <h3 className="font-display text-lg font-bold text-white">
                Володіння котерії (Шас · Лен · Портильйон)
              </h3>
              <p className="text-sm leading-relaxed text-stone-300">
                Спільна територія групи описується трьома рисами: <strong className="text-white">Шас</strong>{' '}
                (багатство мисливських угідь), <strong className="text-white">Лен</strong> (політичне
                впливове охоплення) та <strong className="text-white">Портильйон</strong> (безпека від
                ворогів, Інквізиції й сонячного вторгнення).
              </p>
            </article>

            <article className="rounded-xl border border-stone-800 bg-[#141116] p-5 space-y-2">
              <h3 className="font-display text-lg font-bold text-white">
                Мапа зв’язків, Аркуші світу та Меморіам
              </h3>
              <p className="text-sm leading-relaxed text-stone-300">
                Кожна хроніка спирається на <strong className="text-white">Мапу зв’язків</strong>{' '}
                (сіри, опора, вороги й союзники), модульні <strong className="text-white">Аркуші світу</strong>{' '}
                (прив’язка до канонічних постатей й подій), флешбеки <strong className="text-white">Меморіаму</strong>{' '}
                та міжсесійні <strong className="text-white">Проєкти</strong>.
              </p>
            </article>
          </div>
        </section>

        {/* 08. Interactive VtM 5e Character Generator */}
        <section id="vtm-generator" className="scroll-mt-24 space-y-6">
          <div className="border-b border-red-900/40 pb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-red-400">
              08. Створення Кревного
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Інтерактивний генератор персонажів VtM 5e
            </h2>
            <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-stone-300">
              Створіть вампіра за 5 кроків, пройдіть тест походження на 15 запитань, миттєво
              згенеруйте випадкового героя та роздрукуйте офіційний двосторінковий бланк A4.
            </p>
          </div>

          <VtmCharacterGenerator />
        </section>
      </div>
    </div>
  );
};

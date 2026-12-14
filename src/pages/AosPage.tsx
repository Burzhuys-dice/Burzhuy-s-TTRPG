import React, { useState } from 'react';
import { BookOpen, ChevronDown, Compass, Sparkles, Users } from 'lucide-react';
import { AosSubtab } from '../config/sections';
import homeData from '../data/home.json';
import howToPlayData from '../data/howToPlay.json';
import { NavigateFn, SiteSection } from '../types/site';
import { resolveMediaUrl } from '../utils/paths';
import { RichText } from '../components/RichText';
import { SectionRenderer } from '../components/SectionRenderer';
import { LorePage } from './LorePage';
import { PregensPage } from './PregensPage';
import { TalentsPage } from './TalentsPage';

interface AosPageProps {
  activeSubtab: AosSubtab;
  onSelectSubtab: (tab: AosSubtab) => void;
  onNavigate: NavigateFn;
}

const homeSections = homeData as SiteSection[];
const howToPlaySections = howToPlayData as SiteSection[];

// Sections S7..S11 and S13 are Age of Sigmar: Soulbound specific rules (skipping S12 legacy buttons)
const aosRuleSections = [
  ...howToPlaySections.slice(7, 12),
  ...howToPlaySections.slice(13),
];

const SUBTABS: { id: AosSubtab; label: string; icon: React.ReactNode }[] = [
  { id: 'rules', label: 'Правила системи', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'lore', label: 'Лор світу', icon: <Compass className="h-4 w-4" /> },
  { id: 'pregens', label: 'Прегени (31)', icon: <Users className="h-4 w-4" /> },
  { id: 'talents', label: 'Таланти та дива', icon: <Sparkles className="h-4 w-4" /> },
];

export const AosPage: React.FC<AosPageProps> = ({
  activeSubtab,
  onSelectSubtab,
  onNavigate,
}) => {
  const [prologueOpen, setPrologueOpen] = useState(false);
  const prologueSection = homeSections[0];
  const prologueParagraphs = prologueSection?.rows[0]?.[0] || [];

  return (
    <div className="pb-16">
      {/* AoS Hero Banner */}
      <section className="relative overflow-hidden bg-stone-950 text-stone-100">
        <div
          className="absolute inset-0 bg-cover bg-right opacity-55"
          style={{
            backgroundImage: `url("${resolveMediaUrl(
              prologueSection?.bgImage || '/media/images/home_02.png'
            )}")`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/90 to-stone-950/55" />

        <div className="relative z-10 mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            Ігрова система · Смертні Краї
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white">
            Age of Sigmar: Soulbound
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-stone-200">
            Ви — Пов’язані Душі, герої смертних та безсмертних народів, покликані об’єднатися у
            ватагу, щоб утримати крихкий світанок цивілізації у Смертних Краях.
          </p>

          {prologueParagraphs.length > 0 && (
            <div className="mt-5">
              <button
                type="button"
                onClick={() => setPrologueOpen((o) => !o)}
                aria-expanded={prologueOpen}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-400/30 bg-stone-900/75 px-4 py-2 text-xs font-semibold text-amber-200 hover:bg-stone-800/90 transition-colors cursor-pointer"
              >
                <span>{prologueOpen ? 'Сховати пролог світу' : 'Читати пролог Епохи Зігмара'}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${prologueOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {prologueOpen && (
                <div className="mt-4 max-w-3xl space-y-3 rounded-xl border border-white/15 bg-stone-950/80 p-5 backdrop-blur-sm">
                  {prologueParagraphs.map((block, idx) =>
                    block.type === 'paragraph' ? (
                      <p
                        key={idx}
                        className={
                          idx === prologueParagraphs.length - 1
                            ? 'font-display text-lg font-semibold text-amber-200 pt-1'
                            : 'text-sm leading-relaxed text-stone-200'
                        }
                      >
                        <RichText runs={block.runs} onNavigate={onNavigate} lightText />
                      </p>
                    ) : null
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* AoS Sub-Navigation Tabs */}
      <div className="sticky top-[57px] z-30 border-b border-stone-200 bg-[#FBF9F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-5 py-3 sm:px-8">
          {SUBTABS.map((tab) => {
            const isActive = activeSubtab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectSubtab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-amber-900 text-[#FBF9F5] shadow-xs'
                    : 'border border-stone-200 bg-white text-stone-700 hover:border-amber-800/40 hover:text-stone-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Subtab Content */}
      {activeSubtab === 'rules' && (
        <div className="mx-auto max-w-5xl px-5 pt-10 sm:px-8 space-y-10">
          {aosRuleSections.map((sec) => (
            <SectionRenderer key={sec.id} section={sec} onNavigate={onNavigate} />
          ))}

          {/* Quick next steps within AoS */}
          <div className="grid gap-4 border-t border-stone-200 pt-8 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => onSelectSubtab('lore')}
              className="rounded-xl border border-stone-200 bg-white p-5 text-left hover:border-amber-800/40 transition-colors cursor-pointer"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">Далі</p>
              <p className="mt-1 font-display text-lg font-bold text-stone-900">Лор Смертних Країв</p>
              <p className="mt-1 text-xs text-stone-600">8 Країв, боги та хронологія</p>
            </button>
            <button
              type="button"
              onClick={() => onSelectSubtab('pregens')}
              className="rounded-xl border border-stone-200 bg-white p-5 text-left hover:border-amber-800/40 transition-colors cursor-pointer"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">Персонажі</p>
              <p className="mt-1 font-display text-lg font-bold text-stone-900">Готові прегени</p>
              <p className="mt-1 text-xs text-stone-600">31 архетип з усіх фракцій</p>
            </button>
            <button
              type="button"
              onClick={() => onSelectSubtab('talents')}
              className="rounded-xl border border-stone-200 bg-white p-5 text-left hover:border-amber-800/40 transition-colors cursor-pointer"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">Довідник</p>
              <p className="mt-1 font-display text-lg font-bold text-stone-900">Таланти та дива</p>
              <p className="mt-1 text-xs text-stone-600">Пошук по 93 талантах і 75 дивах</p>
            </button>
          </div>
        </div>
      )}

      {activeSubtab === 'lore' && <LorePage onNavigate={onNavigate} />}
      {activeSubtab === 'pregens' && <PregensPage onNavigate={onNavigate} />}
      {activeSubtab === 'talents' && <TalentsPage />}
    </div>
  );
};

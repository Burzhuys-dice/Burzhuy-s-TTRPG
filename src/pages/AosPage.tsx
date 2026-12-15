import React, { useState } from 'react';
import { BookOpen, ChevronDown, Compass, FileText, Sparkles, Users } from 'lucide-react';
import { AosSubtab } from '../config/sections';
import homeData from '../data/home.json';
import howToPlayData from '../data/howToPlay.json';
import { NavigateFn, SiteSection } from '../types/site';
import { resolveMediaUrl } from '../utils/paths';
import { RichText } from '../components/RichText';
import { SectionRenderer } from '../components/SectionRenderer';
import { AoSMiniGuide } from '../components/aos/AoSMiniGuide';
import { DnFormatExplainer } from '../components/aos/DnFormatExplainer';
import { FirstSessionCheatSheet } from '../components/aos/FirstSessionCheatSheet';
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

// Sections S7..S11 are core AoS basics, S13 is advanced combat/GM rules (skipping S12 legacy buttons)
const aosBasicRuleSections = howToPlaySections.slice(7, 12);
const aosAdvancedRuleSections = howToPlaySections.slice(13);

const SUBTABS: { id: AosSubtab; label: string; icon: React.ReactNode }[] = [
  { id: 'rules', label: 'Правила системи', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'cheatsheet', label: 'Шпаргалка сесії', icon: <FileText className="h-4 w-4" /> },
  { id: 'lore', label: 'Лор світу', icon: <Compass className="h-4 w-4" /> },
  { id: 'pregens', label: 'Прегени (31)', icon: <Users className="h-4 w-4" /> },
  { id: 'talents', label: 'Таланти та дива', icon: <Sparkles className="h-4 w-4" /> },
];

const RULES_JUMP_LINKS = [
  { label: 'Основні правила', targetId: 'aos-core-rules' },
  { label: 'Формат DN X:Y', targetId: 'aos-dn-basics' },
  { label: 'Міні-довідник світу', targetId: 'aos-mini-guide' },
  { label: 'Бій і просунуті правила', targetId: 'aos-advanced-rules' },
];

export const AosPage: React.FC<AosPageProps> = ({
  activeSubtab,
  onSelectSubtab,
  onNavigate,
}) => {
  const [prologueOpen, setPrologueOpen] = useState(false);
  const prologueSection = homeSections[0];
  const prologueParagraphs = prologueSection?.rows[0]?.[0] || [];

  const scrollToRuleSection = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pb-16">
      {/* AoS Hero Banner */}
      <section className="no-print relative overflow-hidden bg-stone-950 text-stone-100">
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
            загін, щоб утримати крихкий світанок цивілізації у Смертних Краях.
          </p>

          {prologueParagraphs.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setPrologueOpen((o) => !o)}
                aria-expanded={prologueOpen}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-400/30 bg-stone-900/75 px-4 py-2 text-xs font-semibold text-amber-200 hover:bg-stone-800/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{prologueOpen ? 'Сховати пролог світу' : 'Читати пролог Епохи Зігмара'}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${prologueOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {activeSubtab !== 'cheatsheet' && (
                <button
                  type="button"
                  onClick={() => onSelectSubtab('cheatsheet')}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-700 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Шпаргалка першої сесії</span>
                </button>
              )}
            </div>
          )}

          {prologueOpen && prologueParagraphs.length > 0 && (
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
      </section>

      {/* AoS Sub-Navigation Tabs */}
      <div className="no-print sticky top-[57px] z-30 border-b border-stone-200 bg-[#FBF9F5]/95 backdrop-blur-md">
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
        <div>
          {/* Quick Jump Bar inside Rules */}
          <div className="no-print border-b border-stone-200 bg-[#F5F1E9]/90 backdrop-blur-sm">
            <div className="mx-auto flex max-w-5xl items-center gap-2 overflow-x-auto px-5 py-3 sm:px-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 whitespace-nowrap shrink-0 mr-1">
                Навігація:
              </span>
              {RULES_JUMP_LINKS.map((item) => (
                <button
                  key={item.targetId}
                  type="button"
                  onClick={() => scrollToRuleSection(item.targetId)}
                  className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-amber-800/40 hover:text-amber-900 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onSelectSubtab('cheatsheet')}
                className="rounded-lg border border-amber-900/30 bg-amber-900/10 px-3 py-1.5 text-xs font-semibold text-amber-950 hover:bg-amber-900/15 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Шпаргалка сесії →
              </button>
            </div>
          </div>

          <div className="mx-auto max-w-5xl px-5 pt-10 sm:px-8 space-y-10">
            {/* Core AoS Rules Sections */}
            <div id="aos-core-rules" className="scroll-mt-24 space-y-10">
              {aosBasicRuleSections.map((sec) => (
                <SectionRenderer key={sec.id} section={sec} onNavigate={onNavigate} />
              ))}
            </div>

            {/* Concise DN X:Y and The Basics interactive breakdown */}
            <DnFormatExplainer />

            {/* 2-minute AoS World & Glossary Mini-Guide */}
            <AoSMiniGuide onNavigate={onNavigate} />

            {/* Advanced Combat & Interaction Collapsible */}
            <div id="aos-advanced-rules" className="scroll-mt-24 space-y-10">
              {aosAdvancedRuleSections.map((sec) => (
                <SectionRenderer key={sec.id} section={sec} onNavigate={onNavigate} />
              ))}
            </div>

            {/* Updated First-Game Quick Navigation Cards */}
            <div className="border-t border-stone-200 pt-8">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-stone-500">
                Що відкрити під час першої гри
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <button
                  type="button"
                  onClick={() => onSelectSubtab('cheatsheet')}
                  className="rounded-xl border border-amber-900/25 bg-[#F5F1E9] p-5 text-left hover:border-amber-800/50 transition-colors cursor-pointer"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-900">
                    За столом
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-stone-900">
                    Шпаргалка сесії
                  </p>
                  <p className="mt-1 text-xs text-stone-600">
                    Дії в бою, Сходинка, шкода й ресурси
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectSubtab('lore')}
                  className="rounded-xl border border-stone-200 bg-white p-5 text-left hover:border-amber-800/40 transition-colors cursor-pointer"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                    Світ
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-stone-900">
                    Лор Смертних Країв
                  </p>
                  <p className="mt-1 text-xs text-stone-600">8 Країв, боги та хронологія</p>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectSubtab('pregens')}
                  className="rounded-xl border border-stone-200 bg-white p-5 text-left hover:border-amber-800/40 transition-colors cursor-pointer"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                    Персонажі
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-stone-900">Готові прегени</p>
                  <p className="mt-1 text-xs text-stone-600">31 архетип з усіх фракцій</p>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectSubtab('talents')}
                  className="rounded-xl border border-stone-200 bg-white p-5 text-left hover:border-amber-800/40 transition-colors cursor-pointer"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                    Довідник
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-stone-900">
                    Таланти та дива
                  </p>
                  <p className="mt-1 text-xs text-stone-600">Пошук по 93 талантах і 75 дивах</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSubtab === 'cheatsheet' && <FirstSessionCheatSheet onNavigate={onNavigate} />}
      {activeSubtab === 'lore' && <LorePage onNavigate={onNavigate} />}
      {activeSubtab === 'pregens' && <PregensPage onNavigate={onNavigate} />}
      {activeSubtab === 'talents' && <TalentsPage />}
    </div>
  );
};

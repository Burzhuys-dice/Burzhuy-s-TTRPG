import React from 'react';
import loreData from '../data/lore.json';
import { NavigateFn, SiteSection } from '../types/site';
import { SectionRenderer } from '../components/SectionRenderer';

interface LorePageProps {
  onNavigate: NavigateFn;
}

const sections = loreData as SiteSection[];

const JUMP_ITEMS = [
  { label: 'Смертні Краї', index: 0 },
  { label: 'Хронологія', index: 2 },
  { label: '8 Країв', index: 4 },
  { label: 'Боги Хаосу', index: 14 },
  { label: 'Боги Порядку', index: 15 },
  { label: 'Пов’язані Душі', index: 21 },
  { label: 'Раси Порядку', index: 23 },
];

export const LorePage: React.FC<LorePageProps> = ({ onNavigate }) => {
  const scrollToSection = (secId: string) => {
    const el = document.getElementById(secId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pb-16">
      {/* Quick Jump Ribbon */}
      <div className="border-b border-stone-200 bg-[#F5F1E9]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center gap-2 overflow-x-auto px-5 py-3 sm:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 whitespace-nowrap shrink-0 mr-2">
            Розділи:
          </span>
          {JUMP_ITEMS.map((item) => {
            const target = sections[item.index];
            if (!target) return null;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollToSection(target.id)}
                className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-amber-800/40 hover:text-amber-900 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sections */}
      <div className="mx-auto max-w-5xl px-5 pt-10 sm:px-8 space-y-10">
        {sections.map((sec) => (
          <SectionRenderer key={sec.id} section={sec} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
};

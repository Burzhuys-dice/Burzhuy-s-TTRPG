import React, { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import pregensData from '../data/pregens.json';
import { NavigateFn, SiteSection } from '../types/site';
import { SectionRenderer } from '../components/SectionRenderer';

interface PregensPageProps {
  onNavigate: NavigateFn;
}

const allSections = pregensData as SiteSection[];

const FACTION_NAMES = [
  'Вільні міста',
  'Грозовикуті вічні',
  'Сильванети',
  'Кхарадронські володарі',
  'Глибиннороджені Ідонети',
  'Пломеборці',
  'Доньки Кхейна',
  'Люмінетські краєволодарі',
];

export const PregensPage: React.FC<PregensPageProps> = ({ onNavigate }) => {
  const [tocOpen, setTocOpen] = useState(false);

  // Filter out the trailing Google Sites raw TOC section if present
  const contentSections = useMemo(() => {
    return allSections.filter((sec) => {
      const firstBlock = sec.rows[0]?.[0]?.[0];
      if (firstBlock?.type === 'heading' && firstBlock.text.includes('Перехід до розділу')) {
        return false;
      }
      return true;
    });
  }, []);

  const factionAnchors = useMemo(() => {
    const found: { label: string; sectionId: string }[] = [];
    for (const sec of contentSections) {
      for (const row of sec.rows) {
        for (const col of row) {
          for (const block of col) {
            if (block.type === 'heading') {
              const clean = block.text.replace(/\s+/g, ' ').trim();
              const matched = FACTION_NAMES.find(
                (f) => clean.toLowerCase() === f.toLowerCase()
              );
              if (matched) {
                found.push({ label: matched, sectionId: sec.id });
              }
            }
          }
        }
      }
    }
    return found;
  }, [contentSections]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTocOpen(false);
  };

  return (
    <div className="pb-16">
      {/* Sticky Faction Quick-Jump Bar */}
      <div className="border-b border-stone-200 bg-[#F5F1E9]/95 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl px-5 py-3 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Фракції персонажів ({factionAnchors.length})
            </span>
            <button
              type="button"
              onClick={() => setTocOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 hover:text-amber-700 sm:hidden cursor-pointer"
            >
              <span>Оберіть фракцію</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${tocOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div
            className={`mt-2.5 flex-wrap gap-2 ${
              tocOpen ? 'flex' : 'hidden sm:flex'
            }`}
          >
            {factionAnchors.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => scrollToSection(item.sectionId)}
                className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-amber-800/40 hover:text-amber-900 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="mx-auto max-w-5xl px-5 pt-10 sm:px-8 space-y-12">
        {contentSections.map((sec) => (
          <SectionRenderer key={sec.id} section={sec} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
};

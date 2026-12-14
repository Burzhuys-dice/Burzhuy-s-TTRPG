import React, { useState } from 'react';
import { Download, Eye, FileText, X } from 'lucide-react';
import guideData from '../data/bladesGuide.json';
import { resolveMediaUrl } from '../utils/paths';

interface GuideRun {
  text: string;
  bold: boolean;
  italic: boolean;
}

interface GuideListItem {
  title: string | null;
  runs: GuideRun[];
}

type GuideNode =
  | { type: 'section'; id: string; items: GuideNode[] }
  | { type: 'subsection'; id: string; items: GuideNode[] }
  | { type: 'heading'; level: number; id: string; text: string }
  | { type: 'paragraph'; runs: GuideRun[] }
  | { type: 'list'; ordered: boolean; items: GuideListItem[] }
  | { type: 'grid'; cols: number; cards: GuideNode[][] }
  | { type: 'card'; items: GuideNode[] };

interface SheetItem {
  title: string;
  file: string;
  filename: string;
}

const sections = guideData.sections as GuideNode[];
const sheets = guideData.sheets as SheetItem[];

const NAV_LINKS = [
  { id: 'setting', label: 'Світ Гри' },
  { id: 'system', label: 'Механіка' },
  { id: 'doskvol', label: 'Досквол' },
  { id: 'characters', label: 'Персонажі' },
  { id: 'crew', label: 'Команда' },
  { id: 'districts', label: 'Райони' },
  { id: 'playbooks-pdf', label: 'Буклети (PDF)' },
];

const renderRuns = (runs: GuideRun[]) =>
  runs.map((r, i) => {
    const cls = [r.bold ? 'font-semibold text-amber-200' : '', r.italic ? 'italic' : '']
      .filter(Boolean)
      .join(' ');
    return cls ? (
      <span key={i} className={cls}>
        {r.text}
      </span>
    ) : (
      <React.Fragment key={i}>{r.text}</React.Fragment>
    );
  });

const GuideNodeRenderer: React.FC<{ node: GuideNode }> = ({ node }) => {
  switch (node.type) {
    case 'section':
      return (
        <section id={node.id} className="scroll-mt-28 space-y-5">
          {node.items.map((item, idx) => (
            <GuideNodeRenderer key={idx} node={item} />
          ))}
        </section>
      );

    case 'subsection':
      return (
        <div id={node.id} className="mt-10 scroll-mt-28 space-y-5">
          {node.items.map((item, idx) => (
            <GuideNodeRenderer key={idx} node={item} />
          ))}
        </div>
      );

    case 'heading':
      if (node.level === 2) {
        return (
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-red-300 border-b border-red-400/30 pb-2.5">
            {node.text}
          </h2>
        );
      }
      if (node.level === 3) {
        return (
          <h3 className="font-display text-xl sm:text-2xl font-bold text-amber-300">
            {node.text}
          </h3>
        );
      }
      return <h4 className="font-display text-lg font-bold text-amber-200">{node.text}</h4>;

    case 'paragraph':
      return <p className="text-base leading-relaxed text-stone-300">{renderRuns(node.runs)}</p>;

    case 'list': {
      const Tag = node.ordered ? 'ol' : 'ul';
      return (
        <Tag
          className={`space-y-4 ${
            node.ordered ? 'list-decimal pl-6 marker:text-red-400 marker:font-bold' : 'list-disc pl-5 marker:text-red-400'
          } text-stone-300`}
        >
          {node.items.map((li, i) => (
            <li key={i} className="space-y-1 pl-1">
              {li.title && (
                <h4 className="font-display text-lg font-semibold text-amber-200">{li.title}</h4>
              )}
              <p className="text-sm sm:text-base leading-relaxed text-stone-300">
                {renderRuns(li.runs)}
              </p>
            </li>
          ))}
        </Tag>
      );
    }

    case 'grid':
      return (
        <div
          className={`grid gap-5 ${
            node.cols === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {node.cards.map((cardNodes, i) => (
            <React.Fragment key={i}>
              {cardNodes.map((cn, j) => (
                <GuideNodeRenderer key={j} node={cn} />
              ))}
            </React.Fragment>
          ))}
        </div>
      );

    case 'card':
      return (
        <div className="rounded-xl border border-stone-800 bg-stone-900/90 p-5 space-y-3">
          {node.items.map((item, idx) => (
            <GuideNodeRenderer key={idx} node={item} />
          ))}
        </div>
      );
  }
};

export const BladesPage: React.FC = () => {
  const [previewSheet, setPreviewSheet] = useState<SheetItem | null>(null);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-stone-950 text-stone-200 pb-16">
      {/* Doskvol Hero Banner with Custom Gothic Skyline SVG */}
      <section className="relative overflow-hidden border-b border-stone-800 bg-stone-950">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 280"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full opacity-25 text-stone-800"
        >
          <path
            fill="currentColor"
            d="M0,280 L0,180 L45,180 L45,120 L70,95 L95,120 L95,195 L140,195 L140,140 L185,140 L185,205 L220,205 L220,85 L250,65 L280,85 L280,175 L330,175 L330,130 L390,130 L390,200 L435,200 L435,105 L465,105 L465,55 L480,35 L495,55 L495,155 L550,155 L550,190 L610,190 L610,115 L665,115 L665,170 L720,170 L720,80 L760,80 L760,185 L815,185 L815,135 L875,135 L875,195 L930,195 L930,90 L955,60 L980,90 L980,165 L1045,165 L1045,125 L1110,125 L1110,190 L1160,190 L1160,145 L1200,145 L1200,280 Z"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-red-400">
            Клинки в Темряві · Довідник для початківців
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-white">
            {guideData.heroTitle}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-stone-300">
            {guideData.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Section Jump Bar */}
      <div className="border-b border-stone-800 bg-stone-900/95">
        <div className="mx-auto flex max-w-5xl items-center gap-2 overflow-x-auto px-5 py-3 sm:px-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => jumpTo(link.id)}
              className="rounded-lg border border-stone-700 bg-stone-800/70 px-3 py-1.5 text-xs font-medium text-stone-200 hover:border-red-400/50 hover:text-red-300 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Guide Content */}
      <div className="mx-auto max-w-5xl px-5 pt-10 sm:px-8 space-y-14">
        {sections.map((sec, idx) => (
          <GuideNodeRenderer key={idx} node={sec} />
        ))}

        {/* Local PDF Playbooks Section */}
        <section id="playbooks-pdf" className="scroll-mt-28 space-y-6 pt-4">
          <div className="border-b border-red-400/30 pb-2.5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-red-300">
              Буклети персонажів (PDF)
            </h2>
            <p className="mt-1.5 text-sm text-stone-400">
              Усі 7 україномовних аркушів персонажів збережені локально — їх можна переглянути прямо
              тут або завантажити для друку.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sheets.map((sheet) => (
              <div
                key={sheet.file}
                className="flex flex-col justify-between rounded-xl border border-stone-800 bg-stone-900 p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-red-950/70 p-2.5 text-red-300 shrink-0">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{sheet.title}</h3>
                    <p className="mt-0.5 text-xs text-stone-400 break-all">{sheet.filename}</p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewSheet(sheet)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-xs font-medium text-stone-200 hover:bg-stone-700 transition-colors cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Переглянути</span>
                  </button>
                  <a
                    href={resolveMediaUrl(sheet.file)}
                    download={sheet.filename}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-red-900 px-3 py-2 text-xs font-medium text-white hover:bg-red-800 transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Завантажити</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Inline PDF Preview Modal */}
      {previewSheet && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setPreviewSheet(null)}
        >
          <div
            className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-stone-700 bg-stone-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-800 px-5 py-3.5">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {previewSheet.title}
                </h3>
                <p className="text-xs text-stone-400">{previewSheet.filename}</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={resolveMediaUrl(previewSheet.file)}
                  download={previewSheet.filename}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-red-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-800 transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Завантажити PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewSheet(null)}
                  aria-label="Закрити перегляд"
                  className="rounded-lg p-2 text-stone-400 hover:bg-stone-800 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <iframe
              src={resolveMediaUrl(previewSheet.file)}
              title={previewSheet.title}
              className="h-full w-full flex-1 bg-stone-800"
            />
          </div>
        </div>
      )}
    </div>
  );
};

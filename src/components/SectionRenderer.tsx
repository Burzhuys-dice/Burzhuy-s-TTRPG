import React, { useState } from 'react';
import { ChevronDown, ArrowRight, ImageOff } from 'lucide-react';
import { ContentBlock, NavigateFn, SiteSection } from '../types/site';
import { resolveMediaUrl } from '../utils/paths';
import { RichText } from './RichText';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex min-h-[180px] w-full flex-col items-center justify-center rounded-xl border border-stone-200 bg-stone-100 p-6 text-center text-stone-500">
        <ImageOff className="mb-2 h-6 w-6 opacity-60" />
        <span className="text-xs font-medium">{alt || 'Зображення'}</span>
      </div>
    );
  }

  return (
    <img
      src={resolveMediaUrl(src)}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

interface CollapsibleBlockProps {
  title: string;
  blocks: ContentBlock[];
  onNavigate: NavigateFn;
  lightText?: boolean;
  defaultOpen?: boolean;
}

const CollapsibleBlock: React.FC<CollapsibleBlockProps> = ({
  title,
  blocks,
  onNavigate,
  lightText = false,
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className={`rounded-xl border transition-colors ${
        lightText
          ? 'border-white/20 bg-stone-950/65 text-stone-100 backdrop-blur-sm'
          : 'border-stone-200 bg-white text-stone-800 shadow-xs'
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
      >
        <span
          className={`font-display text-xl sm:text-2xl font-semibold ${
            lightText ? 'text-amber-200' : 'text-stone-900'
          }`}
        >
          {title}
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          } ${lightText ? 'text-amber-200' : 'text-stone-500'}`}
        />
      </button>

      {open && (
        <div
          className={`border-t px-5 py-5 space-y-4 ${
            lightText ? 'border-white/15' : 'border-stone-100'
          }`}
        >
          {blocks.map((block, i) => (
            <BlockRenderer
              key={i}
              block={block}
              onNavigate={onNavigate}
              lightText={lightText}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface BlockRendererProps {
  block: ContentBlock;
  onNavigate: NavigateFn;
  lightText?: boolean;
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({
  block,
  onNavigate,
  lightText = false,
}) => {
  switch (block.type) {
    case 'heading': {
      const anchorId = block.id ? block.id.replace(/_l$/, '') : undefined;
      if (block.level === 1) {
        return (
          <h1
            id={anchorId}
            className={`font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight scroll-mt-24 ${
              lightText ? 'text-white' : 'text-stone-900'
            }`}
          >
            <RichText runs={block.runs} onNavigate={onNavigate} lightText={lightText} />
          </h1>
        );
      }
      if (block.level === 2) {
        return (
          <h2
            id={anchorId}
            className={`font-display text-xl sm:text-2xl font-semibold tracking-tight scroll-mt-24 ${
              lightText ? 'text-amber-200' : 'text-stone-900'
            }`}
          >
            <RichText runs={block.runs} onNavigate={onNavigate} lightText={lightText} />
          </h2>
        );
      }
      return (
        <h3
          id={anchorId}
          className={`font-display text-lg sm:text-xl font-semibold scroll-mt-24 ${
            lightText ? 'text-amber-100' : 'text-stone-800'
          }`}
        >
          <RichText runs={block.runs} onNavigate={onNavigate} lightText={lightText} />
        </h3>
      );
    }

    case 'paragraph':
      return (
        <p
          className={`text-[15px] sm:text-base leading-relaxed ${
            lightText ? 'text-stone-200' : 'text-stone-700'
          }`}
        >
          <RichText runs={block.runs} onNavigate={onNavigate} lightText={lightText} />
        </p>
      );

    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <ListTag
          className={`space-y-2.5 pl-5 text-[15px] sm:text-base leading-relaxed ${
            block.ordered ? 'list-decimal' : 'list-disc'
          } ${lightText ? 'text-stone-200 marker:text-amber-300' : 'text-stone-700 marker:text-amber-800'}`}
        >
          {block.items.map((itemRuns, i) => (
            <li key={i} className="pl-1">
              <RichText runs={itemRuns} onNavigate={onNavigate} lightText={lightText} />
            </li>
          ))}
        </ListTag>
      );
    }

    case 'image':
      return (
        <figure className="overflow-hidden rounded-xl border border-stone-200/80 bg-stone-100 shadow-xs">
          <ImageWithFallback
            src={block.src}
            alt={block.alt}
            className="w-full h-auto object-cover"
          />
        </figure>
      );

    case 'button': {
      const isInternal = block.href.startsWith('/');
      return (
        <button
          type="button"
          onClick={() => {
            if (isInternal) {
              onNavigate(block.href);
            } else {
              window.open(block.href, '_blank', 'noopener,noreferrer');
            }
          }}
          className="group flex w-full items-center justify-between gap-4 rounded-xl border border-amber-900/20 bg-amber-900 px-5 py-4 text-left text-sm sm:text-base font-medium text-[#FBF9F5] shadow-xs transition-all hover:bg-amber-800 cursor-pointer"
        >
          <span>{block.text}</span>
          <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
        </button>
      );
    }

    case 'collapsible':
      return (
        <CollapsibleBlock
          title={block.title}
          blocks={block.blocks}
          onNavigate={onNavigate}
          lightText={lightText}
        />
      );
  }
};

interface SectionRendererProps {
  section: SiteSection;
  onNavigate: NavigateFn;
  defaultLight?: boolean;
}

export const SectionRenderer: React.FC<SectionRendererProps> = ({
  section,
  onNavigate,
  defaultLight = false,
}) => {
  const hasBg = Boolean(section.bgImage);
  const isDarkTheme = hasBg || section.classes.includes('O13XJf') || defaultLight;

  if (hasBg) {
    return (
      <section
        id={section.id}
        className="relative overflow-hidden rounded-2xl border border-stone-800/40 bg-stone-950 shadow-sm scroll-mt-24"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${resolveMediaUrl(section.bgImage!)}")` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/78 via-stone-950/72 to-stone-950/88" />
        <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-12 space-y-8">
          {section.rows.map((row, rIdx) => (
            <div
              key={rIdx}
              className={`grid gap-8 ${
                row.length >= 3
                  ? 'md:grid-cols-3'
                  : row.length === 2
                  ? 'md:grid-cols-2 items-start'
                  : 'grid-cols-1'
              }`}
            >
              {row.map((col, cIdx) => (
                <div key={cIdx} className="space-y-4">
                  {col.map((block, bIdx) => (
                    <BlockRenderer
                      key={bIdx}
                      block={block}
                      onNavigate={onNavigate}
                      lightText={true}
                    />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id={section.id}
      className={`scroll-mt-24 ${
        isDarkTheme ? 'rounded-2xl bg-stone-900 px-6 py-8 sm:px-10 sm:py-10 text-stone-100' : ''
      }`}
    >
      <div className="space-y-8">
        {section.rows.map((row, rIdx) => (
          <div
            key={rIdx}
            className={`grid gap-8 ${
              row.length >= 3
                ? 'md:grid-cols-3'
                : row.length === 2
                ? 'md:grid-cols-2 items-start'
                : 'grid-cols-1'
            }`}
          >
            {row.map((col, cIdx) => (
              <div key={cIdx} className="space-y-4">
                {col.map((block, bIdx) => (
                  <BlockRenderer
                    key={bIdx}
                    block={block}
                    onNavigate={onNavigate}
                    lightText={isDarkTheme}
                  />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

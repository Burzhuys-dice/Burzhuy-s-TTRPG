import React from 'react';
import { NavigateFn, TextRun } from '../types/site';

interface RichTextProps {
  runs: TextRun[];
  onNavigate?: NavigateFn;
  lightText?: boolean;
}

export const RichText: React.FC<RichTextProps> = ({ runs, onNavigate, lightText = false }) => {
  return (
    <>
      {runs.map((run, idx) => {
        if (run.text === '\n') {
          return <br key={idx} />;
        }

        const className = [
          run.bold ? (lightText ? 'font-semibold text-white' : 'font-semibold text-stone-900') : '',
          run.italic ? 'italic' : '',
        ]
          .filter(Boolean)
          .join(' ');

        if (run.href) {
          if (run.href.startsWith('/') && onNavigate) {
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onNavigate(run.href!)}
                className={`underline underline-offset-4 transition-colors cursor-pointer ${
                  lightText
                    ? 'text-amber-300 hover:text-amber-200'
                    : 'text-amber-800 hover:text-amber-950'
                } ${className}`}
              >
                {run.text}
              </button>
            );
          }

          if (run.href.startsWith('#')) {
            return (
              <a
                key={idx}
                href={run.href}
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(run.href!.slice(1));
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`underline underline-offset-4 transition-colors ${
                  lightText
                    ? 'text-amber-300 hover:text-amber-200'
                    : 'text-amber-800 hover:text-amber-950'
                } ${className}`}
              >
                {run.text}
              </a>
            );
          }

          return (
            <a
              key={idx}
              href={run.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`underline underline-offset-4 transition-colors ${
                lightText
                  ? 'text-amber-300 hover:text-amber-200'
                  : 'text-amber-800 hover:text-amber-950'
              } ${className}`}
            >
              {run.text}
            </a>
          );
        }

        return className ? (
          <span key={idx} className={className}>
            {run.text}
          </span>
        ) : (
          <React.Fragment key={idx}>{run.text}</React.Fragment>
        );
      })}
    </>
  );
};

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TOP_NAV_SECTIONS, TopSectionId } from '../config/sections';
import { NavigateFn } from '../types/site';

interface HeaderProps {
  currentSection: TopSectionId;
  onNavigate: NavigateFn;
}

export const Header: React.FC<HeaderProps> = ({ currentSection, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: string) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FBF9F5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          className="font-display text-lg font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 hover:text-amber-900 transition-colors cursor-pointer"
        >
          Буржуйські Настілки
        </button>

        {/* Zone 2: Top-level Registry Navigation Links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Головна навігація">
          {TOP_NAV_SECTIONS.map((item) => {
            const isActive = currentSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-amber-900 font-semibold'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-amber-800 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (currentSection !== 'start') {
                handleLinkClick('/');
                setTimeout(() => {
                  document
                    .getElementById('systems-directory')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 60);
              } else {
                document
                  .getElementById('systems-directory')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-[#FBF9F5] hover:bg-stone-800 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Усі системи
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg p-2 text-stone-700 hover:bg-stone-200/70 transition-colors cursor-pointer min-h-[44px] min-w-[44px]"
            aria-label={mobileOpen ? 'Закрити меню' : 'Відкрити меню'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-200 bg-[#FBF9F5] px-5 py-4 space-y-1">
          {TOP_NAV_SECTIONS.map((item) => {
            const isActive = currentSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`block w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-amber-900/10 text-amber-950 font-semibold'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};

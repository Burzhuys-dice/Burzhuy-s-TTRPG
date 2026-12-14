import React from 'react';
import { TOP_NAV_SECTIONS } from '../config/sections';
import { NavigateFn } from '../types/site';

interface FooterProps {
  onNavigate: NavigateFn;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-stone-200 bg-[#F5F1E9] text-stone-600">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-base font-bold text-stone-900">
            Буржуйські Настілки
          </p>
          <p className="mt-1 text-xs text-stone-500">
            Україномовний довідник з настільних рольових ігор
          </p>
        </div>

        <nav
          className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-stone-600"
          aria-label="Навігація підвалу"
        >
          {TOP_NAV_SECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.route)}
              className="hover:text-stone-900 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  AosSubtab,
  buildHashUrl,
  ParsedRoute,
  resolveSectionRoute,
  TopSectionId,
} from './config/sections';
import { AosPage } from './pages/AosPage';
import { BladesPage } from './pages/BladesPage';
import { MorkBorgPage } from './pages/MorkBorgPage';
import { StartPage } from './pages/StartPage';
import { VtmPage } from './pages/VtmPage';
import { getInitialParsedRoute } from './utils/paths';

const SECTION_TITLES: Record<TopSectionId, string> = {
  start: 'Буржуйські Настілки — Правила НРІ та Системи',
  aos: 'Age of Sigmar: Soulbound — Буржуйські Настілки',
  blades: 'Клинки в пітьмі — Буржуйські Настілки',
  morkborg: 'MÖRK BORG — Буржуйські Настілки',
  vtm: 'Вампіри: Маскарад (VtM 5e) — Буржуйські Настілки',
};

export default function App() {
  const [parsedRoute, setParsedRoute] = useState<ParsedRoute>(() => getInitialParsedRoute());

  useEffect(() => {
    document.title = SECTION_TITLES[parsedRoute.section];
  }, [parsedRoute.section]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '');
      setParsedRoute(hash ? resolveSectionRoute(hash) : { section: 'start' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (rawRoute: string, anchorId?: string) => {
    const resolved = resolveSectionRoute(rawRoute);
    setParsedRoute(resolved);

    const targetHash = buildHashUrl(resolved.section, resolved.subtab);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }

    if (anchorId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(anchorId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectAosSubtab = (subtab: AosSubtab) => {
    setParsedRoute({ section: 'aos', subtab });
    const targetHash = buildHashUrl('aos', subtab);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Header currentSection={parsedRoute.section} onNavigate={navigate} />

      <main className="flex-1">
        {parsedRoute.section === 'start' && <StartPage onNavigate={navigate} />}
        {parsedRoute.section === 'aos' && (
          <AosPage
            activeSubtab={(parsedRoute.subtab as AosSubtab) || 'rules'}
            onSelectSubtab={handleSelectAosSubtab}
            onNavigate={navigate}
          />
        )}
        {parsedRoute.section === 'blades' && <BladesPage />}
        {parsedRoute.section === 'morkborg' && <MorkBorgPage />}
        {parsedRoute.section === 'vtm' && <VtmPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

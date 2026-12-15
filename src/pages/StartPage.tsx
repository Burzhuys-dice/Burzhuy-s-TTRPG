import React from 'react';
import { ArrowRight, BookOpen, Check } from 'lucide-react';
import { SYSTEMS_REGISTRY } from '../config/sections';
import homeData from '../data/home.json';
import { NavigateFn, SiteSection } from '../types/site';
import { resolveMediaUrl } from '../utils/paths';
import { GeneralTtrpgGuide } from '../components/GeneralTtrpgGuide';

interface StartPageProps {
  onNavigate: NavigateFn;
}

const homeSections = homeData as SiteSection[];

export const StartPage: React.FC<StartPageProps> = ({ onNavigate }) => {
  const welcomeSection = homeSections[1];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-stone-950 text-stone-100">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{
            backgroundImage: `url("${resolveMediaUrl(
              welcomeSection?.bgImage || '/media/images/home_03.png'
            )}")`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/88 to-stone-950/65" />

        <div className="relative z-10 mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            Буржуйські Настілки · Стартовий путівник
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-3xl sm:text-5xl font-bold text-white">
            Вітаю у світі настільних рольових ігор
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-stone-200">
            Мене звати Микита, і тут зібрано все необхідне для старту: базові принципи НРІ,
            правила, лор та довідники за конкретними ігровими системами.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollTo('general-nri-rules')}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-600 transition-colors cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              <span>Загальні правила НРІ</span>
            </button>
            <button
              type="button"
              onClick={() => scrollTo('systems-directory')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-stone-100 hover:bg-white/15 transition-colors cursor-pointer"
            >
              <span>Обрати систему</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* General TTRPG Rules */}
      <section
        id="general-nri-rules"
        className="mx-auto max-w-5xl px-5 pt-12 sm:px-8 sm:pt-16 scroll-mt-24"
      >
        <div className="mb-10 border-b border-stone-200 pb-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
            Базові основи
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
            Загальні правила для гри в НРІ
          </h2>
          <p className="mt-1.5 text-sm text-stone-600">
            Якщо ви вперше знайомитеся з настільними рольовими іграми — почніть з цього розділу.
          </p>
        </div>

        <GeneralTtrpgGuide />
      </section>

      {/* Extensible Systems Directory */}
      <section
        id="systems-directory"
        className="mx-auto max-w-5xl px-5 pt-14 sm:px-8 sm:pt-20 scroll-mt-24"
      >
        <div className="mb-8 border-b border-stone-200 pb-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
            Ігрові системи
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
            Оберіть систему для гри
          </h2>
          <p className="mt-1.5 text-sm text-stone-600">
            Окремі сторінки систем із власними правилами, світоглядом, персонажами та матеріалами.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {SYSTEMS_REGISTRY.map((sys) => {
            const isCrimson = sys.theme === 'crimson';
            const isMorkBorg = sys.theme === 'morkborg';
            const isVtm = sys.theme === 'vtm';
            const isDarkCard = isCrimson || isMorkBorg || isVtm;
            return (
              <article
                key={sys.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border transition-all ${
                  isMorkBorg
                    ? 'border-[#fee715]/30 bg-[#0b0b0b] text-stone-100 hover:border-[#fee715]'
                    : isVtm
                    ? 'border-red-900/40 bg-[#0d0a0f] text-stone-100 hover:border-red-500/60'
                    : isCrimson
                    ? 'border-stone-800 bg-stone-900 text-stone-100 hover:border-red-500/40'
                    : 'border-stone-200 bg-white text-stone-900 hover:border-amber-800/40 shadow-xs'
                }`}
              >
                <div>
                  {sys.coverImage ? (
                    <div className="relative h-44 w-full overflow-hidden bg-stone-950">
                      <img
                        src={resolveMediaUrl(sys.coverImage)}
                        alt={sys.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/35 to-transparent" />
                      <div className="absolute bottom-3 left-5 right-5">
                        <p
                          className={`text-[11px] font-semibold uppercase tracking-widest ${
                            isMorkBorg ? 'text-[#fee715]' : 'text-amber-300'
                          }`}
                        >
                          {sys.tagline}
                        </p>
                        <h3 className="mt-0.5 font-display text-2xl font-bold text-white">
                          {sys.title}
                        </h3>
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`relative flex h-44 w-full flex-col justify-end overflow-hidden border-b p-5 ${
                        isVtm
                          ? 'border-red-950/60 bg-gradient-to-br from-[#0b090c] via-[#1a0d13] to-red-950/50'
                          : 'border-stone-800 bg-gradient-to-br from-stone-950 via-stone-900 to-red-950/40'
                      }`}
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 600 120"
                        preserveAspectRatio="none"
                        className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full ${
                          isVtm ? 'opacity-30 text-red-950' : 'opacity-25 text-stone-950'
                        }`}
                      >
                        <path
                          fill="currentColor"
                          d="M0,120 L0,75 L35,75 L35,45 L50,30 L65,45 L65,85 L105,85 L105,55 L140,55 L140,90 L175,90 L175,35 L195,20 L215,35 L215,80 L265,80 L265,50 L315,50 L315,85 L360,85 L360,40 L380,22 L400,40 L400,75 L455,75 L455,55 L505,55 L505,85 L555,85 L555,48 L600,48 L600,120 Z"
                        />
                      </svg>
                      <div className="relative z-10">
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-red-300">
                          {sys.tagline}
                        </p>
                        <h3 className="mt-0.5 font-display text-2xl font-bold text-white">
                          {sys.title}
                        </h3>
                      </div>
                    </div>
                  )}

                  <div className="p-6 space-y-4">
                    <p
                      className={`text-sm leading-relaxed ${
                        isDarkCard ? 'text-stone-300' : 'text-stone-600'
                      }`}
                    >
                      {sys.description}
                    </p>

                    <ul className="space-y-2">
                      {sys.highlights.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2.5 text-xs sm:text-sm ${
                            isDarkCard ? 'text-stone-300' : 'text-stone-700'
                          }`}
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isMorkBorg
                                ? 'text-[#fee715]'
                                : isCrimson || isVtm
                                ? 'text-red-400'
                                : 'text-amber-800'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(sys.route)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                      isMorkBorg
                        ? 'bg-[#fee715] text-black hover:bg-[#ffe000]'
                        : isCrimson || isVtm
                        ? 'bg-red-900 text-white hover:bg-red-800'
                        : 'bg-amber-900 text-[#FBF9F5] hover:bg-amber-800'
                    }`}
                  >
                    <span>Перейти до {sys.navLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};

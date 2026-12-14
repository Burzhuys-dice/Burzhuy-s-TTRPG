import React, { useMemo, useState } from 'react';
import { Search, Sparkles, BookOpen, X } from 'lucide-react';
import data from '../data/talentsAndMiracles.json';
import { MiracleItem, TalentItem } from '../types/site';

const talentsData = data.talents as TalentItem[];
const miraclesData = data.miracles as MiracleItem[];

const CATEGORY_ORDER = [
  'Усі',
  'ЗАГАЛЬНІ',
  'БОЙОВІ',
  'МАГІЧНІ',
  'РЕЛІГІЙНІ',
  'КРАДІЙСЬКІ / ХИТРІ',
  'СОЦІАЛЬНІ',
  'КРАФТОВІ / ТЕХНОЛОГІЧНІ',
  'СПЕЦІАЛЬНІ / РАСОВІ',
];

export const TalentsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'talents' | 'miracles'>('talents');
  const [talentCategory, setTalentCategory] = useState<string>('Усі');
  const [miracleGod, setMiracleGod] = useState<string>('Усі');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const availableCategories = useMemo(() => {
    const present = new Set<string>();
    talentsData.forEach((t) => (t.categories || []).forEach((c) => present.add(c)));
    const ordered = CATEGORY_ORDER.filter((c) => c === 'Усі' || present.has(c));
    present.forEach((c) => {
      if (!ordered.includes(c)) ordered.push(c);
    });
    return ordered;
  }, []);

  const availableGods = useMemo(() => {
    const gods = Array.from(new Set(miraclesData.map((m) => m.god))).sort((a, b) =>
      a.localeCompare(b, 'uk')
    );
    return ['Усі', ...gods];
  }, []);

  const filteredTalents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return talentsData.filter((t) => {
      const matchCat =
        talentCategory === 'Усі' || (t.categories && t.categories.includes(talentCategory));
      if (!matchCat) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.requirements.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      );
    });
  }, [talentCategory, searchQuery]);

  const filteredMiracles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return miraclesData.filter((m) => {
      const matchGod = miracleGod === 'Усі' || m.god === miracleGod;
      if (!matchGod) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.god.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q)
      );
    });
  }, [miracleGod, searchQuery]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 pb-16">
      {/* Header */}
      <div className="border-b border-stone-200 pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
          Age of Sigmar: Soulbound · Довідник
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-stone-900">
          Таланти та Дива
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-stone-600">
          Повний інтерактивний каталог із {talentsData.length} талантів та {miraclesData.length} див
          богів Смертних Країв із фільтрацією та миттєвим пошуком.
        </p>

        {/* Tab Switch + Search */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex items-center gap-1 rounded-xl bg-stone-200/70 p-1 self-start">
            <button
              type="button"
              onClick={() => setActiveTab('talents')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'talents'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>Таланти ({talentsData.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('miracles')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'miracles'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              <span>Дива ({miraclesData.length})</span>
            </button>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeTab === 'talents' ? 'Пошук за назвою чи описом...' : 'Пошук дива чи бога...'
              }
              className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-9 pr-9 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-800 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Очистити пошук"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap gap-2">
        {activeTab === 'talents'
          ? availableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setTalentCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  talentCategory === cat
                    ? 'bg-amber-900 text-white'
                    : 'border border-stone-200 bg-white text-stone-700 hover:border-amber-800/40'
                }`}
              >
                {cat}
              </button>
            ))
          : availableGods.map((god) => (
              <button
                key={god}
                type="button"
                onClick={() => setMiracleGod(god)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  miracleGod === god
                    ? 'bg-amber-900 text-white'
                    : 'border border-stone-200 bg-white text-stone-700 hover:border-amber-800/40'
                }`}
              >
                {god}
              </button>
            ))}
      </div>

      {/* Results Count */}
      <p className="mt-4 text-xs text-stone-500 tabular-nums">
        Знайдено:{' '}
        <span className="font-semibold text-stone-700">
          {activeTab === 'talents' ? filteredTalents.length : filteredMiracles.length}
        </span>
      </p>

      {/* Grid */}
      {activeTab === 'talents' ? (
        filteredTalents.length === 0 ? (
          <div className="mt-8 rounded-xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
            Талантів за вашим запитом не знайдено.
          </div>
        ) : (
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredTalents.map((t, idx) => (
              <article
                key={`${t.name}-${idx}`}
                className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 shadow-xs"
              >
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-stone-500">
                    {(t.categories || []).join(' · ')}
                  </p>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-stone-900">
                    {t.name}
                  </h2>
                  {t.requirements && (
                    <p className="mt-2 text-xs font-medium text-amber-900">
                      Вимоги: <span className="font-normal text-stone-700">{t.requirements}</span>
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-stone-700">{t.description}</p>
                </div>
              </article>
            ))}
          </div>
        )
      ) : filteredMiracles.length === 0 ? (
        <div className="mt-8 rounded-xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
          Див за вашим запитом не знайдено.
        </div>
      ) : (
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredMiracles.map((m, idx) => (
            <article
              key={`${m.name}-${idx}`}
              className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 shadow-xs"
            >
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-amber-800">
                  {m.god}
                </p>
                <h2 className="mt-1.5 font-display text-lg font-bold text-stone-900">
                  {m.name}
                </h2>

                <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 border-y border-stone-100 py-2.5 text-xs">
                  <div>
                    <dt className="text-stone-400">Вартість</dt>
                    <dd className="font-medium text-stone-800">{m.cost || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-stone-400">Дистанція</dt>
                    <dd className="font-medium text-stone-800">{m.range || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-stone-400">Ціль</dt>
                    <dd className="font-medium text-stone-800">{m.target || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-stone-400">Тривалість</dt>
                    <dd className="font-medium text-stone-800">{m.duration || '—'}</dd>
                  </div>
                </dl>

                <p className="mt-3 text-sm leading-relaxed text-stone-700">{m.description}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

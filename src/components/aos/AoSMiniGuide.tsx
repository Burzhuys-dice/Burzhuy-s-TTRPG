import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NavigateFn } from '../../types/site';

interface AoSMiniGuideProps {
  onNavigate: NavigateFn;
}

const REALMS = [
  { name: 'Азір (Небо)', note: 'Цитадель Зігмара, блискавки, Грозовикуті Вічні та порядок.' },
  { name: 'Акші (Вогонь)', note: 'Вогняні пустелі, вулкани й Грейт Парч — головний театр кампаній.' },
  { name: 'Ґіран (Життя)', note: 'Буйні ліси Аларіель, цілюща Аква Ґіраніс та чуми Нурґла.' },
  { name: 'Ґур (Звірі)', note: 'Дикі простори гігантських монстрів, полювання й орди орруків.' },
  { name: 'Хамон (Метал)', note: 'Алхімічні моря, летючі міста Харадронців та рудні надра.' },
  { name: 'Хиш (Світло)', note: 'Симетрія, просвітлення та філософія високих альвів Текліса.' },
  { name: 'Шаїш (Смерть)', note: 'Нескінченні потойбічні землі під владою Наґаша та Надіру.' },
  { name: 'Улґу (Тінь)', note: 'Туманні домініони ілюзій, шпигунства, інтриг і Доньок Кхейна.' },
];

const ALLIANCES = [
  {
    name: 'Порядок (Order)',
    summary: 'Зігмар, Міста Зігмара, альви, дуардіни, сильванети — ваші союзники.',
  },
  {
    name: 'Хаос (Chaos)',
    summary: 'Темні боги (Кхорн, Нурґл, Тзінч, Слаанеш), демони й скавени-щуролюди.',
  },
  {
    name: 'Смерть (Death)',
    summary: 'Нежить Наґаша: привиди, скелети, вампіри й гулі, що полюють на душі.',
  },
  {
    name: 'Руйнування (Destruction)',
    summary: 'Орруки, гроти, оґри й велетні Ґоркаморки — шалена первісна сила.',
  },
];

const GLOSSARY = [
  {
    term: 'Краєбрами (Realmgates)',
    def: 'Магічні портали, що з’єднують вісім Смертних Країв і служать головними шляхами торгівлі та війни.',
  },
  {
    term: 'Міста Зігмара (Cities of Sigmar)',
    def: 'Укріплені острівці цивілізації (Гаммергал, Світлоспис), де люди, альви й дуардіни тримають оборону.',
  },
  {
    term: 'Некротрус (Necroquake)',
    def: 'Недавня магічна катастрофа Наґаша, через яку піднялися мертві й почали блукати живі закляття.',
  },
  {
    term: 'Аква Ґіраніс (Aqua Ghyranis)',
    def: 'Магічна вода Життя, що служить одночасно універсальною валютою (краплі, сфери) та цілющим зіллям.',
  },
  {
    term: 'Витривалість vs Рани',
    def: 'Витривалість (Toughness) — ваш буфер у бою; Рани (Wounds) — серйозні травми після її падіння до 0.',
  },
  {
    term: 'Завзяття / Вогонь Душі / Приреченість',
    def: 'Завзяття (Mettle) — особисті екстра-дії; Вогонь Душі (Soulfire) — спільний ресурс Пов’язаних Душ; Приреченість (Doom) — рівень загрози у світі.',
  },
];

export const AoSMiniGuide: React.FC<AoSMiniGuideProps> = ({ onNavigate }) => {
  return (
    <section
      id="aos-mini-guide"
      className="scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs space-y-8"
    >
      <div className="flex flex-col gap-3 border-b border-stone-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
            Міні-довідник новачка · 2 хвилини читання
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
            Що варто знати про Смертні Краї перед 1-ю сесією
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/aos/lore')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 hover:text-amber-700 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Повний лор світу</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Binding vs Party critical rule */}
      <div className="rounded-xl border border-amber-900/25 bg-[#F5F1E9] p-5">
        <h3 className="font-display text-lg font-bold text-stone-900">
          Пов’язані Душі (Binding) та Загін (Party) — у чому різниця?
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-stone-700">
          Герої <strong>Soulbound</strong> пов’язані давнім божественним ритуалом: вони не старіють,
          швидше гояться, не дістаються богу смерті Наґашу і черпають силу одне в одного через{' '}
          <strong>Вогонь Душі (Soulfire)</strong>. Але <strong>Грозовикуті Вічні (Stormcast Eternals)</strong>{' '}
          вже назавжди прив’язані до Зігмара — тому вони можуть бути у вашому{' '}
          <strong>Загоні (Party)</strong>, проте <strong>не входять до Пов’язаних Душ</strong>, не витрачають
          Вогонь Душі і не збільшують його спільний пул.
        </p>
      </div>

      {/* 8 Realms & 4 Alliances */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="font-display text-xl font-semibold text-stone-900">
            8 Смертних Країв по одному рядку
          </h3>
          <dl className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 border-t border-stone-200 pt-3">
            {REALMS.map((realm) => (
              <div key={realm.name} className="text-sm">
                <dt className="font-semibold text-stone-900">{realm.name}</dt>
                <dd className="text-xs leading-relaxed text-stone-600">{realm.note}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <h3 className="font-display text-xl font-semibold text-stone-900">
            4 Великі Альянси
          </h3>
          <dl className="mt-3 divide-y divide-stone-200 border-t border-b border-stone-200">
            {ALLIANCES.map((ally) => (
              <div key={ally.name} className="py-2.5 text-sm">
                <dt className="font-semibold text-stone-900">{ally.name}</dt>
                <dd className="text-xs leading-relaxed text-stone-600">{ally.summary}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Quick glossary */}
      <div>
        <h3 className="font-display text-xl font-semibold text-stone-900">
          6 термінів, які прозвучать за столом
        </h3>
        <dl className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GLOSSARY.map((item) => (
            <div
              key={item.term}
              className="rounded-xl border border-stone-200 bg-[#FBF9F5] p-4 text-sm"
            >
              <dt className="font-semibold text-amber-950">{item.term}</dt>
              <dd className="mt-1 text-xs leading-relaxed text-stone-600">{item.def}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

import React, { useMemo, useState } from 'react';
import { Dices, RotateCcw } from 'lucide-react';

interface PresetScenario {
  label: string;
  difficulty: number;
  complexity: number;
  note: string;
}

const PRESETS: PresetScenario[] = [
  { label: 'DN 4:1', difficulty: 4, complexity: 1, note: 'Стандартна перевірка' },
  { label: 'DN 4:2', difficulty: 4, complexity: 2, note: 'Потрібно кілька успіхів' },
  { label: 'DN 5:1', difficulty: 5, complexity: 1, note: 'Складне завдання' },
  { label: 'DN 3:3', difficulty: 3, complexity: 3, note: 'Нескладно, але потребує часу' },
];

const INITIAL_DICE = [6, 4, 3, 1];

export const DnFormatExplainer: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<number>(1); // DN 4:2 by default
  const [training, setTraining] = useState<number>(1);
  const [focus, setFocus] = useState<number>(1);
  const [dice, setDice] = useState<number[]>(INITIAL_DICE);

  const preset = PRESETS[selectedPreset];
  const attribute = 3; // e.g., Тіло 3
  const poolSize = attribute + training;

  // Slice or extend dice to match current pool size deterministically until user re-rolls
  const activeDice = useMemo(() => {
    const result: number[] = [];
    for (let i = 0; i < poolSize; i++) {
      result.push(dice[i] ?? ((i * 2 + 3) % 6) + 1);
    }
    return result;
  }, [dice, poolSize]);

  // Greedy optimal Focus allocation: boost dice closest to difficulty threshold first
  const simulation = useMemo(() => {
    const adjusted = activeDice.map((val, idx) => ({
      idx,
      raw: val,
      final: val,
      added: 0,
    }));

    let remainingFocus = focus;
    // Sort indices by how close they are to `preset.difficulty` (largest < difficulty first)
    const candidates = adjusted
      .filter((d) => d.raw < preset.difficulty)
      .sort((a, b) => b.raw - a.raw);

    for (const c of candidates) {
      const needed = preset.difficulty - c.raw;
      if (needed <= remainingFocus && needed > 0) {
        c.added = needed;
        c.final = c.raw + needed;
        remainingFocus -= needed;
      }
    }

    const rawSuccesses = activeDice.filter((d) => d >= preset.difficulty).length;
    const finalSuccesses = adjusted.filter((d) => d.final >= preset.difficulty).length;
    const passed = finalSuccesses >= preset.complexity;
    const extraSuccesses = Math.max(0, finalSuccesses - preset.complexity);

    return { adjusted, rawSuccesses, finalSuccesses, passed, extraSuccesses };
  }, [activeDice, focus, preset.complexity, preset.difficulty]);

  const rollFreshDice = () => {
    const next = Array.from({ length: 6 }, () => Math.floor(Math.random() * 6) + 1);
    setDice(next);
  };

  const resetExample = () => {
    setSelectedPreset(1);
    setTraining(1);
    setFocus(1);
    setDice(INITIAL_DICE);
  };

  return (
    <section
      id="aos-dn-basics"
      className="scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xs"
    >
      <div className="flex flex-col gap-2 border-b border-stone-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
            Основи механіки · The Basics
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-stone-900">
            Як читати формат DN X:Y та рахувати успіхи
          </h2>
        </div>
        <span className="text-xs text-stone-500">
          Кубики: тільки d6 · Поріг за замовчуванням: 4:1
        </span>
      </div>

      {/* X:Y Anatomy */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-stone-200 bg-[#FBF9F5] p-4">
              <div className="flex items-baseline justify-between">
                <span className="font-mono-code text-lg font-bold text-amber-900 tabular-nums">
                  X — Складність
                </span>
                <span className="text-xs text-stone-500">Difficulty</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                Мінімальне значення на грані кожного <strong>d6</strong>, щоб кубик вважався{' '}
                <strong>Успіхом</strong> (від 2 до 6). Наприклад, при <code className="font-mono-code font-bold">X = 4</code> успіхом є{' '}
                <span className="font-mono-code tabular-nums">4, 5, 6</span>.
              </p>
            </div>

            <div className="rounded-xl border border-stone-200 bg-[#FBF9F5] p-4">
              <div className="flex items-baseline justify-between">
                <span className="font-mono-code text-lg font-bold text-amber-900 tabular-nums">
                  Y — Комплексність
                </span>
                <span className="text-xs text-stone-500">Complexity</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                Скільки всього <strong>Успіхів</strong> потрібно зібрати за один кидок. Просте
                завдання вимагає <code className="font-mono-code font-bold">Y = 1</code>, складне —{' '}
                <code className="font-mono-code font-bold">2</code> або <code className="font-mono-code font-bold">3</code>.
              </p>
            </div>
          </div>

          {/* Training vs Focus */}
          <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
            <h3 className="font-display text-lg font-semibold text-stone-900">
              Головна відмінність: Тренування проти Фокусу
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 text-sm leading-relaxed text-stone-700">
              <div>
                <p className="font-semibold text-stone-900">Тренування (Training) → +1d6 у пул</p>
                <p className="mt-1 text-stone-600">
                  Додає <strong>нові кубики</strong> до кидка (до 3). Кожен рівень Тренування = +1
                  кубик до значення Атрибуту <em>до</em> кидка.
                </p>
              </div>
              <div>
                <p className="font-semibold text-stone-900">Фокус (Focus) → +1 до грані</p>
                <p className="mt-1 text-stone-600">
                  Додає <strong>+1 до результату</strong> будь-яких кинутих кубиків <em>після</em>{' '}
                  кидка (можна розподілити, наприклад +1 одному і +1 іншому).
                </p>
              </div>
            </div>
          </div>

          {/* 4 Steps */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Алгоритм будь-якої перевірки у 4 кроки
            </p>
            <ol className="mt-2 grid gap-2 sm:grid-cols-2 text-sm text-stone-700">
              <li className="rounded-lg border border-stone-200/80 bg-white px-3.5 py-2.5">
                <strong className="text-amber-900 tabular-nums">1. Зібрати пул:</strong> Атрибут +
                рівень Тренування.
              </li>
              <li className="rounded-lg border border-stone-200/80 bg-white px-3.5 py-2.5">
                <strong className="text-amber-900 tabular-nums">2. Кинути d6:</strong> усі кубики
                одночасно.
              </li>
              <li className="rounded-lg border border-stone-200/80 bg-white px-3.5 py-2.5">
                <strong className="text-amber-900 tabular-nums">3. Додати Фокус:</strong> підтягнути
                грані до порогу <code className="font-mono-code font-semibold">X</code>.
              </li>
              <li className="rounded-lg border border-stone-200/80 bg-white px-3.5 py-2.5">
                <strong className="text-amber-900 tabular-nums">4. Звірити з Y:</strong> кількість
                успіхів <span className="font-mono-code">≥ Y</span> — успіх!
              </li>
            </ol>
          </div>
        </div>

        {/* Interactive Mini Tester */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-stone-200 bg-[#F5F1E9] p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-900">
                Живий приклад кидка
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={rollFreshDice}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 hover:border-amber-800/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Dices className="h-3.5 w-3.5 text-amber-800" />
                  <span>Кинути d6</span>
                </button>
                <button
                  type="button"
                  onClick={resetExample}
                  aria-label="Скинути приклад"
                  className="inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white p-1.5 text-stone-600 hover:text-stone-900 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Preset selector */}
            <div className="mt-3 grid grid-cols-4 gap-1.5">
              {PRESETS.map((item, i) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setSelectedPreset(i)}
                  className={`rounded-lg px-2 py-2 text-xs font-mono-code font-bold tabular-nums whitespace-nowrap transition-colors cursor-pointer ${
                    selectedPreset === i
                      ? 'bg-amber-900 text-[#FBF9F5]'
                      : 'border border-stone-300 bg-white text-stone-700 hover:border-amber-800/40'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-stone-600">
              {preset.note}: потрібно мінімум{' '}
              <strong className="text-stone-900 tabular-nums">{preset.complexity}</strong> усп. з
              числом <strong className="text-stone-900 tabular-nums">{preset.difficulty}+</strong> на
              кубику.
            </p>

            {/* Pool Controls */}
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-stone-300/70 pt-3 text-xs">
              <div>
                <span className="block text-stone-600">
                  Тіло ({attribute}) + Тренування:
                </span>
                <div className="mt-1.5 flex items-center gap-1">
                  {[0, 1, 2, 3].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setTraining(lvl)}
                      className={`h-8 flex-1 rounded-md font-mono-code font-semibold tabular-nums transition-colors cursor-pointer ${
                        training === lvl
                          ? 'bg-stone-900 text-white'
                          : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      +{lvl}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className="block text-stone-600">Фокус (+1 до грані):</span>
                <div className="mt-1.5 flex items-center gap-1">
                  {[0, 1, 2, 3].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setFocus(lvl)}
                      className={`h-8 flex-1 rounded-md font-mono-code font-semibold tabular-nums transition-colors cursor-pointer ${
                        focus === lvl
                          ? 'bg-stone-900 text-white'
                          : 'border border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      +{lvl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Dice visual */}
            <div className="mt-4">
              <p className="text-xs text-stone-600 tabular-nums">
                Ваш пул: <strong>{poolSize}d6</strong>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {simulation.adjusted.map((d) => {
                  const isSuccess = d.final >= preset.difficulty;
                  const boosted = d.added > 0;
                  return (
                    <div
                      key={d.idx}
                      className={`flex h-12 w-12 flex-col items-center justify-center rounded-xl border font-mono-code tabular-nums transition-colors ${
                        isSuccess
                          ? 'border-amber-800 bg-amber-900 text-[#FBF9F5]'
                          : 'border-stone-300 bg-white text-stone-500'
                      }`}
                    >
                      <span className="text-base font-bold leading-none">{d.final}</span>
                      {boosted ? (
                        <span className="mt-0.5 text-[10px] text-amber-200 leading-none">
                          {d.raw}+{d.added}
                        </span>
                      ) : (
                        <span className="mt-0.5 text-[10px] opacity-75 leading-none">
                          {isSuccess ? 'успіх' : 'мимо'}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Result summary */}
          <div className="mt-4 border-t border-stone-300/70 pt-3">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="text-stone-700 tabular-nums">
                Успіхів: <strong>{simulation.finalSuccesses}</strong> / {preset.complexity}
                {focus > 0 && simulation.finalSuccesses > simulation.rawSuccesses
                  ? ` (Фокус додав +${simulation.finalSuccesses - simulation.rawSuccesses})`
                  : ''}
              </span>
              <span
                className={`font-semibold tabular-nums ${
                  simulation.passed ? 'text-emerald-800' : 'text-red-800'
                }`}
              >
                {simulation.passed
                  ? simulation.extraSuccesses > 0
                    ? `Пройдено (+${simulation.extraSuccesses} зайв.)`
                    : 'Пройдено'
                  : 'Провал'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

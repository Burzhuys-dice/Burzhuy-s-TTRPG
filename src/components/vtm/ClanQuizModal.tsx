import React, { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles, X } from 'lucide-react';
import { VTM_CLAN_QUIZ_QUESTIONS, VTM_GENERATOR_CLANS } from '../../data/vtmGeneratorData';
import { VtmClanId } from '../../types/vtm';
import { resolveMediaUrl } from '../../utils/paths';

interface ClanQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectClan: (clanId: VtmClanId) => void;
}

export const ClanQuizModal: React.FC<ClanQuizModalProps> = ({
  isOpen,
  onClose,
  onSelectClan,
}) => {
  const [started, setStarted] = useState(false);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});

  const totalQuestions = VTM_CLAN_QUIZ_QUESTIONS.length;
  const isFinished = started && questionIdx >= totalQuestions;

  const { topClan, runnerUp } = useMemo(() => {
    const entries = VTM_GENERATOR_CLANS.map((clan) => ({
      clan,
      score: scores[clan.id] || 0,
    })).sort((a, b) => b.score - a.score);

    return {
      topClan: entries[0]?.clan || VTM_GENERATOR_CLANS[0],
      runnerUp: entries[1]?.clan || VTM_GENERATOR_CLANS[1],
    };
  }, [scores]);

  if (!isOpen) return null;

  const resetQuiz = () => {
    setScores({});
    setQuestionIdx(0);
    setStarted(true);
  };

  const handleClose = () => {
    setStarted(false);
    setQuestionIdx(0);
    setScores({});
    onClose();
  };

  const handleAnswer = (optScores: Partial<Record<string, number>>) => {
    const nextScores = { ...scores };
    Object.entries(optScores).forEach(([clanKey, pts]) => {
      if (!pts) return;
      nextScores[clanKey] = (nextScores[clanKey] || 0) + pts;
    });
    setScores(nextScores);
    setQuestionIdx((prev) => prev + 1);
  };

  const progressPct = isFinished
    ? 100
    : started
      ? Math.round((questionIdx / totalQuestions) * 100)
      : 0;

  const currentQuestion = VTM_CLAN_QUIZ_QUESTIONS[questionIdx];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vtm-clan-quiz-title"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-red-900/50 bg-[#120e12] text-stone-200 shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-800 bg-[#161116] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-red-400" />
            <h3 id="vtm-clan-quiz-title" className="font-display text-lg font-bold text-white">
              Тест походження: Який ти Клан?
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg border border-stone-700 bg-stone-900 p-1.5 text-stone-400 hover:border-red-500/60 hover:text-white transition-colors cursor-pointer"
            aria-label="Закрити тест"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {!started && (
            <div className="space-y-5 text-center py-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-red-400">
                15 запитань · Психологічний профіль ночі
              </p>
              <h4 className="font-display text-2xl font-bold text-white">
                Дізнайся, чия Кров пробудиться в тобі
              </h4>
              <p className="mx-auto max-w-lg text-sm leading-relaxed text-stone-300">
                Відповідай інтуїтивно — тест порівняє твої звички, мораль і ставлення до Маскараду
                між усіма 16 родоводами: від класичних семи кланів до Каїтифів, Рідкокровців і
                розширених ліній крові.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-2 rounded-lg bg-red-900 px-6 py-3 text-sm font-semibold text-white hover:bg-red-800 transition-colors cursor-pointer"
                >
                  <span>Розпочати тест</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {started && !isFinished && currentQuestion && (
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-stone-400">
                  <span>
                    Питання <strong className="text-white tabular-nums">{questionIdx + 1}</strong> з{' '}
                    {totalQuestions}
                  </span>
                  <span className="font-mono text-red-300 tabular-nums">{progressPct}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-800">
                  <div
                    className="h-full bg-red-700 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <h4 className="font-display text-xl font-bold text-white leading-snug">
                {currentQuestion.text}
              </h4>

              <div className="grid gap-2.5">
                {currentQuestion.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAnswer(opt.scores)}
                    className="w-full rounded-xl border border-stone-800 bg-[#1a151b] px-4 py-3 text-left text-sm text-stone-200 hover:border-red-600/70 hover:bg-red-950/40 hover:text-white transition-colors cursor-pointer"
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isFinished && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row items-center gap-5 rounded-xl border border-red-900/50 bg-[#181219] p-5">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl border border-red-900/40 bg-black/50 p-3">
                  <img
                    src={resolveMediaUrl(topClan.symbolPath)}
                    alt={topClan.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain invert opacity-90"
                  />
                </div>
                <div className="space-y-1.5 text-center sm:text-left">
                  <p className="text-xs font-semibold uppercase tracking-widest text-red-400">
                    Твоє найімовірніше походження
                  </p>
                  <h4 className="font-display text-2xl font-bold text-white">{topClan.name}</h4>
                  <p className="text-xs font-medium text-stone-400">{topClan.subtitle}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-stone-300">{topClan.desc}</p>

              <div className="space-y-2.5 rounded-xl border border-stone-800 bg-[#0d0a0e] p-4 text-xs sm:text-sm">
                <p>
                  <strong className="text-red-300">Клановий примус ({topClan.compulsionName}):</strong>{' '}
                  <span className="text-stone-300">{topClan.compulsionEffect}</span>
                </p>
                <p>
                  <strong className="text-red-300">Кланове прокляття:</strong>{' '}
                  <span className="text-stone-300">{topClan.bane}</span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-2.5 pt-2 border-t border-stone-800">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectClan(topClan.id);
                      handleClose();
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-red-800 transition-colors cursor-pointer"
                  >
                    <span>Обрати клан: {topClan.name}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectClan(runnerUp.id);
                      handleClose();
                    }}
                    className="inline-flex items-center justify-center rounded-lg border border-stone-700 bg-stone-900 px-4 py-2.5 text-xs font-medium text-stone-200 hover:border-red-500/50 hover:text-white transition-colors cursor-pointer"
                  >
                    Або другий варіант: {runnerUp.name}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={resetQuiz}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-800 px-3 py-2 text-xs text-stone-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Пройти знову</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

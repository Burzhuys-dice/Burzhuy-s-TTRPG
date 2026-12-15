import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Dices,
  Download,
  FileText,
  Printer,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  VTM_ATTR_LIST,
  VTM_DISCIPLINES_FULL,
  VTM_FLAWS_CATALOG,
  VTM_GENERATOR_CLANS,
  VTM_MERITS_CATALOG,
  VTM_PREDATOR_OPTIONS,
  VTM_SKILL_LIST,
  VTM_SKILL_PRESETS,
  createInitialVtmCharacter,
  generateRandomVtmCharacter,
  randomizeVtmAttributes,
  randomizeVtmBeliefsAndBio,
  randomizeVtmConceptDetails,
  randomizeVtmConceptOnly,
  randomizeVtmDisciplinesAndPowers,
  randomizeVtmFlawsOnly,
  randomizeVtmMeritsOnly,
  randomizeVtmNameOnly,
  randomizeVtmPredatorOnly,
  randomizeVtmSireOnly,
  randomizeVtmSkillSpecialties,
  randomizeVtmSkills,
} from '../../data/vtmGeneratorData';
import {
  VtmAttributeId,
  VtmCharacterState,
  VtmClanId,
  VtmDisciplineId,
  VtmSkillId,
} from '../../types/vtm';
import { resolveMediaUrl } from '../../utils/paths';
import { ClanQuizModal } from './ClanQuizModal';
import { VtmOfficialSheet } from './VtmOfficialSheet';

type GeneratorStep = 'clan' | 'attributes' | 'skills' | 'disciplines' | 'merits' | 'sheet';

const STEPS: { id: GeneratorStep; num: string; label: string }[] = [
  { id: 'clan', num: '01', label: 'Клан і Концепт' },
  { id: 'attributes', num: '02', label: 'Характеристики' },
  { id: 'skills', num: '03', label: 'Навички' },
  { id: 'disciplines', num: '04', label: 'Хижак і Дисципліни' },
  { id: 'merits', num: '05', label: 'Переваги й Погляди' },
  { id: 'sheet', num: '06', label: 'Бланк A4' },
];

export const VtmCharacterGenerator: React.FC = () => {
  const [step, setStep] = useState<GeneratorStep>('clan');
  const [character, setCharacter] = useState<VtmCharacterState>(() => createInitialVtmCharacter());
  const [clanCategory, setClanCategory] = useState<'all' | 'core' | 'outsider' | 'expanded'>('all');
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isBlankSheet, setIsBlankSheet] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedClan = useMemo(
    () => VTM_GENERATOR_CLANS.find((c) => c.id === character.clanId) || VTM_GENERATOR_CLANS[0],
    [character.clanId]
  );

  const selectedPredator = useMemo(
    () => VTM_PREDATOR_OPTIONS.find((p) => p.id === character.predatorId) || VTM_PREDATOR_OPTIONS[0],
    [character.predatorId]
  );

  const visibleClans = useMemo(() => {
    if (clanCategory === 'all') return VTM_GENERATOR_CLANS;
    return VTM_GENERATOR_CLANS.filter((c) => c.category === clanCategory);
  }, [clanCategory]);

  // Attribute validation: standard array 4x1, 3x3, 2x4, 1x1 (total 22 dots)
  const attrCounts = useMemo(() => {
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    Object.values(character.attributes).forEach((v) => {
      if (v >= 1 && v <= 5) counts[v as 1 | 2 | 3 | 4 | 5] += 1;
    });
    const total = Object.values(character.attributes).reduce((a, b) => a + b, 0);
    const isStandard =
      counts[4] === 1 && counts[3] === 3 && counts[2] === 4 && counts[1] === 1 && counts[5] === 0;
    return { counts, total, isStandard };
  }, [character.attributes]);

  // Skill validation against selected archetype preset
  const skillPresetMeta = useMemo(
    () => VTM_SKILL_PRESETS.find((p) => p.id === character.skillPreset) || VTM_SKILL_PRESETS[1],
    [character.skillPreset]
  );

  const skillSummary = useMemo(() => {
    const targetSum = skillPresetMeta.pattern.reduce((a, b) => a + b, 0);
    const currentSum = Object.values(character.skills).reduce((a, b) => a + b, 0);
    const sortedVals = Object.values(character.skills)
      .filter((v) => v > 0)
      .sort((a, b) => b - a);
    const targetSorted = [...skillPresetMeta.pattern].sort((a, b) => b - a);
    const exactMatch =
      sortedVals.length === targetSorted.length &&
      sortedVals.every((val, i) => val === targetSorted[i]);
    return { targetSum, currentSum, exactMatch };
  }, [character.skills, skillPresetMeta]);

  const meritSum = useMemo(
    () => character.selectedMerits.reduce((sum, item) => sum + item.dots, 0),
    [character.selectedMerits]
  );

  const flawSum = useMemo(
    () => character.selectedFlaws.reduce((sum, item) => sum + item.dots, 0),
    [character.selectedFlaws]
  );

  const derivedHealth = (character.attributes.stamina || 1) + 3;
  const derivedWillpower =
    (character.attributes.composure || 1) + (character.attributes.resolve || 1);

  const updateField = <K extends keyof VtmCharacterState>(
    field: K,
    value: VtmCharacterState[K]
  ) => {
    setCharacter((prev) => ({ ...prev, [field]: value }));
  };

  const handleSelectClan = (clanId: VtmClanId) => {
    const newClan = VTM_GENERATOR_CLANS.find((c) => c.id === clanId) || VTM_GENERATOR_CLANS[0];
    setCharacter((prev) => {
      const nextDisciplines: Partial<Record<VtmDisciplineId, number>> = {};
      if (newClan.id === 'thin-blood') {
        nextDisciplines.thin_blood_alchemy = 1;
      } else {
        const d1 = newClan.disciplines[0];
        const d2 = newClan.disciplines[1];
        if (d1) nextDisciplines[d1] = 2;
        if (d2) nextDisciplines[d2] = 1;
      }

      const nextGeneration = newClan.id === 'thin-blood' ? 14 : prev.generation >= 14 ? 13 : prev.generation;
      const nextBloodPotency = newClan.id === 'thin-blood' ? 0 : Math.max(1, prev.bloodPotency);

      return {
        ...prev,
        clanId,
        generation: nextGeneration,
        bloodPotency: nextBloodPotency,
        disciplines: nextDisciplines,
        selectedPowers: [],
      };
    });
  };

  const handleSetAttribute = (attrId: VtmAttributeId, value: number) => {
    setCharacter((prev) => ({
      ...prev,
      attributes: {
        ...prev.attributes,
        [attrId]: Math.max(1, Math.min(5, value)),
      },
    }));
  };

  const handleSetSkill = (skillId: VtmSkillId, clickedDot: number) => {
    setCharacter((prev) => {
      const current = prev.skills[skillId] || 0;
      const nextVal = current === clickedDot ? clickedDot - 1 : clickedDot;
      return {
        ...prev,
        skills: {
          ...prev.skills,
          [skillId]: Math.max(0, Math.min(5, nextVal)),
        },
      };
    });
  };

  const handleSelectPredator = (predId: string) => {
    const pred = VTM_PREDATOR_OPTIONS.find((p) => p.id === predId);
    if (!pred) return;

    setCharacter((prev) => {
      const nextHumanity = Math.max(3, Math.min(9, 7 + pred.humanityDelta));
      const nextBP =
        prev.clanId === 'thin-blood' ? 0 : Math.max(1, 1 + pred.bloodPotencyDelta);

      const defaultSpec = pred.specOptions[0];
      const specText = defaultSpec?.label.match(/\(([^)]+)\)/)?.[1] || defaultSpec?.label || '';
      const nextSpecialties = { ...prev.skillSpecialties };
      if (defaultSpec) nextSpecialties[defaultSpec.skillId] = specText;

      const defaultMerits = pred.defaultMeritIds
        .map((id) => VTM_MERITS_CATALOG.find((m) => m.id === id))
        .filter((m): m is NonNullable<typeof m> => Boolean(m))
        .map((m) => ({ id: m.id, dots: m.dots }));

      const defaultFlaws = pred.defaultFlawIds
        .map((id) => VTM_FLAWS_CATALOG.find((f) => f.id === id))
        .filter((f): f is NonNullable<typeof f> => Boolean(f))
        .map((f) => ({ id: f.id, dots: f.dots }));

      return {
        ...prev,
        predatorId: pred.id,
        predatorDiscipline: prev.clanId === 'thin-blood' ? null : pred.disciplineOptions[0],
        predatorSpecSkill: defaultSpec?.skillId || null,
        predatorSpecText: specText,
        skillSpecialties: nextSpecialties,
        humanity: nextHumanity,
        bloodPotency: nextBP,
        selectedMerits: defaultMerits.length > 0 ? defaultMerits : prev.selectedMerits,
        selectedFlaws: defaultFlaws.length > 0 ? defaultFlaws : prev.selectedFlaws,
      };
    });
  };

  const handleSetDisciplineDots = (discId: VtmDisciplineId, clickedDot: number) => {
    setCharacter((prev) => {
      const current = prev.disciplines[discId] || 0;
      const nextVal = current === clickedDot ? clickedDot - 1 : clickedDot;
      const nextDisciplines = { ...prev.disciplines, [discId]: Math.max(0, Math.min(5, nextVal)) };
      const validPowers = prev.selectedPowers.filter((pId) => {
        const meta = VTM_DISCIPLINES_FULL.find((d) => d.powers.some((p) => p.id === pId));
        if (!meta) return true;
        const pObj = meta.powers.find((p) => p.id === pId);
        return pObj ? (nextDisciplines[meta.id] || 0) >= pObj.level : true;
      });
      return {
        ...prev,
        disciplines: nextDisciplines,
        selectedPowers: validPowers,
      };
    });
  };

  const handleTogglePower = (powerId: string) => {
    setCharacter((prev) => {
      const exists = prev.selectedPowers.includes(powerId);
      return {
        ...prev,
        selectedPowers: exists
          ? prev.selectedPowers.filter((id) => id !== powerId)
          : [...prev.selectedPowers, powerId],
      };
    });
  };

  const handleToggleMerit = (meritId: string) => {
    const meta = VTM_MERITS_CATALOG.find((m) => m.id === meritId);
    if (!meta) return;
    setCharacter((prev) => {
      const exists = prev.selectedMerits.some((m) => m.id === meritId);
      return {
        ...prev,
        selectedMerits: exists
          ? prev.selectedMerits.filter((m) => m.id !== meritId)
          : [...prev.selectedMerits, { id: meta.id, dots: meta.dots }],
      };
    });
  };

  const handleToggleFlaw = (flawId: string) => {
    const meta = VTM_FLAWS_CATALOG.find((f) => f.id === flawId);
    if (!meta) return;
    setCharacter((prev) => {
      const exists = prev.selectedFlaws.some((f) => f.id === flawId);
      return {
        ...prev,
        selectedFlaws: exists
          ? prev.selectedFlaws.filter((f) => f.id !== flawId)
          : [...prev.selectedFlaws, { id: meta.id, dots: meta.dots }],
      };
    });
  };

  const handleRandomize = () => {
    setCharacter(generateRandomVtmCharacter());
  };

  const handlePrintSheet = (blank = false) => {
    setIsBlankSheet(blank);
    setStep('sheet');
    setTimeout(() => {
      document.body.classList.add('vtm-printing-sheet');
      const cleanup = () => {
        document.body.classList.remove('vtm-printing-sheet');
        window.removeEventListener('afterprint', cleanup);
      };
      window.addEventListener('afterprint', cleanup);
      window.print();
      setTimeout(cleanup, 1500);
    }, 80);
  };

  const handleCopySummary = () => {
    const discLines = (Object.entries(character.disciplines) as [VtmDisciplineId, number][])
      .filter(([, dots]) => dots > 0)
      .map(([dId, dots]) => {
        const meta = VTM_DISCIPLINES_FULL.find((d) => d.id === dId);
        const powers = meta
          ? meta.powers
              .filter((p) => character.selectedPowers.includes(p.id) && p.level <= dots)
              .map((p) => `${p.name} (${p.level})`)
              .join(', ')
          : '';
        return `• ${meta?.name || dId}: ${dots}${powers ? ` — ${powers}` : ''}`;
      })
      .join('\n');

    const text = `
=== VAMPIRE: THE MASQUERADE 5e — ${character.name || 'Безіменний'} ===
Клан: ${selectedClan.name} | Покоління: ${character.generation}-те | Сір: ${character.sire || 'Невідомо'}
Концепт: ${character.concept || '—'} | Тип хижака: ${selectedPredator.name}
Здоров’я: ${derivedHealth} | Сила волі: ${derivedWillpower} | Людяність: ${character.humanity} | Сила Крові: ${character.bloodPotency}

[ХАРАКТЕРИСТИКИ]
${VTM_ATTR_LIST.map((a) => `• ${a.name}: ${character.attributes[a.id]}`).join('\n')}

[НАВИЧКИ (ненульові)]
${VTM_SKILL_LIST.filter((s) => (character.skills[s.id] || 0) > 0)
  .map((s) => {
    const spec = character.skillSpecialties[s.id];
    return `• ${s.name}: ${character.skills[s.id]}${spec ? ` (${spec})` : ''}`;
  })
  .join('\n')}

[ДИСЦИПЛІНИ]
${discLines || '• Не обрано'}

[ПЕРЕКОНАННЯ Й ОПОРИ]
• Переконання: ${character.convictions.join('; ') || '—'}
• Опори: ${character.touchstones.join('; ') || '—'}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJson = () => {
    const jsonStr = JSON.stringify(character, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vtm5e_${(character.name || 'character').toLowerCase().replace(/\s+/g, '_')}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const availableDisciplinesList = useMemo(() => {
    if (character.clanId === 'caitiff') return VTM_DISCIPLINES_FULL.filter((d) => d.id !== 'thin_blood_alchemy');
    if (character.clanId === 'thin-blood') return VTM_DISCIPLINES_FULL.filter((d) => d.id === 'thin_blood_alchemy');
    const setIds = new Set<VtmDisciplineId>(selectedClan.disciplines);
    if (character.predatorDiscipline) setIds.add(character.predatorDiscipline);
    return VTM_DISCIPLINES_FULL.filter((d) => setIds.has(d.id));
  }, [character.clanId, selectedClan.disciplines, character.predatorDiscipline]);

  return (
    <div className="rounded-2xl border border-red-900/45 bg-[#120e12] text-stone-200 shadow-2xl overflow-hidden">
      {/* Top Toolbar */}
      <div className="border-b border-stone-800 bg-[#181218] px-4 py-4 sm:px-6 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-red-900/50 bg-black/60 p-2">
              <img
                src={resolveMediaUrl(selectedClan.symbolPath)}
                alt={selectedClan.name}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain invert opacity-90"
              />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-red-400">
                {selectedClan.name} · {character.generation}-те покоління · СК {character.bloodPotency}
              </p>
              <h3 className="font-display text-xl font-bold text-white leading-tight">
                {character.name || 'Безіменний Кревний'}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRandomize}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-800 transition-colors cursor-pointer"
            >
              <Dices className="h-3.5 w-3.5" />
              <span>Випадковий вампір</span>
            </button>
            <button
              type="button"
              onClick={() => setIsQuizOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-800/60 bg-red-950/40 px-3.5 py-2 text-xs font-semibold text-red-200 hover:bg-red-900/50 hover:text-white transition-colors cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Тест на Клан (15 питань)</span>
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-900 px-3 py-2 text-xs font-medium text-stone-200 hover:border-red-500/50 transition-colors cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Скопійовано' : 'Копіювати'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-900 px-3 py-2 text-xs font-medium text-stone-200 hover:border-red-500/50 transition-colors cursor-pointer"
              title="Зберегти чернетку JSON"
            >
              <Download className="h-3.5 w-3.5" />
              <span>JSON</span>
            </button>
            <button
              type="button"
              onClick={() => handlePrintSheet(false)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-900 px-3 py-2 text-xs font-medium text-stone-200 hover:border-red-500/50 transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Друк A4</span>
            </button>
          </div>
        </div>

        {/* Step Navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {STEPS.map((st) => {
            const active = step === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setStep(st.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-red-900 text-white'
                    : 'border border-stone-800 bg-[#110e11] text-stone-400 hover:border-stone-700 hover:text-stone-100'
                }`}
              >
                <span className="font-mono text-[11px] opacity-80">{st.num}</span>
                <span>{st.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="p-4 sm:p-6">
        {/* STEP 01: CLAN & CONCEPT */}
        {step === 'clan' && (
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3">
                <div>
                  <h4 className="font-display text-lg font-bold text-white">
                    Профіль і Концепт персонажа
                  </h4>
                  <p className="text-xs text-stone-400">
                    Згенеруйте випадкові ім’я, концепт, сіра та покоління без зміни решти бланка.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCharacter(randomizeVtmConceptDetails)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-800/60 bg-red-950/40 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-900/60 hover:text-white transition-colors cursor-pointer"
                >
                  <Dices className="h-3.5 w-3.5" />
                  <span>Випадковий концепт і профіль</span>
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-stone-400 mb-1">
                    Ім’я персонажа
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={character.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      className="w-full rounded-lg border border-stone-700 bg-[#0c0a0d] px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setCharacter(randomizeVtmNameOnly)}
                      title="Випадкове ім’я"
                      aria-label="Випадкове ім’я"
                      className="shrink-0 rounded-lg border border-stone-700 bg-stone-900 px-2.5 text-stone-300 hover:border-red-500/60 hover:text-white transition-colors cursor-pointer"
                    >
                      <Dices className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-400 mb-1">Концепт</label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={character.concept}
                      onChange={(e) => updateField('concept', e.target.value)}
                      className="w-full rounded-lg border border-stone-700 bg-[#0c0a0d] px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setCharacter(randomizeVtmConceptOnly)}
                      title="Випадковий концепт"
                      aria-label="Випадковий концепт"
                      className="shrink-0 rounded-lg border border-stone-700 bg-stone-900 px-2.5 text-stone-300 hover:border-red-500/60 hover:text-white transition-colors cursor-pointer"
                    >
                      <Dices className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-400 mb-1">
                    Сір (хто залучив)
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={character.sire}
                      onChange={(e) => updateField('sire', e.target.value)}
                      className="w-full rounded-lg border border-stone-700 bg-[#0c0a0d] px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setCharacter(randomizeVtmSireOnly)}
                      title="Випадковий Сір"
                      aria-label="Випадковий Сір"
                      className="shrink-0 rounded-lg border border-stone-700 bg-stone-900 px-2.5 text-stone-300 hover:border-red-500/60 hover:text-white transition-colors cursor-pointer"
                    >
                      <Dices className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-400 mb-1">Гравець</label>
                  <input
                    type="text"
                    value={character.player}
                    onChange={(e) => updateField('player', e.target.value)}
                    placeholder="Ваше ім’я..."
                    className="w-full rounded-lg border border-stone-700 bg-[#0c0a0d] px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-400 mb-1">Хроніка</label>
                  <input
                    type="text"
                    value={character.chronicle}
                    onChange={(e) => updateField('chronicle', e.target.value)}
                    className="w-full rounded-lg border border-stone-700 bg-[#0c0a0d] px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-400 mb-1">
                    Покоління ({character.generation}-те)
                  </label>
                  <select
                    value={character.generation}
                    onChange={(e) => updateField('generation', Number(e.target.value))}
                    className="w-full rounded-lg border border-stone-700 bg-[#0c0a0d] px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                  >
                    {[10, 11, 12, 13, 14, 15, 16].map((g) => (
                      <option key={g} value={g}>
                        {g}-те покоління {g >= 14 ? '(Рідкокровець)' : g <= 11 ? '(Анцила)' : '(Неонат)'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Clan Selector */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-lg font-bold text-white">
                  Оберіть Клан (16 доступних ліній крові)
                </h4>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const pool = visibleClans.filter((c) => c.id !== character.clanId);
                      const source = pool.length > 0 ? pool : visibleClans;
                      const picked = source[Math.floor(Math.random() * source.length)];
                      if (picked) handleSelectClan(picked.id);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-800/60 bg-red-950/40 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-900/60 hover:text-white transition-colors cursor-pointer"
                  >
                    <Dices className="h-3.5 w-3.5" />
                    <span>Випадковий клан</span>
                  </button>
                  <div className="flex flex-wrap gap-1 rounded-lg border border-stone-800 bg-[#0c0a0d] p-1">
                    {[
                      { id: 'all', label: 'Усі (16)' },
                      { id: 'core', label: 'Базові (7)' },
                      { id: 'outsider', label: 'Позакланові (2)' },
                      { id: 'expanded', label: 'Розширені (7)' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setClanCategory(tab.id as typeof clanCategory)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                          clanCategory === tab.id
                            ? 'bg-red-900 text-white'
                            : 'text-stone-400 hover:text-stone-100'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-12">
                <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 content-start">
                  {visibleClans.map((clan) => {
                    const active = clan.id === character.clanId;
                    return (
                      <button
                        key={clan.id}
                        type="button"
                        onClick={() => handleSelectClan(clan.id)}
                        className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition-colors cursor-pointer ${
                          active
                            ? 'border-red-500 bg-red-950/40 text-white'
                            : 'border-stone-800 bg-[#171318] text-stone-300 hover:border-stone-700 hover:text-white'
                        }`}
                      >
                        <img
                          src={resolveMediaUrl(clan.symbolPath)}
                          alt={clan.name}
                          referrerPolicy="no-referrer"
                          className="h-10 w-10 object-contain invert opacity-90"
                        />
                        <span className="font-display text-sm font-bold leading-tight">
                          {clan.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-5 rounded-xl border border-stone-800 bg-[#171318] p-5 space-y-3">
                  <div className="flex items-center gap-3 border-b border-stone-800 pb-3">
                    <img
                      src={resolveMediaUrl(selectedClan.symbolPath)}
                      alt={selectedClan.name}
                      referrerPolicy="no-referrer"
                      className="h-12 w-12 object-contain invert opacity-90 shrink-0"
                    />
                    <div>
                      <p className="text-[11px] font-medium text-red-300">{selectedClan.subtitle}</p>
                      <h5 className="font-display text-xl font-bold text-white">
                        {selectedClan.name}
                      </h5>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-stone-300">
                    {selectedClan.desc}
                  </p>
                  <div className="space-y-2 border-t border-stone-800 pt-3 text-xs">
                    <p>
                      <strong className="text-red-300">Дисципліни: </strong>
                      <span className="text-stone-200">
                        {selectedClan.disciplines
                          .map((d) => VTM_DISCIPLINES_FULL.find((x) => x.id === d)?.name || d)
                          .join(' · ')}
                      </span>
                    </p>
                    <p>
                      <strong className="text-red-300">Прокляття: </strong>
                      <span className="text-stone-300">{selectedClan.bane}</span>
                    </p>
                    <p>
                      <strong className="text-red-300">
                        Примус ({selectedClan.compulsionName}):{' '}
                      </strong>
                      <span className="text-stone-300">{selectedClan.compulsionEffect}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 02: 9 ATTRIBUTES */}
        {step === 'attributes' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-800 pb-4">
              <div>
                <h4 className="font-display text-lg font-bold text-white">
                  Розподіл 9 Характеристик (стандарт VtM 5e)
                </h4>
                <p className="text-xs text-stone-400">
                  Потрібно: <span className="font-mono text-white">4</span> (×1),{' '}
                  <span className="font-mono text-white">3</span> (×3),{' '}
                  <span className="font-mono text-white">2</span> (×4),{' '}
                  <span className="font-mono text-white">1</span> (×1) · Усього крапок: 22
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <button
                  type="button"
                  onClick={() => setCharacter(randomizeVtmAttributes)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-800/60 bg-red-950/40 px-3 py-1.5 font-semibold text-red-200 hover:bg-red-900/60 hover:text-white transition-colors cursor-pointer"
                >
                  <Dices className="h-3.5 w-3.5" />
                  <span>Випадковий розподіл характеристик</span>
                </button>
                <span
                  className={`rounded-lg border px-3 py-1.5 font-mono tabular-nums ${
                    attrCounts.isStandard
                      ? 'border-emerald-700/60 bg-emerald-950/40 text-emerald-300'
                      : 'border-amber-700/60 bg-amber-950/40 text-amber-200'
                  }`}
                >
                  4×{attrCounts.counts[4]} · 3×{attrCounts.counts[3]} · 2×{attrCounts.counts[2]} · 1×
                  {attrCounts.counts[1]} (сума {attrCounts.total}/22)
                </span>
                <span className="rounded-lg border border-stone-800 bg-[#0d0a0e] px-3 py-1.5 text-stone-300 tabular-nums">
                  Здоров’я: <strong className="text-white">{derivedHealth}</strong> · Сила волі:{' '}
                  <strong className="text-white">{derivedWillpower}</strong>
                </span>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {(['physical', 'social', 'mental'] as const).map((grp) => {
                const label =
                  grp === 'physical' ? 'Фізичні' : grp === 'social' ? 'Соціальні' : 'Ментальні';
                const attrs = VTM_ATTR_LIST.filter((a) => a.group === grp);
                return (
                  <div
                    key={grp}
                    className="rounded-xl border border-stone-800 bg-[#171318] p-4 space-y-3"
                  >
                    <h5 className="font-display text-base font-bold text-red-300 border-b border-stone-800 pb-2">
                      {label}
                    </h5>
                    {attrs.map((attr) => {
                      const val = character.attributes[attr.id] || 1;
                      return (
                        <div key={attr.id} className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-white">{attr.name}</span>
                            <div className="flex items-center gap-1.5">
                              {[1, 2, 3, 4, 5].map((dot) => (
                                <button
                                  key={dot}
                                  type="button"
                                  onClick={() => handleSetAttribute(attr.id, dot)}
                                  className={`h-4 w-4 rounded-full border transition-colors cursor-pointer ${
                                    dot <= val
                                      ? 'border-red-500 bg-red-700'
                                      : 'border-stone-600 bg-stone-950 hover:border-red-400'
                                  }`}
                                  aria-label={`${attr.name}: ${dot}`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-[11px] text-stone-400">{attr.hint}</p>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 03: 27 SKILLS & SPECIALTIES */}
        {step === 'skills' && (
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-stone-800 pb-4">
              <div>
                <h4 className="font-display text-lg font-bold text-white">
                  Розподіл 27 Навичок і Спеціалізацій
                </h4>
                <p className="text-xs text-stone-400">
                  Схема «{skillPresetMeta.name}»: {skillPresetMeta.summary}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCharacter(randomizeVtmSkills)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-800/60 bg-red-950/40 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-900/60 hover:text-white transition-colors cursor-pointer"
                >
                  <Dices className="h-3.5 w-3.5" />
                  <span>Випадковий розподіл навичок</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCharacter(randomizeVtmSkillSpecialties)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-xs font-medium text-stone-200 hover:border-red-500/60 hover:text-white transition-colors cursor-pointer"
                >
                  <Dices className="h-3.5 w-3.5" />
                  <span>Випадкові спеціалізації</span>
                </button>
                {VTM_SKILL_PRESETS.map((pr) => (
                  <button
                    key={pr.id}
                    type="button"
                    onClick={() => updateField('skillPreset', pr.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      character.skillPreset === pr.id
                        ? 'bg-red-900 text-white'
                        : 'border border-stone-700 bg-stone-900 text-stone-300 hover:border-stone-500'
                    }`}
                  >
                    {pr.name}
                  </button>
                ))}
                <span
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs tabular-nums ${
                    skillSummary.exactMatch
                      ? 'border-emerald-700/60 bg-emerald-950/40 text-emerald-300'
                      : 'border-stone-700 bg-[#0d0a0e] text-stone-300'
                  }`}
                >
                  Крапок: {skillSummary.currentSum}/{skillSummary.targetSum}
                </span>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {(['physical', 'social', 'mental'] as const).map((grp) => {
                const label =
                  grp === 'physical' ? 'Фізичні' : grp === 'social' ? 'Соціальні' : 'Ментальні';
                const skills = VTM_SKILL_LIST.filter((s) => s.group === grp);
                return (
                  <div
                    key={grp}
                    className="rounded-xl border border-stone-800 bg-[#171318] p-4 space-y-2.5"
                  >
                    <h5 className="font-display text-base font-bold text-red-300 border-b border-stone-800 pb-2">
                      {label}
                    </h5>
                    {skills.map((sk) => {
                      const val = character.skills[sk.id] || 0;
                      const specVal = character.skillSpecialties[sk.id] || '';
                      return (
                        <div key={sk.id} className="space-y-1 py-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs sm:text-sm text-stone-200">{sk.name}</span>
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((dot) => (
                                <button
                                  key={dot}
                                  type="button"
                                  onClick={() => handleSetSkill(sk.id, dot)}
                                  className={`h-3.5 w-3.5 rounded-full border transition-colors cursor-pointer ${
                                    dot <= val
                                      ? 'border-red-500 bg-red-700'
                                      : 'border-stone-600 bg-stone-950 hover:border-red-400'
                                  }`}
                                  aria-label={`${sk.name}: ${dot}`}
                                />
                              ))}
                            </div>
                          </div>
                          {val > 0 && (
                            <input
                              type="text"
                              value={specVal}
                              onChange={(e) =>
                                setCharacter((prev) => ({
                                  ...prev,
                                  skillSpecialties: {
                                    ...prev.skillSpecialties,
                                    [sk.id]: e.target.value,
                                  },
                                }))
                              }
                              placeholder={`Спеціалізація (напр. ${sk.suggestedSpecs[0]})`}
                              className="w-full rounded border border-stone-800 bg-[#0d0a0e] px-2 py-1 text-[11px] text-stone-200 placeholder:text-stone-600 focus:border-red-500 focus:outline-none"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 04: PREDATOR TYPE & DISCIPLINES */}
        {step === 'disciplines' && (
          <div className="space-y-8">
            {/* Predator Types */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-3">
                <div>
                  <h4 className="font-display text-lg font-bold text-white">
                    1. Оберіть Тип хижака (спосіб полювання)
                  </h4>
                  <p className="text-xs text-stone-400">
                    Визначає спеціалізацію полювання, бонусну крапку Дисципліни, Переваги, Вади та
                    зрушення Людяності чи Сили Крові.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCharacter(randomizeVtmPredatorOnly)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-800/60 bg-red-950/40 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-900/60 hover:text-white transition-colors cursor-pointer"
                >
                  <Dices className="h-3.5 w-3.5" />
                  <span>Випадковий тип хижака</span>
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {VTM_PREDATOR_OPTIONS.map((pred) => {
                  const active = pred.id === character.predatorId;
                  return (
                    <button
                      key={pred.id}
                      type="button"
                      onClick={() => handleSelectPredator(pred.id)}
                      className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer space-y-1.5 ${
                        active
                          ? 'border-red-500 bg-red-950/35 text-white'
                          : 'border-stone-800 bg-[#171318] text-stone-300 hover:border-stone-700'
                      }`}
                    >
                      <p className="font-display text-sm font-bold text-white">
                        {pred.name.split(' (')[0]}
                      </p>
                      <p className="text-[11px] leading-snug text-stone-400">{pred.method}</p>
                      <p className="text-[11px] font-medium text-red-300 pt-1 border-t border-stone-800/80">
                        {pred.advantagesText}
                      </p>
                    </button>
                  );
                })}
              </div>

              {character.clanId !== 'thin-blood' && (
                <div className="flex flex-wrap items-center gap-4 rounded-xl border border-stone-800 bg-[#171318] p-4 text-xs">
                  <div>
                    <span className="font-semibold text-red-300">Бонус Дисципліни хижака: </span>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {selectedPredator.disciplineOptions.map((dId) => {
                        const meta = VTM_DISCIPLINES_FULL.find((d) => d.id === dId);
                        const active = character.predatorDiscipline === dId;
                        return (
                          <button
                            key={dId}
                            type="button"
                            onClick={() => {
                              setCharacter((prev) => {
                                const oldId = prev.predatorDiscipline;
                                const nextDisc = { ...prev.disciplines };
                                if (oldId && (nextDisc[oldId] || 0) > 0) {
                                  nextDisc[oldId] = (nextDisc[oldId] || 1) - 1;
                                }
                                nextDisc[dId] = Math.min(5, (nextDisc[dId] || 0) + 1);
                                return {
                                  ...prev,
                                  predatorDiscipline: dId,
                                  disciplines: nextDisc,
                                };
                              });
                            }}
                            className={`rounded-md px-2.5 py-1 font-medium cursor-pointer transition-colors ${
                              active
                                ? 'bg-purple-800 text-white'
                                : 'border border-stone-700 bg-stone-900 text-stone-300 hover:border-purple-500'
                            }`}
                          >
                            +1 {meta?.name || dId}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Disciplines & Powers */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-3">
                <div>
                  <h4 className="font-display text-lg font-bold text-white">
                    2. Дисципліни та Сили Крові
                  </h4>
                  <p className="text-xs text-stone-400">
                    Стандартне правило VtM 5e: встановіть 2 крапки в одній клановій Дисципліні й 1
                    крапку в іншій (+1 від Типу хижака), потім оберіть по 1 Силі на кожну здобуту
                    крапку.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCharacter(randomizeVtmDisciplinesAndPowers)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-800/60 bg-red-950/40 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-900/60 hover:text-white transition-colors cursor-pointer"
                >
                  <Dices className="h-3.5 w-3.5" />
                  <span>Випадкові дисципліни та сили</span>
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {availableDisciplinesList.map((disc) => {
                  const dots = character.disciplines[disc.id] || 0;
                  return (
                    <div
                      key={disc.id}
                      className="rounded-xl border border-stone-800 bg-[#171318] p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-stone-800 pb-2">
                        <div>
                          <h5 className="font-display text-base font-bold text-white">{disc.name}</h5>
                          <p className="text-[11px] text-stone-400">{disc.focus}</p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {[1, 2, 3, 4, 5].map((dot) => (
                            <button
                              key={dot}
                              type="button"
                              onClick={() => handleSetDisciplineDots(disc.id, dot)}
                              className={`h-4 w-4 rounded-full border transition-colors cursor-pointer ${
                                dot <= dots
                                  ? 'border-red-500 bg-red-700'
                                  : 'border-stone-600 bg-stone-950 hover:border-red-400'
                              }`}
                              aria-label={`${disc.name}: ${dot}`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        {disc.powers.map((pw) => {
                          const unlocked = dots >= pw.level;
                          const picked = character.selectedPowers.includes(pw.id);
                          return (
                            <button
                              key={pw.id}
                              type="button"
                              disabled={!unlocked}
                              onClick={() => handleTogglePower(pw.id)}
                              className={`w-full rounded-lg border p-2.5 text-left text-xs transition-colors ${
                                !unlocked
                                  ? 'border-stone-800/50 bg-[#100d11] text-stone-600 cursor-not-allowed'
                                  : picked
                                    ? 'border-red-500 bg-red-950/40 text-white cursor-pointer'
                                    : 'border-stone-800 bg-[#110e12] text-stone-300 hover:border-stone-600 cursor-pointer'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 font-semibold">
                                <span>
                                  Рівень {pw.level} · {pw.name}
                                </span>
                                <span className="font-mono text-[10px] text-red-300">
                                  {pw.cost}
                                </span>
                              </div>
                              <p className="mt-1 text-[11px] leading-snug opacity-85">
                                {pw.summary}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 05: MERITS, FLAWS, CONVICTIONS & BIO */}
        {step === 'merits' && (
          <div className="space-y-8">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Merits */}
              <div className="rounded-xl border border-stone-800 bg-[#171318] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-2">
                  <div>
                    <h4 className="font-display text-base font-bold text-white">
                      Переваги та Надбання
                    </h4>
                    <span className="font-mono text-xs text-red-300 tabular-nums">
                      Обрано крапок: {meritSum} / 7
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCharacter(randomizeVtmMeritsOnly)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-800/60 bg-red-950/40 px-2.5 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-900/60 hover:text-white transition-colors cursor-pointer"
                  >
                    <Dices className="h-3.5 w-3.5" />
                    <span>Випадкові переваги</span>
                  </button>
                </div>
                <div className="grid gap-2 max-h-80 overflow-y-auto pr-1">
                  {VTM_MERITS_CATALOG.map((m) => {
                    const active = character.selectedMerits.some((x) => x.id === m.id);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleToggleMerit(m.id)}
                        className={`rounded-lg border p-2.5 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-red-500 bg-red-950/35 text-white'
                            : 'border-stone-800 bg-[#100d11] text-stone-300 hover:border-stone-700'
                        }`}
                      >
                        <div className="flex items-center justify-between font-semibold">
                          <span>{m.name}</span>
                          <span className="text-[11px] text-stone-400">{m.category}</span>
                        </div>
                        <p className="mt-1 text-[11px] text-stone-400">{m.summary}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Flaws */}
              <div className="rounded-xl border border-stone-800 bg-[#171318] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-2">
                  <div>
                    <h4 className="font-display text-base font-bold text-white">Вади</h4>
                    <span className="font-mono text-xs text-red-300 tabular-nums">
                      Обрано крапок: {flawSum} (мін. 2)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCharacter(randomizeVtmFlawsOnly)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-800/60 bg-red-950/40 px-2.5 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-900/60 hover:text-white transition-colors cursor-pointer"
                  >
                    <Dices className="h-3.5 w-3.5" />
                    <span>Випадкові вади</span>
                  </button>
                </div>
                <div className="grid gap-2 max-h-80 overflow-y-auto pr-1">
                  {VTM_FLAWS_CATALOG.map((fl) => {
                    const active = character.selectedFlaws.some((x) => x.id === fl.id);
                    return (
                      <button
                        key={fl.id}
                        type="button"
                        onClick={() => handleToggleFlaw(fl.id)}
                        className={`rounded-lg border p-2.5 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-red-500 bg-red-950/35 text-white'
                            : 'border-stone-800 bg-[#100d11] text-stone-300 hover:border-stone-700'
                        }`}
                      >
                        <div className="flex items-center justify-between font-semibold">
                          <span>{fl.name}</span>
                          <span className="text-[11px] text-stone-400">{fl.category}</span>
                        </div>
                        <p className="mt-1 text-[11px] text-stone-400">{fl.summary}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Convictions, Blood Potency, Humanity, Bio */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-3">
                <div>
                  <h4 className="font-display text-lg font-bold text-white">
                    Погляди, Переконання, Опори й Біографія
                  </h4>
                  <p className="text-xs text-stone-400">
                    Згенеруйте резонанс, переконання, опору, амбіцію, бажання та нотатки історії окремо від Переваг і характеристик.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCharacter(randomizeVtmBeliefsAndBio)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-800/60 bg-red-950/40 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-900/60 hover:text-white transition-colors cursor-pointer"
                >
                  <Dices className="h-3.5 w-3.5" />
                  <span>Випадкові погляди й біографія</span>
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-xs font-medium text-stone-400 mb-1">
                  Сила Крові ({character.bloodPotency})
                </label>
                <input
                  type="range"
                  min={0}
                  max={5}
                  value={character.bloodPotency}
                  onChange={(e) => updateField('bloodPotency', Number(e.target.value))}
                  className="w-full accent-red-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-400 mb-1">
                  Людяність ({character.humanity}/10)
                </label>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={character.humanity}
                  onChange={(e) => updateField('humanity', Number(e.target.value))}
                  className="w-full accent-red-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-400 mb-1">
                  Початковий Голод ({character.hunger})
                </label>
                <input
                  type="range"
                  min={0}
                  max={5}
                  value={character.hunger}
                  onChange={(e) => updateField('hunger', Number(e.target.value))}
                  className="w-full accent-red-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-400 mb-1">Резонанс</label>
                <input
                  type="text"
                  value={character.resonance}
                  onChange={(e) => updateField('resonance', e.target.value)}
                  className="w-full rounded-lg border border-stone-700 bg-[#0c0a0d] px-3 py-1.5 text-sm text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-stone-400 mb-1">
                  Переконання (через «;»)
                </label>
                <input
                  type="text"
                  value={character.convictions.join('; ')}
                  onChange={(e) =>
                    updateField(
                      'convictions',
                      e.target.value.split(';').map((s) => s.trim()).filter(Boolean)
                    )
                  }
                  className="w-full rounded-lg border border-stone-700 bg-[#0c0a0d] px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-stone-400 mb-1">
                  Опори (через «;»)
                </label>
                <input
                  type="text"
                  value={character.touchstones.join('; ')}
                  onChange={(e) =>
                    updateField(
                      'touchstones',
                      e.target.value.split(';').map((s) => s.trim()).filter(Boolean)
                    )
                  }
                  className="w-full rounded-lg border border-stone-700 bg-[#0c0a0d] px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-stone-400 mb-1">Амбіція</label>
                <input
                  type="text"
                  value={character.ambition}
                  onChange={(e) => updateField('ambition', e.target.value)}
                  className="w-full rounded-lg border border-stone-700 bg-[#0c0a0d] px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-stone-400 mb-1">Бажання</label>
                <input
                  type="text"
                  value={character.desire}
                  onChange={(e) => updateField('desire', e.target.value)}
                  className="w-full rounded-lg border border-stone-700 bg-[#0c0a0d] px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-stone-400 mb-1">
                  Зовнішній вигляд
                </label>
                <textarea
                  rows={2}
                  value={character.appearance}
                  onChange={(e) => updateField('appearance', e.target.value)}
                  className="w-full rounded-lg border border-stone-700 bg-[#0c0a0d] px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-stone-400 mb-1">
                  Історія й Залучення
                </label>
                <textarea
                  rows={2}
                  value={character.history}
                  onChange={(e) => updateField('history', e.target.value)}
                  className="w-full rounded-lg border border-stone-700 bg-[#0c0a0d] px-3 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
              </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 06: OFFICIAL PRINTABLE 2-PAGE A4 SHEET */}
        {step === 'sheet' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-800 bg-[#181218] p-4">
              <div>
                <h4 className="font-display text-lg font-bold text-white">
                  Офіційний двосторінковий бланк VtM 5e (A4)
                </h4>
                <p className="text-xs text-stone-400">
                  Усі зміни автоматично синхронізуються. Підтримує друк на А4 або збереження в PDF.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsBlankSheet((b) => !b)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-900 px-3.5 py-2 text-xs font-medium text-stone-200 hover:border-red-500/50 cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>{isBlankSheet ? 'Показати заповнений' : 'Порожній бланк'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePrintSheet(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-red-900 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 transition-colors cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Друкувати / Зберегти PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCharacter(createInitialVtmCharacter())}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-900 px-3 py-2 text-xs text-stone-300 hover:text-white cursor-pointer"
                  title="Скинути до стартового зразка"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Скинути</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <VtmOfficialSheet character={character} isBlankMode={isBlankSheet} />
            </div>
          </div>
        )}

        {/* Footer step switcher */}
        <div className="mt-6 flex items-center justify-between border-t border-stone-800 pt-4">
          <button
            type="button"
            disabled={step === 'clan'}
            onClick={() => {
              const idx = STEPS.findIndex((s) => s.id === step);
              if (idx > 0) setStep(STEPS[idx - 1].id);
            }}
            className="rounded-lg border border-stone-700 bg-stone-900 px-4 py-2 text-xs font-medium text-stone-300 disabled:opacity-40 hover:border-stone-500 cursor-pointer disabled:cursor-not-allowed"
          >
            ← Попередній крок
          </button>

          {step !== 'sheet' ? (
            <button
              type="button"
              onClick={() => {
                const idx = STEPS.findIndex((s) => s.id === step);
                if (idx < STEPS.length - 1) setStep(STEPS[idx + 1].id);
              }}
              className="rounded-lg bg-red-900 px-5 py-2 text-xs font-semibold text-white hover:bg-red-800 transition-colors cursor-pointer"
            >
              Наступний крок →
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handlePrintSheet(false)}
              className="rounded-lg bg-red-900 px-5 py-2 text-xs font-semibold text-white hover:bg-red-800 transition-colors cursor-pointer"
            >
              Друкувати A4 →
            </button>
          )}
        </div>
      </div>

      <ClanQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onSelectClan={(clanId) => {
          handleSelectClan(clanId);
          setStep('clan');
        }}
      />
    </div>
  );
};

import React, { useState } from 'react';
import { CharacterClassId } from '../../types/morkborg';
import { ClassSelector } from './ClassSelector';
import {
  Skull,
  BookOpen,
  Dices,
  Plus,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';

interface GeneratorNavbarProps {
  currentTab: 'single' | 'rules' | 'gm';
  setCurrentTab: (tab: 'single' | 'rules' | 'gm') => void;
  selectedClass: CharacterClassId | 'random';
  onSelectClass: (cId: CharacterClassId | 'random') => void;
  onGenerateNew: () => void;
  onGettingBetter: () => void;
  onCopyText: () => void;
  copySuccess: boolean;
  openDiceModal: () => void;
  characterName: string;
  characterClassName: string;
}

export const GeneratorNavbar: React.FC<GeneratorNavbarProps> = ({
  currentTab,
  setCurrentTab,
  selectedClass,
  onSelectClass,
  onGenerateNew,
  onGettingBetter,
  onCopyText,
  copySuccess,
  openDiceModal,
  characterName,
  characterClassName,
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="no-print bg-[#0d0d0d] border-b-2 border-black relative z-20">
      <div className="px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        {/* Left: Brand + Active Character Summary */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="bg-[#fee715] text-black p-1 font-black border border-black shrink-0">
            <Skull className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div className="min-w-0 flex items-center gap-2">
            <span className="text-base font-heading font-black tracking-wider text-[#fee715] uppercase whitespace-nowrap">
              SCVMBIRTHER <span className="text-[#ff0055] text-xs font-mono">UA</span>
            </span>
            {characterName && (
              <div className="hidden sm:flex items-center gap-1.5 border-l border-gray-800 pl-2 text-xs font-mono min-w-0">
                <span className="text-[#ff0055] font-bold uppercase truncate">
                  {characterClassName}
                </span>
                <span className="font-heading font-bold text-white truncate">{characterName}</span>
              </div>
            )}
          </div>
        </div>

        {/* Center/Right Controls */}
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <div className="flex items-center gap-1 bg-[#1a1a1a] p-0.5 border border-black mr-1">
            <button
              type="button"
              onClick={() => setCurrentTab('single')}
              className={`px-2 py-1 text-xs font-heading tracking-wide uppercase transition-all flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                currentTab === 'single'
                  ? 'bg-[#fee715] text-black font-bold'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <Skull className="w-3.5 h-3.5" />
              <span>Картка</span>
            </button>

            <button
              type="button"
              onClick={() => setCurrentTab('gm')}
              className={`px-2 py-1 text-xs font-heading tracking-wide uppercase transition-all flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                currentTab === 'gm'
                  ? 'bg-[#fee715] text-black font-bold'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Майстер</span>
            </button>

            <button
              type="button"
              onClick={() => setCurrentTab('rules')}
              className={`px-2 py-1 text-xs font-heading tracking-wide uppercase transition-all flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                currentTab === 'rules'
                  ? 'bg-[#fee715] text-black font-bold'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Правила</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsDrawerOpen(!isDrawerOpen)}
            className={`px-2.5 py-1 text-xs font-heading font-bold uppercase border border-black shadow-[1px_1px_0px_#000] flex items-center gap-1.5 transition-all whitespace-nowrap cursor-pointer ${
              isDrawerOpen
                ? 'bg-[#ff0055] text-white'
                : 'bg-[#1e1e1e] text-[#fee715] hover:bg-[#2a2a2a]'
            }`}
          >
            <span>Класи та опції</span>
            {isDrawerOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={openDiceModal}
            className="p-1.5 bg-[#ff0055] text-white hover:bg-[#e0004c] border border-black shadow-[1px_1px_0px_#000] min-h-[30px] min-w-[30px] flex items-center justify-center font-bold text-xs uppercase cursor-pointer"
            title="Кубики"
          >
            <Dices className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onGenerateNew}
            className="px-2.5 py-1 bg-[#fee715] text-black font-heading text-xs font-bold uppercase border border-black shadow-[1px_1px_0px_#000] hover:bg-[#ffe000] transition-all flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>Новий</span>
          </button>
        </div>
      </div>

      {/* Collapsible Top Curtain */}
      {isDrawerOpen && (
        <div className="bg-[#121212] border-t-2 border-[#fee715] p-3 shadow-2xl space-y-3">
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-heading font-black text-[#fee715] uppercase tracking-wider">
                  Вибір Класу Персонажа
                </span>
                <span className="text-[10px] font-mono text-gray-400">
                  Натисніть клас для миттєвої генерації
                </span>
              </div>
              <ClassSelector
                selectedClass={selectedClass}
                onSelectClass={(cId) => {
                  onSelectClass(cId);
                  setIsDrawerOpen(false);
                }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-800">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onGettingBetter();
                    setIsDrawerOpen(false);
                  }}
                  className="px-3 py-1.5 bg-purple-800 hover:bg-purple-700 text-white font-heading font-bold text-xs uppercase border border-black shadow-[2px_2px_0px_#000] flex items-center gap-1.5 transition-all cursor-pointer"
                  title="Покращення персонажа за правилами Bare Bones"
                >
                  <TrendingUp className="w-4 h-4" />
                  <span>Покращити (Level Up)</span>
                </button>

                <button
                  type="button"
                  onClick={onCopyText}
                  className="px-3 py-1.5 bg-[#222] text-gray-200 hover:bg-[#333] border border-black shadow-[2px_2px_0px_#000] text-xs font-bold uppercase flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  {copySuccess ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copySuccess ? 'Скопійовано!' : 'Скопіювати текст'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

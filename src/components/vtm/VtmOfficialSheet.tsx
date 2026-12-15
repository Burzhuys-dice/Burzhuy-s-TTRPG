import React from 'react';
import {
  VTM_ATTR_LIST,
  VTM_BLOOD_POTENCY_TABLE,
  VTM_DISCIPLINES_FULL,
  VTM_FLAWS_CATALOG,
  VTM_GENERATOR_CLANS,
  VTM_MERITS_CATALOG,
  VTM_PREDATOR_OPTIONS,
  VTM_SKILL_LIST,
} from '../../data/vtmGeneratorData';
import { VtmAttributeMeta, VtmCharacterState, VtmDisciplineId, VtmSkillMeta } from '../../types/vtm';
import { resolveMediaUrl } from '../../utils/paths';
import './vtmSheet.css';

interface VtmOfficialSheetProps {
  character: VtmCharacterState;
  isBlankMode?: boolean;
}

const SheetDots: React.FC<{
  value: number;
  max?: number;
  highlightFromPredator?: number;
}> = ({ value, max = 5, highlightFromPredator }) => {
  return (
    <span className="vtm-dots">
      {Array.from({ length: max }, (_, idx) => {
        const dotNumber = idx + 1;
        const isFilled = dotNumber <= value;
        const isPredator = highlightFromPredator !== undefined && dotNumber === highlightFromPredator;
        return (
          <span
            key={dotNumber}
            className={`vtm-sheet-dot ${
              isFilled ? (isPredator ? 'predator-dot' : 'filled') : ''
            }`}
          />
        );
      })}
    </span>
  );
};

export const VtmOfficialSheet: React.FC<VtmOfficialSheetProps> = ({
  character,
  isBlankMode = false,
}) => {
  const clan = VTM_GENERATOR_CLANS.find((c) => c.id === character.clanId) || VTM_GENERATOR_CLANS[0];
  const predator = VTM_PREDATOR_OPTIONS.find((p) => p.id === character.predatorId);

  const healthMax = isBlankMode ? 10 : Math.min(10, (character.attributes.stamina || 1) + 3);
  const willpowerMax = isBlankMode
    ? 10
    : Math.min(10, (character.attributes.composure || 1) + (character.attributes.resolve || 1));

  const bpRow =
    VTM_BLOOD_POTENCY_TABLE.find((r) => r.level === character.bloodPotency) ||
    VTM_BLOOD_POTENCY_TABLE[1];

  const attrCols: { title: string; items: VtmAttributeMeta[] }[] = [
    { title: 'Фізичні', items: VTM_ATTR_LIST.filter((a) => a.group === 'physical') },
    { title: 'Соціальні', items: VTM_ATTR_LIST.filter((a) => a.group === 'social') },
    { title: 'Ментальні', items: VTM_ATTR_LIST.filter((a) => a.group === 'mental') },
  ];

  const skillCols: { title: string; items: VtmSkillMeta[] }[] = [
    { title: 'Фізичні', items: VTM_SKILL_LIST.filter((s) => s.group === 'physical') },
    { title: 'Соціальні', items: VTM_SKILL_LIST.filter((s) => s.group === 'social') },
    { title: 'Ментальні', items: VTM_SKILL_LIST.filter((s) => s.group === 'mental') },
  ];

  const activeDisciplines = isBlankMode
    ? []
    : (Object.entries(character.disciplines) as [VtmDisciplineId, number][]).filter(
        ([, dots]) => (dots || 0) > 0
      );

  const disciplineSlots = Array.from({ length: 6 }, (_, i) => activeDisciplines[i] || null);

  return (
    <div className="vtm-official-sheet-wrapper">
      {/* PAGE 1 */}
      <div className="vtm-sheet-page page-1">
        <div className="vtm-sheet-border">
          <div className="vtm-sheet-inner-border">
            <div className="vtm-title-banner">
              <div className="vtm-title-lines-left" />
              <div className="vtm-main-title">
                <h1 className="vtm-title-primary">VAMPIRE</h1>
                <p className="vtm-title-secondary">THE MASQUERADE · V5</p>
              </div>
              <div className="vtm-title-lines-right" />
              {!isBlankMode && (
                <img
                  src={resolveMediaUrl(clan.symbolPath)}
                  alt={clan.name}
                  referrerPolicy="no-referrer"
                  style={{ width: '34px', height: '34px', objectFit: 'contain' }}
                />
              )}
            </div>

            {/* 3x3 Character Profile */}
            <div className="vtm-profile-grid">
              <div className="vtm-profile-cell">
                <span className="vtm-cell-label">Ім’я:</span>
                <span className="vtm-cell-val">{isBlankMode ? '' : character.name}</span>
              </div>
              <div className="vtm-profile-cell">
                <span className="vtm-cell-label">Концепт:</span>
                <span className="vtm-cell-val">{isBlankMode ? '' : character.concept}</span>
              </div>
              <div className="vtm-profile-cell">
                <span className="vtm-cell-label">Тип хижака:</span>
                <span className="vtm-cell-val">
                  {isBlankMode ? '' : predator ? predator.name.split(' (')[0] : ''}
                </span>
              </div>
              <div className="vtm-profile-cell">
                <span className="vtm-cell-label">Гравець:</span>
                <span className="vtm-cell-val">{isBlankMode ? '' : character.player}</span>
              </div>
              <div className="vtm-profile-cell">
                <span className="vtm-cell-label">Амбіція:</span>
                <span className="vtm-cell-val">{isBlankMode ? '' : character.ambition}</span>
              </div>
              <div className="vtm-profile-cell">
                <span className="vtm-cell-label">Клан:</span>
                <span className="vtm-cell-val">{isBlankMode ? '' : clan.name}</span>
              </div>
              <div className="vtm-profile-cell">
                <span className="vtm-cell-label">Хроніка:</span>
                <span className="vtm-cell-val">{isBlankMode ? '' : character.chronicle}</span>
              </div>
              <div className="vtm-profile-cell">
                <span className="vtm-cell-label">Бажання:</span>
                <span className="vtm-cell-val">{isBlankMode ? '' : character.desire}</span>
              </div>
              <div className="vtm-profile-cell">
                <span className="vtm-cell-label">Покоління / Сір:</span>
                <span className="vtm-cell-val">
                  {isBlankMode ? '' : `${character.generation}-те${character.sire ? ` · ${character.sire}` : ''}`}
                </span>
              </div>
            </div>

            {/* Attributes */}
            <div className="vtm-section-header">
              <span className="vtm-section-title">Характеристики</span>
            </div>
            <div className="vtm-attributes-grid">
              {attrCols.map((col) => (
                <div key={col.title} className="vtm-attr-col">
                  <div className="vtm-col-title">{col.title}</div>
                  {col.items.map((attr) => (
                    <div key={attr.id} className="vtm-stat-row">
                      <span className="vtm-stat-name">{attr.name}</span>
                      <div className="vtm-dots-leader" />
                      <SheetDots value={isBlankMode ? 0 : character.attributes[attr.id] || 1} max={5} />
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Health & Willpower */}
            <div className="vtm-trackers-row">
              <div className="vtm-tracker-block">
                <span className="vtm-tracker-name">Здоров’я ({isBlankMode ? ' ' : healthMax})</span>
                <div className="vtm-tracker-boxes">
                  {Array.from({ length: 10 }, (_, idx) => {
                    const active = idx < healthMax;
                    let mark = '';
                    if (!isBlankMode && active) {
                      if (idx < character.healthAggravated) mark = '✕';
                      else if (idx < character.healthAggravated + character.healthSuperficial) mark = '/';
                    }
                    return (
                      <span
                        key={idx}
                        className={`vtm-track-box ${active ? '' : 'inactive'}`}
                      >
                        {mark}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="vtm-tracker-block">
                <span className="vtm-tracker-name">Сила волі ({isBlankMode ? ' ' : willpowerMax})</span>
                <div className="vtm-tracker-boxes">
                  {Array.from({ length: 10 }, (_, idx) => {
                    const active = idx < willpowerMax;
                    let mark = '';
                    if (!isBlankMode && active) {
                      if (idx < character.willpowerAggravated) mark = '✕';
                      else if (
                        idx <
                        character.willpowerAggravated + character.willpowerSuperficial
                      ) {
                        mark = '/';
                      }
                    }
                    return (
                      <span
                        key={idx}
                        className={`vtm-track-box ${active ? '' : 'inactive'}`}
                      >
                        {mark}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="vtm-section-header">
              <span className="vtm-section-title">Навички</span>
            </div>
            <div className="vtm-skills-grid">
              {skillCols.map((col) => (
                <div key={col.title} className="vtm-skill-col">
                  <div className="vtm-col-title">{col.title}</div>
                  {col.items.map((sk) => {
                    const val = isBlankMode ? 0 : character.skills[sk.id] || 0;
                    const spec = isBlankMode ? '' : character.skillSpecialties[sk.id] || '';
                    return (
                      <div key={sk.id} className="vtm-skill-row">
                        <span className="vtm-skill-title">
                          {sk.name}
                          {spec && <span className="vtm-skill-spec"> ({spec})</span>}
                        </span>
                        <div className="vtm-dots-leader" />
                        <SheetDots value={val} max={5} />
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Disciplines */}
            <div className="vtm-section-header">
              <span className="vtm-section-title">Дисципліни</span>
            </div>
            <div className="vtm-disciplines-grid">
              {disciplineSlots.map((entry, idx) => {
                if (!entry) {
                  return (
                    <div key={`empty-${idx}`} className="vtm-disc-box">
                      <div className="vtm-disc-header">
                        <span className="vtm-disc-name" style={{ color: '#9ca3af' }}>
                          Дисципліна
                        </span>
                        <div className="vtm-dots-leader" />
                        <SheetDots value={0} max={5} />
                      </div>
                      <div className="vtm-disc-powers">
                        <div className="vtm-line-row" />
                        <div className="vtm-line-row" />
                      </div>
                    </div>
                  );
                }

                const [dId, dots] = entry;
                const discMeta = VTM_DISCIPLINES_FULL.find((d) => d.id === dId);
                const chosenPowers = discMeta
                  ? discMeta.powers.filter(
                      (p) => character.selectedPowers.includes(p.id) && p.level <= dots
                    )
                  : [];
                const predatorDot = character.predatorDiscipline === dId ? dots : undefined;

                return (
                  <div key={dId} className="vtm-disc-box">
                    <div className="vtm-disc-header">
                      <span className="vtm-disc-name">{discMeta ? discMeta.name : dId}</span>
                      <div className="vtm-dots-leader" />
                      <SheetDots value={dots} max={5} highlightFromPredator={predatorDot} />
                    </div>
                    <div className="vtm-disc-powers">
                      {chosenPowers.length > 0 ? (
                        chosenPowers.map((pw) => (
                          <div key={pw.id} className="vtm-disc-power-item">
                            <span className="vtm-power-title">
                              {pw.level}. {pw.name}
                            </span>{' '}
                            <span style={{ color: '#555' }}>({pw.cost})</span>
                          </div>
                        ))
                      ) : (
                        <div style={{ color: '#78716c', fontStyle: 'italic' }}>
                          Сили не вибрано
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Tracker Bar */}
            <div className="vtm-bottom-bar">
              <div className="vtm-bottom-item">
                <span className="vtm-bottom-label">Резонанс:</span>
                <span className="vtm-resonance-line">
                  {isBlankMode ? '' : character.resonance}
                </span>
              </div>
              <div className="vtm-bottom-item">
                <span className="vtm-bottom-label">Голод:</span>
                <div className="vtm-tracker-boxes">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className={`vtm-hunger-box ${
                        !isBlankMode && n <= character.hunger ? 'filled' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="vtm-bottom-item">
                <span className="vtm-bottom-label">Людяність:</span>
                <div className="vtm-tracker-boxes">
                  {Array.from({ length: 10 }, (_, idx) => {
                    const boxIndex = idx + 1;
                    const filled = !isBlankMode && boxIndex <= character.humanity;
                    const stained =
                      !isBlankMode && boxIndex > 10 - character.stains && !filled;
                    return (
                      <span
                        key={boxIndex}
                        className={`vtm-humanity-box ${
                          filled ? 'filled' : stained ? 'stained' : ''
                        }`}
                      >
                        {stained ? '/' : ''}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="vtm-sheet-footer-note">
              Сторінка 1 з 2 · Бланк персонажа Vampire: The Masquerade 5th Edition
            </div>
          </div>
        </div>
      </div>

      {/* PAGE 2 */}
      <div className="vtm-sheet-page page-2">
        <div className="vtm-sheet-border">
          <div className="vtm-sheet-inner-border">
            <div className="vtm-page2-top-grid">
              <div className="vtm-boxed-card">
                <div className="vtm-card-title">Переконання й Опори</div>
                <div className="vtm-card-content">
                  {isBlankMode ? (
                    <>
                      <div className="vtm-line-row" />
                      <div className="vtm-line-row" />
                      <div className="vtm-line-row" />
                    </>
                  ) : (
                    <>
                      {character.convictions.map((c, idx) => (
                        <div key={`conv-${idx}`}>
                          <strong>П:</strong> {c}
                        </div>
                      ))}
                      {character.touchstones.map((t, idx) => (
                        <div key={`ts-${idx}`}>
                          <strong>Опора:</strong> {t}
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>

              <div className="vtm-boxed-card">
                <div className="vtm-card-title">Прокляття клану</div>
                <div className="vtm-card-content">
                  {isBlankMode ? (
                    <>
                      <div className="vtm-line-row" />
                      <div className="vtm-line-row" />
                      <div className="vtm-line-row" />
                    </>
                  ) : (
                    <>
                      <strong>{clan.name}:</strong> {clan.bane}
                    </>
                  )}
                </div>
              </div>

              <div className="vtm-boxed-card">
                <div className="vtm-card-title">Клановий примус</div>
                <div className="vtm-card-content">
                  {isBlankMode ? (
                    <>
                      <div className="vtm-line-row" />
                      <div className="vtm-line-row" />
                      <div className="vtm-line-row" />
                    </>
                  ) : (
                    <>
                      <strong>{clan.compulsionName}:</strong> {clan.compulsionEffect}
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="vtm-page2-main-grid">
              {/* Left Column: Merits & Flaws + Notes */}
              <div className="vtm-page2-left-col">
                <div className="vtm-section-header" style={{ marginTop: 0 }}>
                  <span className="vtm-section-title">Переваги й Надбання</span>
                </div>
                <div className="vtm-merits-list" style={{ marginBottom: '6px' }}>
                  {Array.from({ length: 7 }, (_, idx) => {
                    const entry = !isBlankMode ? character.selectedMerits[idx] : undefined;
                    const meta = entry
                      ? VTM_MERITS_CATALOG.find((m) => m.id === entry.id)
                      : undefined;
                    return (
                      <div key={`m-${idx}`} className="vtm-merit-row">
                        <span className="vtm-merit-name">
                          {meta ? `${meta.name.replace(/\s*\([^)]+\)/, '')}` : ''}
                          {entry?.note ? ` (${entry.note})` : ''}
                        </span>
                        <div className="vtm-dots-leader" />
                        <SheetDots value={entry ? entry.dots : 0} max={5} />
                      </div>
                    );
                  })}
                </div>

                <div className="vtm-section-header">
                  <span className="vtm-section-title">Вади</span>
                </div>
                <div className="vtm-merits-list" style={{ marginBottom: '6px' }}>
                  {Array.from({ length: 5 }, (_, idx) => {
                    const entry = !isBlankMode ? character.selectedFlaws[idx] : undefined;
                    const meta = entry
                      ? VTM_FLAWS_CATALOG.find((f) => f.id === entry.id)
                      : undefined;
                    return (
                      <div key={`f-${idx}`} className="vtm-merit-row">
                        <span className="vtm-merit-name">
                          {meta ? `${meta.name.replace(/\s*\([^)]+\)/, '')}` : ''}
                          {entry?.note ? ` (${entry.note})` : ''}
                        </span>
                        <div className="vtm-dots-leader" />
                        <SheetDots value={entry ? entry.dots : 0} max={5} />
                      </div>
                    );
                  })}
                </div>

                <div className="vtm-section-header">
                  <span className="vtm-section-title">Нотатки й Зв’язки</span>
                </div>
                <div className="vtm-notes-box">
                  {isBlankMode ? '' : character.notes || 'Додаткові примітки котерії та прихистків...'}
                </div>
              </div>

              {/* Right Column: Blood Potency & Bio */}
              <div className="vtm-page2-right-col">
                <div className="vtm-bp-header-row">
                  <span className="vtm-section-title-inline">Сила Крові</span>
                  <div className="vtm-dots-10">
                    {Array.from({ length: 10 }, (_, idx) => (
                      <span
                        key={idx}
                        className={`vtm-sheet-dot ${
                          !isBlankMode && idx + 1 <= character.bloodPotency ? 'filled' : ''
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <table className="vtm-bp-table">
                  <tbody>
                    <tr>
                      <td>
                        <span className="vtm-bp-cell-label">Сплеск Крові</span>
                        <span className="vtm-bp-cell-val">
                          {isBlankMode ? '—' : bpRow.bloodSurge}
                        </span>
                      </td>
                      <td>
                        <span className="vtm-bp-cell-label">Зцілення за Збурення</span>
                        <span className="vtm-bp-cell-val">
                          {isBlankMode ? '—' : bpRow.mendAmount}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="vtm-bp-cell-label">Бонус до Дисциплін</span>
                        <span className="vtm-bp-cell-val">
                          {isBlankMode ? '—' : bpRow.powerBonus}
                        </span>
                      </td>
                      <td>
                        <span className="vtm-bp-cell-label">Перекид Збурення</span>
                        <span className="vtm-bp-cell-val">
                          {isBlankMode ? '—' : bpRow.rouseReroll}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="vtm-bp-cell-label">Згубність Прокляття</span>
                        <span className="vtm-bp-cell-val">
                          {isBlankMode ? '—' : bpRow.baneSeverity}
                        </span>
                      </td>
                      <td>
                        <span className="vtm-bp-cell-label">Обмеження харчування</span>
                        <span className="vtm-bp-cell-val">
                          {isBlankMode ? '—' : bpRow.feedingPenalty}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>

                <div className="vtm-xp-row">
                  <span>
                    <span className="vtm-xp-label">Загальний досвід: </span>
                    {isBlankMode ? '____' : character.xpTotal}
                  </span>
                  <span>
                    <span className="vtm-xp-label">Витрачено: </span>
                    {isBlankMode ? '____' : character.xpSpent}
                  </span>
                </div>

                <div className="vtm-section-header">
                  <span className="vtm-section-title">Біографія й Зовнішність</span>
                </div>
                <div className="vtm-bio-grid">
                  <div className="vtm-bio-row">
                    <span className="vtm-bio-label">Справжній вік:</span>
                    <span className="vtm-bio-line">{isBlankMode ? '' : character.trueAge}</span>
                  </div>
                  <div className="vtm-bio-row">
                    <span className="vtm-bio-label">Вік на вигляд:</span>
                    <span className="vtm-bio-line">{isBlankMode ? '' : character.apparentAge}</span>
                  </div>
                  <div className="vtm-bio-row">
                    <span className="vtm-bio-label">Народження / Смерть:</span>
                    <span className="vtm-bio-line">
                      {isBlankMode
                        ? ''
                        : [character.dateOfBirth, character.dateOfDeath].filter(Boolean).join(' / ')}
                    </span>
                  </div>
                  <div className="vtm-bio-row">
                    <span className="vtm-bio-label">Особливі прикмети:</span>
                    <span className="vtm-bio-line">
                      {isBlankMode ? '' : character.distinguishingFeatures}
                    </span>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <span className="vtm-bio-label" style={{ display: 'block', marginBottom: '2px' }}>
                      Зовнішній вигляд
                    </span>
                    <div className="vtm-notes-box" style={{ minHeight: '42px' }}>
                      {isBlankMode ? '' : character.appearance}
                    </div>
                  </div>
                  <div style={{ marginTop: '4px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <span className="vtm-bio-label" style={{ display: 'block', marginBottom: '2px' }}>
                      Історія й Залучення
                    </span>
                    <div className="vtm-notes-box" style={{ minHeight: '64px' }}>
                      {isBlankMode ? '' : character.history}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="vtm-sheet-footer-note">
              Сторінка 2 з 2 · Переваги, Сила Крові та Біографія
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export type VtmAttributeId =
  | 'strength'
  | 'dexterity'
  | 'stamina'
  | 'charisma'
  | 'manipulation'
  | 'composure'
  | 'intelligence'
  | 'wits'
  | 'resolve';

export type VtmSkillId =
  | 'athletics'
  | 'brawl'
  | 'craft'
  | 'drive'
  | 'firearms'
  | 'larceny'
  | 'melee'
  | 'stealth'
  | 'survival'
  | 'animal_ken'
  | 'etiquette'
  | 'insight'
  | 'intimidation'
  | 'leadership'
  | 'performance'
  | 'persuasion'
  | 'streetwise'
  | 'subterfuge'
  | 'academics'
  | 'awareness'
  | 'finance'
  | 'investigation'
  | 'medicine'
  | 'occult'
  | 'politics'
  | 'science'
  | 'technology';

export type VtmDisciplineId =
  | 'animalism'
  | 'auspex'
  | 'blood_sorcery'
  | 'celerity'
  | 'dominate'
  | 'fortitude'
  | 'obfuscate'
  | 'oblivion'
  | 'potence'
  | 'presence'
  | 'protean'
  | 'thin_blood_alchemy';

export type VtmClanId =
  | 'brujah'
  | 'ventrue'
  | 'gangrel'
  | 'malkavian'
  | 'nosferatu'
  | 'toreador'
  | 'tremere'
  | 'caitiff'
  | 'thin-blood'
  | 'banu_haqim'
  | 'hecata'
  | 'lasombra'
  | 'ministry'
  | 'ravnos'
  | 'salubri'
  | 'tzimisce';

export interface VtmClanProfile {
  id: VtmClanId;
  name: string;
  subtitle: string;
  category: 'core' | 'outsider' | 'expanded';
  symbolPath: string;
  desc: string;
  disciplines: VtmDisciplineId[];
  bane: string;
  compulsionName: string;
  compulsionEffect: string;
}

export interface VtmAttributeMeta {
  id: VtmAttributeId;
  name: string;
  group: 'physical' | 'social' | 'mental';
  hint: string;
}

export interface VtmSkillMeta {
  id: VtmSkillId;
  name: string;
  group: 'physical' | 'social' | 'mental';
  requiresAutoSpec?: boolean;
  suggestedSpecs: string[];
}

export interface VtmDisciplinePower {
  id: string;
  level: 1 | 2 | 3 | 4 | 5;
  name: string;
  cost: string;
  pool: string;
  summary: string;
}

export interface VtmDisciplineMeta {
  id: VtmDisciplineId;
  name: string;
  focus: string;
  powers: VtmDisciplinePower[];
}

export interface VtmPredatorOption {
  id: string;
  name: string;
  method: string;
  specOptions: { skillId: VtmSkillId; label: string }[];
  disciplineOptions: VtmDisciplineId[];
  humanityDelta: number;
  bloodPotencyDelta: number;
  advantagesText: string;
  flawsText: string;
  defaultMeritIds: string[];
  defaultFlawIds: string[];
}

export interface VtmMeritOrFlaw {
  id: string;
  name: string;
  kind: 'merit' | 'flaw';
  category: string;
  dots: number;
  summary: string;
}

export interface VtmSkillPreset {
  id: 'jack' | 'balanced' | 'specialist';
  name: string;
  pattern: number[];
  summary: string;
}

export interface VtmQuizQuestion {
  text: string;
  options: {
    text: string;
    scores: Partial<Record<VtmClanId | 'unknown', number>>;
  }[];
}

export interface VtmBloodPotencyRow {
  level: number;
  bloodSurge: string;
  mendAmount: string;
  powerBonus: string;
  rouseReroll: string;
  baneSeverity: number;
  feedingPenalty: string;
}

export interface VtmCharacterState {
  name: string;
  player: string;
  chronicle: string;
  concept: string;
  ambition: string;
  desire: string;
  sire: string;
  generation: number;
  clanId: VtmClanId;
  predatorId: string;
  predatorDiscipline: VtmDisciplineId | null;
  predatorSpecSkill: VtmSkillId | null;
  predatorSpecText: string;
  skillPreset: 'jack' | 'balanced' | 'specialist';
  attributes: Record<VtmAttributeId, number>;
  skills: Record<VtmSkillId, number>;
  skillSpecialties: Partial<Record<VtmSkillId, string>>;
  freeSpecSkill: VtmSkillId | null;
  freeSpecText: string;
  disciplines: Partial<Record<VtmDisciplineId, number>>;
  selectedPowers: string[];
  selectedMerits: { id: string; note?: string; dots: number }[];
  selectedFlaws: { id: string; note?: string; dots: number }[];
  convictions: string[];
  touchstones: string[];
  bloodPotency: number;
  humanity: number;
  stains: number;
  hunger: number;
  resonance: string;
  healthSuperficial: number;
  healthAggravated: number;
  willpowerSuperficial: number;
  willpowerAggravated: number;
  xpTotal: number;
  xpSpent: number;
  trueAge: string;
  apparentAge: string;
  dateOfBirth: string;
  dateOfDeath: string;
  appearance: string;
  distinguishingFeatures: string;
  history: string;
  notes: string;
}

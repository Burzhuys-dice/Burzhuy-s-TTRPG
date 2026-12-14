export type CharacterClassId =
  | 'fanged_deserter'
  | 'gutterborn_scum'
  | 'esoteric_hermit'
  | 'wretched_royalty'
  | 'heretical_priest'
  | 'occult_herbmaster'
  | 'dead_gods_prophet'
  | 'sacrilegious_songbird'
  | 'pale_one'
  | 'cursed_skinwalker'
  | 'forlorn_philosopher';

export interface AbilityScore {
  raw: number;
  modifier: number;
}

export interface WeaponItem {
  name: string;
  damage: string;
  description: string;
  slots?: number;
}

export interface ArmorItem {
  name: string;
  armorValue: string;
  description: string;
  slots?: number;
}

export interface GearItem {
  id: string;
  name: string;
  description?: string;
  slots?: number;
}

export interface ScrollItem {
  name: string;
  type: 'Нечистий' | 'Священний';
  effect: string;
}

export interface CarryingContainer {
  name: string;
  capacityBonus: number;
}

export interface Character {
  id: string;
  name: string;
  classId: CharacterClassId;
  className: string;
  maxHp: number;
  currentHp: number;
  omens: number;
  maxOmens: number;
  silver: number;
  abilities: {
    strength: AbilityScore;
    agility: AbilityScore;
    presence: AbilityScore;
    toughness: AbilityScore;
  };
  weapon: WeaponItem;
  armor: ArmorItem;
  carryingContainer: CarryingContainer;
  foodDays: number;
  gear: GearItem[];
  customEquipment: GearItem[];
  scrolls: ScrollItem[];
  classAbilityName: string;
  classAbilityDescription: string;
  uniqueStarterItemOrTrait: {
    name: string;
    description: string;
  };
  origin: string;
  troublingTale: string;
  terribleTraits: [string, string];
  brokenBody: string;
  badHabit: string;
}

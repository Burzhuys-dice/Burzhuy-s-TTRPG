import { Character, CharacterClassId, ScrollItem } from '../types/morkborg';
import {
  ARMORS_TABLE,
  BAD_HABITS,
  BROKEN_BODIES,
  CLASSES_DATA,
  CONTAINERS_TABLE,
  GEAR_TABLE_A,
  GEAR_TABLE_B,
  MORKBORG_NAMES,
  SACRED_SCROLLS,
  TERRIBLE_TRAITS,
  TROUBLING_TALES,
  UNCLEAN_SCROLLS,
  WEAPONS_TABLE,
} from '../data/morkborgTables';
import { getAbilityModifier, pickRandom, roll, rollDice } from './dice';

export function generateName(): string {
  return pickRandom(MORKBORG_NAMES);
}

const ALL_CLASS_IDS = Object.keys(CLASSES_DATA) as CharacterClassId[];

export function generateCharacter(selectedClass: CharacterClassId | 'random'): Character {
  const classId: CharacterClassId =
    selectedClass === 'random' ? pickRandom(ALL_CLASS_IDS) : selectedClass;

  const classDef = CLASSES_DATA[classId];

  const rollAbility = (cfg: { count: number; offset: number }) => {
    const raw = Math.max(3, Math.min(18, rollDice(cfg.count, 6) + cfg.offset));
    return {
      raw,
      modifier: getAbilityModifier(raw),
    };
  };

  const abilities = {
    strength: rollAbility(classDef.abilityDice.strength),
    agility: rollAbility(classDef.abilityDice.agility),
    presence: rollAbility(classDef.abilityDice.presence),
    toughness: rollAbility(classDef.abilityDice.toughness),
  };

  const maxHp = Math.max(1, roll(classDef.hpDie) + abilities.toughness.modifier);
  const maxOmens = roll(classDef.omenDie);
  const silver =
    rollDice(classDef.silverFormula.count, classDef.silverFormula.sides) *
    classDef.silverFormula.multiplier;

  const weaponIndex = Math.min(WEAPONS_TABLE.length - 1, roll(classDef.maxWeaponDie) - 1);
  const weapon = { ...WEAPONS_TABLE[weaponIndex] };

  const armorIndex = Math.min(ARMORS_TABLE.length - 1, roll(classDef.maxArmorDie) - 1);
  const armor = { ...ARMORS_TABLE[armorIndex] };

  const carryingContainer = { ...pickRandom(CONTAINERS_TABLE) };
  const foodDays = roll(4);

  const gearA = pickRandom(GEAR_TABLE_A);
  const gearB = pickRandom(GEAR_TABLE_B);

  const gear = [
    { id: `gear_a_${Date.now()}_1`, ...gearA },
    { id: `gear_b_${Date.now()}_2`, ...gearB },
  ];

  const scrolls: ScrollItem[] = [];
  if (classDef.startsWithScroll === 'sacred') {
    scrolls.push({ ...pickRandom(SACRED_SCROLLS) });
  } else if (classDef.startsWithScroll === 'unclean') {
    scrolls.push({ ...pickRandom(UNCLEAN_SCROLLS) });
  } else if (classDef.startsWithScroll === 'either') {
    const pool = roll(2) === 1 ? SACRED_SCROLLS : UNCLEAN_SCROLLS;
    scrolls.push({ ...pickRandom(pool) });
  } else if (classId !== 'fanged_deserter' && roll(10) === 1) {
    const pool = roll(2) === 1 ? SACRED_SCROLLS : UNCLEAN_SCROLLS;
    scrolls.push({ ...pickRandom(pool) });
  }

  const trait1 = pickRandom(TERRIBLE_TRAITS);
  let trait2 = pickRandom(TERRIBLE_TRAITS);
  if (trait2 === trait1) {
    trait2 = TERRIBLE_TRAITS[(TERRIBLE_TRAITS.indexOf(trait1) + 3) % TERRIBLE_TRAITS.length];
  }

  return {
    id: `char_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: generateName(),
    classId,
    className: classDef.nameUk,
    maxHp,
    currentHp: maxHp,
    omens: maxOmens,
    maxOmens,
    silver,
    abilities,
    weapon,
    armor,
    carryingContainer,
    foodDays,
    gear,
    customEquipment: [],
    scrolls,
    classAbilityName: classDef.classAbilityName,
    classAbilityDescription: classDef.classAbilityDescription,
    uniqueStarterItemOrTrait: pickRandom(classDef.starterFeatures),
    origin: pickRandom(classDef.origins),
    troublingTale: pickRandom(TROUBLING_TALES),
    terribleTraits: [trait1, trait2],
    brokenBody: pickRandom(BROKEN_BODIES),
    badHabit: pickRandom(BAD_HABITS),
  };
}

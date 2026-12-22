import {
  applyRest,
  getDerivedStats,
  getProficiencyBonus,
  previewRestChanges,
  resetSpellSlots
} from './characterRules';

describe('character rules used by the companion sheet', () => {
  test('preserves a stored armor class for equipped or natural armor', () => {
    expect(getDerivedStats({ level: 1, dexterity: 10, constitution: 18, armorClass: 17 }, { class: 'Barbarian', race: 'Tortle' }).armorClass).toBe(17);
  });

  test('derives a barbarian fallback armor class when no value is stored', () => {
    expect(getDerivedStats({ level: 1, dexterity: 16, constitution: 14, armorClass: 0 }, { class: 'Barbarian' }).armorClass).toBe(15);
  });

  test('resets only the resources appropriate to a long rest', () => {
    const rested = applyRest({
      type: 'long',
      stats: { HP: 4, MaxHP: 12, tempHP: 3, spellSlots: { 1: [true, false], 2: [true] } }
    });
    expect(rested).toMatchObject({ HP: 12, tempHP: 0, spellSlots: { 1: [false, false], 2: [false] } });
  });

  test('describes tracked rest changes for the confirmation preview', () => {
    const changes = previewRestChanges({ type: 'long', stats: { HP: 5, MaxHP: 10, tempHP: 2, spellSlots: { 1: [true] } }, conditions: ['Poisoned'] });
    expect(changes).toEqual(expect.arrayContaining([
      'Temporary HP will be cleared.',
      'HP will restore to 10.',
      'Used spell slots will be restored.'
    ]));
  });

  test('calculates proficiency bonus and preserves spell-slot shapes', () => {
    expect(getProficiencyBonus(9)).toBe(4);
    expect(resetSpellSlots({ 1: [true, false], 3: [true] })).toEqual({ 1: [false, false], 3: [false] });
  });
});

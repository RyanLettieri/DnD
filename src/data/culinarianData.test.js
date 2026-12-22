import { CULINARIAN_PROGRESSION, CULINARIAN_RECIPES, CULINARIAN_SLOT_TABLE } from './culinarianData';

describe('Culinarian handbook progression', () => {
  test('defines the handbook features at their correct character levels', () => {
    expect(CULINARIAN_PROGRESSION).toHaveLength(16);
    expect(CULINARIAN_PROGRESSION.map(feature => Array.isArray(feature) ? feature[0] : feature.level)).toEqual(
      [1, 1, 2, 3, 4, 5, 7, 9, 10, 11, 13, 15, 17, 18, 19, 20]
    );
  });

  test('has a full-caster slot row for every level', () => {
    expect(CULINARIAN_SLOT_TABLE).toHaveLength(20);
    expect(CULINARIAN_SLOT_TABLE[0]).toEqual([2, 0, 0, 0, 0, 0, 0, 0, 0]);
    expect(CULINARIAN_SLOT_TABLE[1]).toEqual([3, 0, 0, 0, 0, 0, 0, 0, 0]);
    expect(CULINARIAN_SLOT_TABLE[2]).toEqual([4, 2, 0, 0, 0, 0, 0, 0, 0]);
    expect(CULINARIAN_SLOT_TABLE[16][8]).toBe(1);
    expect(CULINARIAN_SLOT_TABLE[19]).toEqual([4, 3, 3, 3, 3, 2, 2, 1, 1]);
  });

  test('provides recipe options at cantrip and spell levels one through nine', () => {
    expect(Object.keys(CULINARIAN_RECIPES).sort()).toEqual(
      ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
    );
    Object.values(CULINARIAN_RECIPES).forEach(recipes => {
      expect(recipes.length).toBeGreaterThan(0);
      expect(new Set(recipes).size).toBe(recipes.length);
    });
  });

  test('includes all five disciplines with features at levels 3, 6, 10 and 14', () => {
    const { CULINARIAN_DISCIPLINES } = require('./culinarianData');
    expect(Object.keys(CULINARIAN_DISCIPLINES)).toEqual([
      'Flesh Eater',
      'Wild Forager',
      'Grand Host',
      'Alchemical Gourmand',
      'Confectioner'
    ]);
    Object.values(CULINARIAN_DISCIPLINES).forEach(features => {
      expect(features.map(([level]) => level)).toEqual([3, 6, 10, 14]);
    });
  });
});

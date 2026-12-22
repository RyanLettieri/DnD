import { isStoredPortrait } from './portraitStore';

describe('portrait storage references', () => {
  test('recognizes IndexedDB-backed portrait references without treating normal paths as blobs', () => {
    expect(isStoredPortrait('idb://portrait/portrait_123_abc')).toBe(true);
    expect(isStoredPortrait('/tortle-portrait.png')).toBe(false);
    expect(isStoredPortrait('https://example.com/portrait.webp')).toBe(false);
    expect(isStoredPortrait('')).toBe(false);
  });
});

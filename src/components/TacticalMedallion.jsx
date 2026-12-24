import React from 'react';

const supportedMedallions = new Set([
  'strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma',
  'damage', 'heal', 'maxhp', 'armor', 'initiative', 'speed'
]);

export default function TacticalMedallion({ name = 'maxhp', className = '', title }) {
  const symbol = supportedMedallions.has(name) ? name : 'maxhp';
  return (
    <svg
      className={`tactical-medallion ${className}`.trim()}
      viewBox="0 0 128 128"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
    >
      <use href={`/ui-medallions.svg#${symbol}`} />
    </svg>
  );
}

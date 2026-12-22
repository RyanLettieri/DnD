import React from 'react';
import { ARTWORK_SYSTEM } from '../data/artwork';

const supportedSections = ['combat', 'spellbook', 'inventory', 'background', 'actions', 'skills', 'features', 'notes', 'culinary'];

export default function SectionEmblem({ section, className = '' }) {
  const normalizedSection = section === 'spells' ? 'spellbook' : section === 'culinarian' ? 'spellbook' : section === 'main' ? 'background' : section;
  const symbol = supportedSections.includes(normalizedSection) ? normalizedSection : 'notes';
  return (
    <svg className={`section-emblem ${className}`.trim()} viewBox="0 0 800 800" aria-hidden="true">
      <use href={`${ARTWORK_SYSTEM.sectionEmblemSprite}#${symbol}`} />
    </svg>
  );
}

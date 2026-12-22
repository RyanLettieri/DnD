import React from 'react';

const supportedSections = ['combat', 'spellbook', 'inventory', 'background', 'actions', 'skills', 'features', 'notes', 'culinary'];

export default function SectionEmblem({ section, className = '' }) {
  const symbol = section === 'spells' ? 'spellbook' : section === 'culinarian' ? 'spellbook' : supportedSections.includes(section) ? section : 'notes';
  return (
    <svg className={`section-emblem ${className}`.trim()} viewBox="0 0 800 800" aria-hidden="true">
      <use href={`/section-emblems.svg#${symbol}`} />
    </svg>
  );
}

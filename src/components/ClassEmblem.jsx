import React from 'react';
import { ARTWORK_SYSTEM } from '../data/artwork';

const classSlug = (value) => String(value || 'generic').toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function ClassEmblem({ characterClass, className = '', title }) {
  const slug = classSlug(characterClass);
  const supported = ARTWORK_SYSTEM.classes.map(className => classSlug(className));
  const symbol = supported.includes(slug) ? slug : 'generic';
  return (
    <svg className={`class-emblem ${className}`.trim()} viewBox="0 0 800 800" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : 'true'}>
      <use href={`${ARTWORK_SYSTEM.classEmblemSprite}#${symbol}`} />
    </svg>
  );
}

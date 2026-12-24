import React from 'react';
import { ARTWORK_SYSTEM } from '../data/artwork';

const classSlug = (value) => String(value || 'generic').toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function ClassEmblem({ characterClass, className = '', title }) {
  const slug = classSlug(characterClass);
  const supported = ARTWORK_SYSTEM.classes.map(className => classSlug(className));
  const symbol = supported.includes(slug) ? slug : 'generic';
  return (
    <svg className={`class-emblem ${className}`.trim()} data-class={slug} viewBox="0 0 800 800" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : 'true'}>
      <circle className="class-emblem-outer" cx="400" cy="400" r="314" />
      <circle className="class-emblem-outer-dash" cx="400" cy="400" r="302" />
      <path className="class-emblem-cardinal" d="M400 54v42M400 704v42M54 400h42M704 400h42" />
      <use href={`${ARTWORK_SYSTEM.classEmblemSprite}#${symbol}`} />
    </svg>
  );
}

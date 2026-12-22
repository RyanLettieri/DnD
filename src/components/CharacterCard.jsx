import React from 'react';
import ClassEmblem from './ClassEmblem';
import PortraitImage from './PortraitImage';

const CharacterCard = ({ character, onSelect, onEdit, onDelete }) => {
  const formatDate = (timestamp) => {
    return timestamp ? new Date(timestamp).toLocaleDateString() : 'Not played yet';
  };

  return (
    <div 
      className="modern-character-card parchment-card p-5 rounded-xl cursor-pointer transition-all duration-200"
      data-character-class={String(character.class || 'adventurer').toLowerCase().replace(/[^a-z0-9]+/g, '-')}
      onClick={() => onSelect(character.id)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(character.id);
        }
      }}
      role="group"
      tabIndex="0"
      aria-label={`${character.name}, level ${character.level} ${character.class}`}
    >
      {/* Character Portrait */}
      <div className="modern-card-portrait flex justify-center mb-4">
        <div className="modern-card-portrait-frame w-24 h-24 rounded-full overflow-hidden border-4 border-artificerBronze/50 bg-gray-700/50 flex items-center justify-center">
          <ClassEmblem characterClass={character.class} className="modern-card-emblem" />
          {character.portrait ? (
            <PortraitImage
              src={character.portrait} 
              alt={character.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <PortraitImage src="/default-adventurer-portrait.svg" alt="" className="w-full h-full object-cover" />
          )}
        </div>
      </div>

      {/* Character Info */}
      <div className="modern-card-identity text-center space-y-2">
        <h3 className="parchment-text text-xl font-bold">{character.name}</h3>
        <div className="parchment-text-light text-sm space-y-1">
          <div className="modern-card-class"><span className="modern-card-class-sigil"><ClassEmblem characterClass={character.class} /></span>{character.class || "Adventurer"}{character.subclass ? ` · ${character.subclass}` : ""}</div>
          <div>Level {character.level} · {character.race || "Race not set"}</div>
        </div>
      </div>

      {character.conditions?.length > 0 && (
        <div className="mt-3 empty-state py-2">
          {character.conditions.length} active condition{character.conditions.length === 1 ? '' : 's'}
        </div>
      )}

      {/* Stats Preview */}
      <div className="modern-card-stats mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="parchment-card p-2 rounded">
          <div className="parchment-text-light text-xs">HP</div>
          <div className="parchment-text font-bold">{character.stats?.HP || 0}/{character.stats?.MaxHP || 0}</div>
        </div>
        <div className="parchment-card p-2 rounded">
          <div className="parchment-text-light text-xs">AC</div>
          <div className="parchment-text font-bold">{character.stats?.armorClass || 10}</div>
        </div>
        <div className="parchment-card p-2 rounded">
          <div className="parchment-text-light text-xs">Speed</div>
          <div className="parchment-text font-bold">{character.stats?.speed || 30}</div>
        </div>
      </div>

      <div className="modern-card-health" role="progressbar" aria-label="Hit points" aria-valuemin={0} aria-valuemax={Number(character.stats?.MaxHP) || 0} aria-valuenow={Math.max(0, Number(character.stats?.HP) || 0)}><span style={{ width: `${Math.max(0, Math.min(100, (Number(character.stats?.HP) || 0) / Math.max(1, Number(character.stats?.MaxHP) || 1) * 100))}%` }} /></div>

      {/* Last Modified */}
      <div className="modern-card-updated mt-4 text-center">
        <div className="parchment-text-light text-xs">
          Last played: {formatDate(character.lastModified)}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 flex gap-2 justify-center">
        <button
          onClick={(e) => { e.stopPropagation(); onSelect(character.id); }}
          className="action-button primary text-sm px-3 py-1"
          aria-label={`Open ${character.name}`}
        >
          Open
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit(character);
          }}
          className="action-button utility text-sm px-3 py-1"
        >
          Edit
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(character);
          }}
          className="action-button danger text-sm px-3 py-1"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default CharacterCard;

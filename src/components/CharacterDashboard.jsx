import React, { useState } from 'react';
import { Theater, Search, Plus, Users, Sun, Moon, SlidersHorizontal, X, BookOpen } from 'lucide-react';
import CharacterCard from './CharacterCard';
import CreateCharacterModal from './CreateCharacterModal';
import Card from './Card';
import ClassEmblem from './ClassEmblem';

const CharacterDashboard = ({ characters, onSelectCharacter, onCreateCharacter, onEditCharacter, onDeleteCharacter, darkMode, setDarkMode }) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingCharacter, setEditingCharacter] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const availableClasses = [...new Set(characters.map(character => character.class).filter(Boolean))].sort();
  const sortedCharacters = [...characters].sort((a, b) => new Date(b.lastModified || b.createdAt || 0) - new Date(a.lastModified || a.createdAt || 0));
  const filteredCharacters = sortedCharacters.filter(character => {
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery = !query || [character.name, character.class, character.subclass, character.race].some(value => String(value || '').toLowerCase().includes(query));
    return matchesQuery && (classFilter === 'all' || character.class === classFilter);
  });

  const handleCreateCharacter = (characterData) => {
    onCreateCharacter(characterData);
  };

  const handleUpdateCharacter = (characterId, characterData) => {
    onEditCharacter(characterId, characterData);
    setEditingCharacter(null);
  };

  const handleDeleteCharacter = (character) => onDeleteCharacter(character.id);

  return (
    <div className={`modern-character-select min-h-screen p-6 md:p-10 ${darkMode ? "theme-dark" : "theme-light"}`}>
      <div className="modern-select-inner">
      {/* Header */}
      <div className="modern-select-header text-center mb-8 relative">
        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="modern-theme-toggle absolute top-0 right-0 p-3 rounded-full backdrop-blur-sm shadow-lg hover:scale-110 transition-transform"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          style={{
            border: darkMode ? '2px solid rgba(196, 168, 130, 0.3)' : '2px solid rgba(139, 69, 19, 0.2)',
          }}
        >
          {darkMode ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        
        <div className="modern-archive-masthead" aria-hidden="true">
          <span className="modern-archive-seal"><ClassEmblem characterClass="generic" /></span>
          <span><BookOpen size={13} /> THE ADVENTURER'S ARCHIVE</span>
        </div>
        <h1 className="modern-select-title text-4xl font-bold mb-2" style={{
          fontFamily: 'Georgia, serif',
        }}>
          YOUR ADVENTURERS
        </h1>
        <p className="modern-select-subtitle" style={{
        }}>
          A living codex of the heroes, histories, and battles that shape your campaign.
        </p>
        <div className="modern-ornament-divider" aria-hidden="true" />
      </div>

      <div className="modern-library-toolbar">
        <div className="modern-library-count"><Users size={17}/><strong>{characters.length}</strong><span>{characters.length === 1 ? 'character' : 'characters'} in your collection</span>{searchQuery || classFilter !== 'all' ? <small> · {filteredCharacters.length} shown</small> : null}</div>
        <div className="modern-library-controls">
          <label className="modern-character-search"><Search size={16}/><input value={searchQuery} onChange={event => setSearchQuery(event.target.value)} placeholder="Search characters..." aria-label="Search characters" /></label>
          <label className="modern-class-filter-wrap"><SlidersHorizontal size={15}/><select className="modern-class-filter" value={classFilter} onChange={event => setClassFilter(event.target.value)} aria-label="Filter by class">
            <option value="all">All classes</option>
            {availableClasses.map(className => <option key={className} value={className}>{className}</option>)}
          </select></label>
          {(searchQuery || classFilter !== 'all') && <button className="modern-clear-filters" onClick={() => { setSearchQuery(''); setClassFilter('all'); }}><X size={14}/> Clear</button>}
          <button onClick={() => setShowCreateModal(true)} className="modern-create-button"><Plus size={16}/> Create Character</button>
        </div>
      </div>

      {/* Character Grid */}
      {characters.length > 0 ? filteredCharacters.length > 0 ? (
        <div className="modern-character-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {filteredCharacters.map(character => (
            <CharacterCard
              key={character.id}
              character={character}
              onSelect={onSelectCharacter}
              onEdit={(selectedCharacter) => setEditingCharacter(selectedCharacter)}
              onDelete={handleDeleteCharacter}
            />
          ))}
        </div>
      ) : (
        <div className="modern-no-results"><Search size={25}/><strong>No matching characters</strong><span>Try a different name or class filter.</span><button onClick={() => { setSearchQuery(''); setClassFilter('all'); }}>Clear filters</button></div>
      ) : (
        /* Empty State */
        <Card className="max-w-2xl mx-auto">
          <Card.Content>
            <div className="modern-empty-state text-center py-12">
              <div className="flex justify-center mb-4 text-[#8B4513]">
                <Theater size={54} strokeWidth={1.7} />
              </div>
              <h3 className="text-xl font-bold parchment-text mb-2">
                No Characters Yet
              </h3>
              <p className="parchment-text-light mb-6">
                Create your first character to begin your adventure!
              </p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-4 py-2 bg-artificerBronze hover:bg-artificerBronze/90 text-white rounded font-semibold transition-all"
              >
                Create Your First Character
              </button>
            </div>
          </Card.Content>
        </Card>
      )}

      {/* Create Character Modal */}
      <CreateCharacterModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateCharacter}
      />

      <CreateCharacterModal
        isOpen={Boolean(editingCharacter)}
        initialCharacter={editingCharacter}
        onClose={() => setEditingCharacter(null)}
        onCreate={handleCreateCharacter}
        onUpdate={handleUpdateCharacter}
      />
      </div>
    </div>
  );
};

export default CharacterDashboard;

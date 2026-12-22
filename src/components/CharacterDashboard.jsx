import React, { useState } from 'react';
import { Theater } from 'lucide-react';
import CharacterCard from './CharacterCard';
import CreateCharacterModal from './CreateCharacterModal';
import Card from './Card';

const CharacterDashboard = ({ characters, onSelectCharacter, onCreateCharacter, onEditCharacter, onDeleteCharacter, darkMode, setDarkMode }) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingCharacter, setEditingCharacter] = useState(null);

  const handleCreateCharacter = (characterData) => {
    onCreateCharacter(characterData);
  };

  const handleUpdateCharacter = (characterId, characterData) => {
    onEditCharacter(characterId, characterData);
    setEditingCharacter(null);
  };

  const handleDeleteCharacter = (character) => {
    // Basic safeguard - will enhance this later
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${character.name}"? This action cannot be undone.`
    );
    if (confirmDelete) {
      onDeleteCharacter(character.id);
    }
  };

  return (
    <div className={`modern-character-select min-h-screen p-6 md:p-10 ${darkMode ? "theme-dark" : "theme-light"}`}>
      <div className="modern-select-inner">
      {/* Header */}
      <div className="modern-select-header text-center mb-8 relative">
        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="absolute top-0 right-0 p-3 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg hover:scale-110 transition-transform"
          style={{
            border: darkMode ? '2px solid rgba(196, 168, 130, 0.3)' : '2px solid rgba(139, 69, 19, 0.2)',
          }}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
        
        <h1 className="modern-select-title text-4xl font-bold mb-2" style={{
          fontFamily: 'Cinzel, serif',
          color: darkMode ? '#e8e0d0' : '#3C2415',
          textShadow: darkMode ? '2px 2px 4px rgba(0, 0, 0, 0.5)' : '2px 2px 4px rgba(0, 0, 0, 0.3)',
          letterSpacing: '0.1em',
        }}>
          CHARACTER DASHBOARD
        </h1>
        <p className="modern-select-subtitle" style={{
          color: darkMode ? '#c4a882' : '#6b3212',
        }}>
          Select a character to continue, or create a new adventurer
        </p>
      </div>

      {/* Create New Character Button */}
      <div className="modern-create-row text-center mb-8">
        <button
          onClick={() => setShowCreateModal(true)}
          className="modern-create-button px-6 py-3 rounded-lg font-semibold text-lg transition-all"
        >
          + Create New Character
        </button>
      </div>

      {/* Character Grid */}
      {characters.length > 0 ? (
        <div className="modern-character-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {characters.map(character => (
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

import React, { useState } from 'react';
import PortraitImage from './PortraitImage';
import { savePortraitBlob } from '../utils/portraitStore';

const BUILT_IN_PORTRAITS = [
  { value: '/default-adventurer-portrait.svg', label: 'Wayfarer', note: 'Neutral adventurer' },
  { value: '/tortle-portrait.png', label: 'Shellwarden', note: 'Tortle portrait' },
  { value: '/tortle-portrait2.png', label: 'Tide Sage', note: 'Tortle portrait' },
  { value: '/tortle-portrait-old.png', label: 'Old Shell', note: 'Tortle portrait' }
];

const PortraitGallery = ({ value, onChange }) => {
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('Choose a built-in portrait or upload your own.');

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setMessage('Choose an image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setMessage('Portraits must be 5 MB or smaller.');
      return;
    }

    setIsSaving(true);
    setMessage('Saving portrait to the local asset library…');
    try {
      const portraitRef = await savePortraitBlob(file);
      onChange(portraitRef);
      setMessage('Custom portrait saved locally — it is not stored in character localStorage.');
    } catch (error) {
      setMessage('Could not save that portrait in this browser.');
    } finally {
      setIsSaving(false);
      event.target.value = '';
    }
  };

  return (
    <div className="portrait-gallery creator-field is-wide">
      <div className="portrait-gallery-heading">
        <div><span>Portrait</span><small>{message}</small></div>
        <label className="portrait-upload-button">
          {isSaving ? 'Saving…' : 'Upload image'}
          <input type="file" accept="image/*" onChange={handleUpload} disabled={isSaving} />
        </label>
      </div>
      <div className="portrait-gallery-grid">
        {BUILT_IN_PORTRAITS.map(portrait => (
          <button
            type="button"
            key={portrait.value}
            className={`portrait-choice ${value === portrait.value ? 'is-selected' : ''}`}
            onClick={() => { onChange(portrait.value); setMessage(`${portrait.label} selected.`); }}
            aria-pressed={value === portrait.value}
          >
            <PortraitImage src={portrait.value} alt="" />
            <span><strong>{portrait.label}</strong><small>{portrait.note}</small></span>
          </button>
        ))}
        {value && !BUILT_IN_PORTRAITS.some(portrait => portrait.value === value) && (
          <div className="portrait-choice is-selected is-custom">
            <PortraitImage src={value} alt="" />
            <span><strong>Custom portrait</strong><small>Stored in local asset library</small></span>
          </div>
        )}
      </div>
      <label className="portrait-external-field">
        <span>External image URL or path (optional)</span>
        <input type="text" value={value && !String(value).startsWith('idb://') && !String(value).startsWith('/') ? value : ''} onChange={event => onChange(event.target.value)} placeholder="https://… or /portrait.png" />
      </label>
    </div>
  );
};

export default PortraitGallery;

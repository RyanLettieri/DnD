import { useState, useEffect } from 'react';

function usePersistentState(key, defaultValue) {
  const [state, setState] = useState(() => {
    const storedValue = localStorage.getItem(key);
    return storedValue !== null ? JSON.parse(storedValue) : defaultValue;
  });

  // Keep multiple components that edit the same character record in sync.
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent('persistent-state-update', {
      detail: { key, value: state }
    }));
  }, [key, state]);

  useEffect(() => {
    const handleUpdate = (event) => {
      if (event.detail?.key !== key) return;
      const incoming = event.detail.value;
      setState(current => JSON.stringify(current) === JSON.stringify(incoming) ? current : incoming);
    };
    const handleStorage = (event) => {
      if (event.key !== key || event.newValue == null) return;
      try {
        const incoming = JSON.parse(event.newValue);
        setState(current => JSON.stringify(current) === JSON.stringify(incoming) ? current : incoming);
      } catch (error) {
        // Ignore malformed external storage updates; the current state remains usable.
      }
    };
    window.addEventListener('persistent-state-update', handleUpdate);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('persistent-state-update', handleUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  }, [key]);

  return [state, setState];
}

export default usePersistentState;

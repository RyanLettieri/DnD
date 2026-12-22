const DB_NAME = 'dnd-companion-assets';
const STORE_NAME = 'portraits';
const DB_VERSION = 1;

const openPortraitDb = () => new Promise((resolve, reject) => {
  if (typeof indexedDB === 'undefined') {
    reject(new Error('IndexedDB is not available in this browser.'));
    return;
  }

  const request = indexedDB.open(DB_NAME, DB_VERSION);
  request.onupgradeneeded = () => {
    if (!request.result.objectStoreNames.contains(STORE_NAME)) {
      request.result.createObjectStore(STORE_NAME);
    }
  };
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error || new Error('Unable to open portrait storage.'));
});

export const isStoredPortrait = (value) => String(value || '').startsWith('idb://portrait/');

export const savePortraitBlob = async (blob) => {
  const db = await openPortraitDb();
  const key = `portrait_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  await new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    transaction.objectStore(STORE_NAME).put(blob, key);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error('Unable to save portrait.'));
  });
  db.close();
  return `idb://portrait/${key}`;
};

export const loadPortraitBlob = async (portraitRef) => {
  if (!isStoredPortrait(portraitRef)) return null;
  const key = String(portraitRef).replace('idb://portrait/', '');
  const db = await openPortraitDb();
  const blob = await new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const request = transaction.objectStore(STORE_NAME).get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error || new Error('Unable to load portrait.'));
  });
  db.close();
  return blob;
};

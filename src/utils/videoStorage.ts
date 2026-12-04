// Persistent IndexedDB storage for admin-uploaded MP4/WebM videos (avoids 5MB localStorage limit)
const DB_NAME = 'lpb_media_db';
const STORE_NAME = 'videos';
const DB_VERSION = 1;

const objectUrlCache = new Map<string, string>();

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveVideoBlob(file: Blob): Promise<{ ref: string; objectUrl: string }> {
  const key = `vid-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const ref = `idb://${key}`;
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(file, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  const objectUrl = URL.createObjectURL(file);
  objectUrlCache.set(ref, objectUrl);
  return { ref, objectUrl };
}

export async function loadVideoBlobUrl(ref: string): Promise<string | null> {
  if (!ref.startsWith('idb://')) return ref;
  const cached = objectUrlCache.get(ref);
  if (cached) return cached;

  const key = ref.slice('idb://'.length);
  try {
    const db = await openDb();
    const blob = await new Promise<Blob | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result as Blob | undefined);
      req.onerror = () => reject(req.error);
    });
    if (!blob) return null;
    const objectUrl = URL.createObjectURL(blob);
    objectUrlCache.set(ref, objectUrl);
    return objectUrl;
  } catch {
    return null;
  }
}

export async function clearAllVideoBlobs(): Promise<void> {
  objectUrlCache.forEach((url) => URL.revokeObjectURL(url));
  objectUrlCache.clear();
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore cleanup errors
  }
}

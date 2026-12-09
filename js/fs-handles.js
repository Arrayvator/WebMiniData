// fs-handles.js — сохранение FileSystemDirectoryHandle в IndexedDB
//
// FileSystemDirectoryHandle нельзя положить в localStorage (он не сериализуется
// в JSON). Но можно положить в IndexedDB — там structured clone поддерживает
// FileSystemHandle. Это позволяет запоминать последнюю папку открытия/сохранения
// между перезапусками браузера (Chromium, https:// или localhost).

const FS_DB_NAME = "scriptar.fs";
const FS_DB_STORE = "handles";
const FS_DB_VERSION = 1;

let _fsDbPromise = null;

function _openFsDb() {
  if (_fsDbPromise) return _fsDbPromise;
  _fsDbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      resolve(null);
      return;
    }
    const req = indexedDB.open(FS_DB_NAME, FS_DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(FS_DB_STORE)) {
        db.createObjectStore(FS_DB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return _fsDbPromise;
}

async function fsHandleGet(key) {
  try {
    const db = await _openFsDb();
    if (!db) return null;
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(FS_DB_STORE, "readonly");
      const st = tx.objectStore(FS_DB_STORE);
      const req = st.get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function fsHandleSet(key, handle) {
  try {
    const db = await _openFsDb();
    if (!db) return;
    await new Promise((resolve, reject) => {
      const tx = db.transaction(FS_DB_STORE, "readwrite");
      const st = tx.objectStore(FS_DB_STORE);
      const req = st.put(handle, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // не критично — просто не запомним
  }
}

async function fsHandleDel(key) {
  try {
    const db = await _openFsDb();
    if (!db) return;
    await new Promise((resolve, reject) => {
      const tx = db.transaction(FS_DB_STORE, "readwrite");
      const st = tx.objectStore(FS_DB_STORE);
      const req = st.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {}
}

// Проверка, что handle ещё валиден и разрешение не отозвано.
// Если разрешение "prompt" — запросим его.
async function fsHandleEnsurePermission(handle, mode = "readwrite") {
  if (!handle || typeof handle.queryPermission !== "function") return false;
  try {
    const q = await handle.queryPermission({ mode });
    if (q === "granted") return true;
    if (q === "denied") return false;
    const r = await handle.requestPermission({ mode });
    return r === "granted";
  } catch {
    return false;
  }
}
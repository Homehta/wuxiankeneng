/**
 * 本地持久化存储：
 * - localStorage 保存学习进度、能量、星星、薄弱词队列、家长设置与自定义词句
 * - IndexedDB 保存孩子的真实录音 Blob，方便家长随时回听对比
 */

window.EI = window.EI || {};
(function () {
const STATE_KEY = 'energy_island_state_v1';
const DB_NAME = 'energy_island_audio_db';
const DB_VERSION = 1;
const STORE_RECORDINGS = 'recordings';
const MAX_RECORDINGS = 80;

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getDefaultState() {
  return {
    totalEnergy: 0,
    totalStars: 0,
    streakDays: 1,
    lastPracticeDate: todayKey(),
    todayCount: 0,
    todayDate: todayKey(),
    unitProgress: {
      // [unitId]: { energy: 0, bossCleared: false, itemScores: { [itemId]: { bestScore, stars, attempts } } }
    },
    weakItems: {
      // [itemId]: { itemId, unitId, text, cn, phonetic, tip, lastScore, updatedAt }
    },
    customItems: [
      // 家长自定义添加的拔高词句：{ id, unitId, type: 'word'|'sentence', text, cn, level, tip }
    ],
    settings: {
      accent: 'en-US',        // 'en-US' | 'en-GB'
      strictness: 'standard', // 'encouraging' | 'standard' | 'strict'
      hideCn: false,          // 隐藏中文翻译进行挑战
      muteFx: false,
      aiApiUrl: '',           // 可选：兼容 OpenAI/Gemini 格式的后端或接口地址
      aiApiKey: '',           // 可选：家长配置的 API Key
      aiModel: 'gpt-4o-mini-audio-preview'
    }
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    const merged = {
      ...getDefaultState(),
      ...parsed,
      settings: { ...getDefaultState().settings, ...(parsed.settings || {}) }
    };
    // Update streak & today reset
    const today = todayKey();
    if (merged.todayDate !== today) {
      const prev = new Date(merged.lastPracticeDate || today);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / 86400000);
      if (diffDays === 1) {
        merged.streakDays = (merged.streakDays || 0) + 1;
      } else if (diffDays > 1) {
        merged.streakDays = 1;
      }
      merged.todayCount = 0;
      merged.todayDate = today;
    }
    return merged;
  } catch (e) {
    console.warn('loadState fallback:', e);
    return getDefaultState();
  }
}

function saveState(state) {
  try {
    state.lastPracticeDate = todayKey();
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('saveState failed:', e);
  }
}

function resetAllProgress() {
  const fresh = getDefaultState();
  saveState(fresh);
  return fresh;
}

/* ==================== IndexedDB 录音存储 ==================== */

function openAudioDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_RECORDINGS)) {
        const store = db.createObjectStore(STORE_RECORDINGS, { keyPath: 'id' });
        store.createIndex('timestamp', 'timestamp', { unique: false });
        store.createIndex('itemId', 'itemId', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveRecordingEntry(entry) {
  try {
    const db = await openAudioDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_RECORDINGS, 'readwrite');
      tx.objectStore(STORE_RECORDINGS).put(entry);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    // Trim old recordings beyond MAX_RECORDINGS
    const all = await listRecordings(200);
    if (all.length > MAX_RECORDINGS) {
      const toDelete = all.slice(MAX_RECORDINGS);
      const tx = db.transaction(STORE_RECORDINGS, 'readwrite');
      const store = tx.objectStore(STORE_RECORDINGS);
      toDelete.forEach((r) => store.delete(r.id));
    }
    db.close();
  } catch (e) {
    console.warn('saveRecordingEntry failed:', e);
  }
}

async function listRecordings(limit = 50) {
  try {
    const db = await openAudioDB();
    const list = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_RECORDINGS, 'readonly');
      const req = tx.objectStore(STORE_RECORDINGS).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
    db.close();
    list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    return list.slice(0, limit);
  } catch (e) {
    console.warn('listRecordings failed:', e);
    return [];
  }
}

async function deleteRecordingEntry(id) {
  try {
    const db = await openAudioDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_RECORDINGS, 'readwrite');
      tx.objectStore(STORE_RECORDINGS).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch (e) {
    console.warn('deleteRecordingEntry failed:', e);
  }
}

async function clearAllRecordings() {
  try {
    const db = await openAudioDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_RECORDINGS, 'readwrite');
      tx.objectStore(STORE_RECORDINGS).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch (e) {
    console.warn('clearAllRecordings failed:', e);
  }
}

window.EI.storage = {
  getDefaultState,
  loadState,
  saveState,
  resetAllProgress,
  saveRecordingEntry,
  listRecordings,
  deleteRecordingEntry,
  clearAllRecordings
};
})();

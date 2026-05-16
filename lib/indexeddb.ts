export interface Resume {
  id?: number;
  name: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AISettings {
  id: string;
  provider: 'openai' | 'claude' | 'gemini' | 'bedrock';
  apiKey?: string;
  accessKey?: string;
  secretKey?: string;
  region?: string;
  sessionToken?: string;
  model?: string;
  lastUpdated: Date;
}

const DB_NAME = 'OutreachAI';
const DB_VERSION = 2;
const RESUME_STORE = 'resumes';
const SETTINGS_STORE = 'settings';

let db: IDBDatabase | null = null;

export const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      if (!db.objectStoreNames.contains(RESUME_STORE)) {
        const objectStore = db.createObjectStore(RESUME_STORE, {
          keyPath: 'id',
          autoIncrement: true,
        });
        objectStore.createIndex('name', 'name', { unique: false });
        objectStore.createIndex('createdAt', 'createdAt', { unique: false });
      }

      if (!db.objectStoreNames.contains(SETTINGS_STORE)) {
        db.createObjectStore(SETTINGS_STORE, { keyPath: 'id' });
      }
    };
  });
};

export const saveResume = async (resume: Omit<Resume, 'id' | 'createdAt' | 'updatedAt'>): Promise<number> => {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([RESUME_STORE], 'readwrite');
    const store = transaction.objectStore(RESUME_STORE);

    const now = new Date();
    const resumeWithTimestamps: Omit<Resume, 'id'> = {
      ...resume,
      createdAt: now,
      updatedAt: now,
    };

    const request = store.add(resumeWithTimestamps);

    request.onsuccess = () => resolve(request.result as number);
    request.onerror = () => reject(request.error);
  });
};

export const getAllResumes = async (): Promise<Resume[]> => {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([RESUME_STORE], 'readonly');
    const store = transaction.objectStore(RESUME_STORE);
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const getResumeById = async (id: number): Promise<Resume | undefined> => {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([RESUME_STORE], 'readonly');
    const store = transaction.objectStore(RESUME_STORE);
    const request = store.get(id);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

export const updateResume = async (id: number, resume: Partial<Resume>): Promise<void> => {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([RESUME_STORE], 'readwrite');
    const store = transaction.objectStore(RESUME_STORE);

    const getRequest = store.get(id);

    getRequest.onsuccess = () => {
      const existingResume = getRequest.result;
      if (!existingResume) {
        reject(new Error('Resume not found'));
        return;
      }

      const updatedResume = {
        ...existingResume,
        ...resume,
        updatedAt: new Date(),
      };

      const updateRequest = store.put(updatedResume);
      updateRequest.onsuccess = () => resolve();
      updateRequest.onerror = () => reject(updateRequest.error);
    };

    getRequest.onerror = () => reject(getRequest.error);
  });
};

export const deleteResume = async (id: number): Promise<void> => {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([RESUME_STORE], 'readwrite');
    const store = transaction.objectStore(RESUME_STORE);
    const request = store.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

// Settings management
export const saveSettings = async (settings: Omit<AISettings, 'lastUpdated'>): Promise<void> => {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([SETTINGS_STORE], 'readwrite');
    const store = transaction.objectStore(SETTINGS_STORE);

    const settingsWithTimestamp: AISettings = {
      ...settings,
      lastUpdated: new Date(),
    };

    const request = store.put(settingsWithTimestamp);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

export const getSettings = async (id: string = 'default'): Promise<AISettings | null> => {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([SETTINGS_STORE], 'readonly');
    const store = transaction.objectStore(SETTINGS_STORE);
    const request = store.get(id);

    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
};

export const deleteSettings = async (id: string = 'default'): Promise<void> => {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([SETTINGS_STORE], 'readwrite');
    const store = transaction.objectStore(SETTINGS_STORE);
    const request = store.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

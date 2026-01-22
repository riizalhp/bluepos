
import { MOCK_PRODUCTS, MOCK_CUSTOMERS, MOCK_SUPPLIERS, MOCK_INGREDIENTS } from './constants';

const DB_NAME = 'BluePOS_DB';
const DB_VERSION = 1;

export const STORES = {
  PRODUCTS: 'products',
  CUSTOMERS: 'customers',
  SUPPLIERS: 'suppliers',
  INGREDIENTS: 'ingredients',
  SALES: 'sales',
  EXPENSES: 'expenses',
  SETTINGS: 'settings',
};

export const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event: any) => {
      const db = event.target.result;

      // Create stores if they don't exist
      if (!db.objectStoreNames.contains(STORES.PRODUCTS)) db.createObjectStore(STORES.PRODUCTS, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(STORES.CUSTOMERS)) db.createObjectStore(STORES.CUSTOMERS, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(STORES.SUPPLIERS)) db.createObjectStore(STORES.SUPPLIERS, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(STORES.INGREDIENTS)) db.createObjectStore(STORES.INGREDIENTS, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(STORES.SALES)) db.createObjectStore(STORES.SALES, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(STORES.EXPENSES)) db.createObjectStore(STORES.EXPENSES, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(STORES.SETTINGS)) db.createObjectStore(STORES.SETTINGS, { keyPath: 'id' });
    };

    request.onsuccess = async (event: any) => {
      const db = event.target.result;
      await seedDataIfEmpty(db);
      resolve(db);
    };

    request.onerror = (event) => reject('IndexedDB error: ' + event);
  });
};

const seedDataIfEmpty = async (db: IDBDatabase) => {
  const checkStore = (storeName: string) => {
    return new Promise<boolean>((resolve) => {
      const transaction = db.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const countRequest = store.count();
      countRequest.onsuccess = () => resolve(countRequest.result === 0);
    });
  };

  const addBatch = (storeName: string, data: any[]) => {
    const transaction = db.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);
    data.forEach(item => store.put(item));
  };

  if (await checkStore(STORES.PRODUCTS)) addBatch(STORES.PRODUCTS, MOCK_PRODUCTS);
  if (await checkStore(STORES.CUSTOMERS)) addBatch(STORES.CUSTOMERS, MOCK_CUSTOMERS);
  if (await checkStore(STORES.SUPPLIERS)) addBatch(STORES.SUPPLIERS, MOCK_SUPPLIERS);
  if (await checkStore(STORES.INGREDIENTS)) addBatch(STORES.INGREDIENTS, MOCK_INGREDIENTS);
  
  // Default Settings
  if (await checkStore(STORES.SETTINGS)) {
    addBatch(STORES.SETTINGS, [
      { id: 'marketplace_markups', gofood: 20, grabfood: 25, shopeefood: 20 },
      { id: 'price_overrides', data: {} }
    ]);
  }
};

export const dbOperations = {
  async getAll(storeName: string): Promise<any[]> {
    const db = await initDB();
    return new Promise((resolve) => {
      const transaction = db.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
    });
  },

  async put(storeName: string, data: any): Promise<void> {
    const db = await initDB();
    return new Promise((resolve) => {
      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.put(data);
      request.onsuccess = () => resolve();
    });
  },

  async delete(storeName: string, id: string): Promise<void> {
    const db = await initDB();
    return new Promise((resolve) => {
      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.delete(id);
      request.onsuccess = () => resolve();
    });
  },

  async getById(storeName: string, id: string): Promise<any> {
    const db = await initDB();
    return new Promise((resolve) => {
      const transaction = db.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.get(id);
      request.onsuccess = () => resolve(request.result);
    });
  }
};

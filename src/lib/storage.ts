const DATABASE_NAME = "pokeboo";
const STORE_NAME = "data";

function openDatabase() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, 1);

    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE_NAME);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function readData<Value>(key: string) {
  const database = await openDatabase();

  return new Promise<Value | undefined>((resolve, reject) => {
    const store = database.transaction(STORE_NAME).objectStore(STORE_NAME);
    const request = store.get(key);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveData(key: string, value: unknown) {
  const database = await openDatabase();

  return new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).put(value, key);

    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error);
  });
}

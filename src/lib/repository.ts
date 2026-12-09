import { mockTips, mockVenues } from '@/data/mock-venues';
import type { Tip, Venue, VenueRepository } from './venues';

const databaseName = 'carry-in';
const updateChannel = 'carry-in:updated';
type StoredTip = Tip & { venueId: string };
let database: Promise<IDBDatabase> | undefined;

function openDatabase() {
  database ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore('venues', { keyPath: 'id' });
      const tips = request.result.createObjectStore('tips', { keyPath: 'id' });
      tips.createIndex('venueId', 'venueId');
    };
    request.onsuccess = () => {
      const connection = request.result;
      connection.onversionchange = () => { connection.close(); database = undefined; };
      resolve(connection);
    };
    request.onerror = () => reject(request.error);
  }).catch(error => { database = undefined; throw error; });
  return database;
}

async function access<T>(store: 'venues' | 'tips', mode: IDBTransactionMode, operation: (table: IDBObjectStore) => IDBRequest<T>) {
  const connection = await openDatabase();
  return new Promise<T>((resolve, reject) => {
    const transaction = connection.transaction(store, mode);
    const request = operation(transaction.objectStore(store));
    transaction.oncomplete = () => resolve(request.result);
    transaction.onabort = () => reject(transaction.error ?? request.error);
  });
}

function notify() {
  if (typeof BroadcastChannel === 'undefined') return;
  const channel = new BroadcastChannel(updateChannel);
  channel.postMessage(null);
  channel.close();
}

export function subscribeToVenueChanges(refresh: () => void) {
  if (typeof BroadcastChannel === 'undefined') return () => {};
  const channel = new BroadcastChannel(updateChannel);
  channel.onmessage = refresh;
  return () => channel.close();
}

function isRetiredSample(venue: Venue) {
  return venue.sample && (venue.id === 'akasaka-biz-tower'
    || venue.name.normalize('NFKC').toLowerCase().replace(/\s+/gu, '').includes('赤坂bizタワー'));
}

export const venueRepository: VenueRepository = {
  async list() {
    const edits = await access<Venue[]>('venues', 'readonly', table => table.getAll());
    const venues = new Map(mockVenues.map(venue => [venue.id, venue]));
    for (const venue of edits) {
      if (!isRetiredSample(venue)) venues.set(venue.id, venue);
    }
    return [...venues.values()];
  },
  async find(id) {
    const saved = await access<Venue | undefined>('venues', 'readonly', table => table.get(id));
    if (saved && isRetiredSample(saved)) return undefined;
    return saved ?? mockVenues.find(venue => venue.id === id);
  },
  async save(venue) {
    await access('venues', 'readwrite', table => table.put(venue));
    notify();
  },
  async listTips(id) {
    const tips = await access<StoredTip[]>('tips', 'readonly', table => table.index('venueId').getAll(id));
    return [...tips.sort((first, second) => second.id.localeCompare(first.id)), ...(mockTips[id] ?? [])];
  },
  async addTip(id, tip) {
    await access('tips', 'readwrite', table => table.add({ ...tip, venueId: id }));
    notify();
  },
};
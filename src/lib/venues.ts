export const vehicleTypes = ['軽バン', 'ハイエース', '2tショート', '2tロング', '4t', '10t'] as const;
export type VehicleType = typeof vehicleTypes[number];
export const turns = ['直進', '左折', '右折', '注意'] as const;
export type Photo = { src: string; caption: string; turn: typeof turns[number] };
export type Document = { label: string; url: string };
export type Tip = { id: string; author: string; text: string; date: string };
export type Venue = {
  id: string; name: string; area: string; address: string; hall: string;
  height: number; width: number; length: number; vehicle: VehicleType; hours: string;
  latitude: number; longitude: number; approach: string; cover: string; photos: Photo[];
  waiting: string; reception: string; permit: string;
  distance: number; indoor: string; steps: string; protection: string;
  elevator: { width: number; depth: number; height: number; load: number; count: number };
  documents: Document[]; sample: boolean;
};
export interface VenueRepository {
  list(): Promise<Venue[]>;
  find(id: string): Promise<Venue | undefined>;
  save(venue: Venue): Promise<void>;
  listTips(id: string): Promise<Tip[]>;
  addTip(id: string, tip: Tip): Promise<void>;
}

function normalize(value: string) {
  return value.normalize('NFKC').toLowerCase();
}

export function filterVenues(venues: Venue[], query: string, height: number | null, vehicle: VehicleType | '') {
  const terms = normalize(query).trim().split(/\s+/u).filter(Boolean);
  return venues.filter(venue => {
    const location = normalize([venue.name, venue.area, venue.address, venue.hall].join(' '));
    return terms.every(term => location.includes(term))
      && (height === null || venue.height >= height)
      && (!vehicle || vehicleTypes.indexOf(venue.vehicle) >= vehicleTypes.indexOf(vehicle));
  });
}

export function isDocumentUrl(url: string) {
  if (url.startsWith('/documents/') && /^\/documents\/[\w-]+\.pdf$/.test(url)) return true;
  try { return new URL(url).protocol === 'https:'; } catch { return false; }
}
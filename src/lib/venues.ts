export const vehicleTypes = ['軽バン', 'ハイエース', '2tショート', '2tロング', '4t', '10t'] as const;
export type VehicleType = typeof vehicleTypes[number];
export const turns = ['直進', '左折', '右折', '注意'] as const;
export type Bay = { id: string; label: string; height: number; vehicle: VehicleType };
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
  areas?: string[]; aliases?: string[]; bays?: Bay[]; vehicleNote?: string;
  elevatorSource?: 'official' | 'mixed' | 'sample'; elevatorWidthIsOpening?: boolean;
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

export const areaGroups = [
  ['銀座', ['銀座']],
  ['表参道・原宿', ['表参道', '原宿']],
  ['六本木', ['六本木']],
  ['赤坂', ['赤坂']],
  ['新宿', ['新宿']],
  ['渋谷', ['渋谷']],
  ['池袋', ['池袋']],
  ['日本橋', ['日本橋']],
  ['埼玉', ['埼玉']],
  ['お台場・幕張・横浜', ['お台場', '有明', '幕張', '横浜', 'みなとみらい']],
  ['関西（京都）', ['京都']],
] as const;

export function venueAreas(venue: Venue) {
  return [venue.area.split('・').at(-1) ?? venue.area, ...(venue.areas ?? [])];
}

export function venueBays(venue: Venue): Bay[] {
  if (!venue.bays?.length) return [{ id: 'main', label: venue.hall, height: venue.height, vehicle: venue.vehicle }];
  return venue.bays.map(bay => ({
    ...bay,
    height: Math.min(bay.height, venue.height),
    vehicle: vehicleTypes[Math.min(vehicleTypes.indexOf(bay.vehicle), vehicleTypes.indexOf(venue.vehicle))],
  }));
}

export function fitsBay(bay: Bay, height: number | null, vehicle: VehicleType | '') {
  return (height === null || height <= bay.height)
    && (!vehicle || vehicleTypes.indexOf(vehicle) <= vehicleTypes.indexOf(bay.vehicle));
}

export function filterVenues(venues: Venue[], query: string, height: number | null, vehicle: VehicleType | '', area = '') {
  const terms = normalize(query).trim().split(/\s+/u).filter(Boolean);
  return venues.filter(venue => {
    const areas = venueAreas(venue);
    const group = areaGroups.find(([label]) => label === area);
    const location = normalize([venue.name, venue.area, venue.address, venue.hall, ...areas, ...(venue.aliases ?? [])].join(' '));
    return (!area || (group ? group[1].some(member => areas.includes(member)) : areas.includes(area)))
      && terms.every(term => location.includes(term))
      && venueBays(venue).some(bay => fitsBay(bay, height, vehicle));
  });
}

export function isDocumentUrl(url: string) {
  if (url.startsWith('/documents/') && /^\/documents\/[\w-]+\.pdf$/.test(url)) return true;
  try { return new URL(url).protocol === 'https:'; } catch { return false; }
}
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
  closedThrough?: string;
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
  ['銀座・丸の内・日本橋', ['銀座', '丸の内', '日本橋', '日比谷']],
  ['表参道・原宿・青山', ['表参道', '原宿', '青山', '外苑前']],
  ['六本木・赤坂', ['六本木', '赤坂', '紀尾井町']],
  ['新宿', ['新宿']],
  ['渋谷・世田谷', ['渋谷', '世田谷']],
  ['池袋・文京・墨田', ['池袋', '文京', '墨田']],
  ['お台場・有明・湾岸', ['お台場', '有明', '平和島']],
  ['横浜・神奈川', ['横浜', 'みなとみらい']],
  ['埼玉・千葉', ['埼玉', '千葉', '幕張', '船橋']],
  ['関西・東海・九州', ['京都', '大阪', '愛知', '福岡']],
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
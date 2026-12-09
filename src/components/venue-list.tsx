'use client';
import { useEffect, useState } from 'react';
import { ArrowRight, Building2, CircleAlert, MapPin, Ruler, Search, SlidersHorizontal, Truck, X } from 'lucide-react';
import { mockVenues } from '@/data/mock-venues';
import { subscribeToVenueChanges, venueRepository } from '@/lib/repository';
import { areaGroups, filterVenues, vehicleTypes, venueAreas, type VehicleType } from '@/lib/venues';

export function VenueList() {
  const [venues, setVenues] = useState(mockVenues);
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('');
  const [height, setHeight] = useState('');
  const [vehicle, setVehicle] = useState<VehicleType | ''>('');
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    function refresh() {
      void venueRepository.list().then(items => { if (active) { setVenues(items); setError(false); } })
        .catch(() => { if (active) setError(true); });
    }
    refresh();
    const unsubscribe = subscribeToVenueChanges(refresh);
    return () => { active = false; unsubscribe(); };
  }, []);
  const numericHeight = Number(height);
  const invalidHeight = height !== '' && (!Number.isFinite(numericHeight) || numericHeight <= 0);
  const groupedAreas = new Set<string>(areaGroups.flatMap(([, members]) => [...members]));
  const localAreas = [...new Set(venues.filter(venue => !venueAreas(venue).some(option => groupedAreas.has(option))).map(venue => venueAreas(venue)[0]))].sort((first, second) => first.localeCompare(second, 'ja'));
  const areas = [...areaGroups.map(([label]) => label), ...localAreas];
  const results = filterVenues(venues, query, height && !invalidHeight ? numericHeight : null, vehicle, area);
  function reset() { setQuery(''); setHeight(''); setVehicle(''); setArea(''); }

  return <section id="venue-search" className="venue-section" aria-labelledby="search-title">
    <div className="section-heading"><div><p className="eyebrow"><span/> VENUE DIRECTORY</p><h2 id="search-title">会場を探す</h2></div></div>
    <div className="search-field"><Search size={22}/><input value={query} onChange={event => setQuery(event.target.value)} type="search" aria-label="会場名・エリア・住所で検索" placeholder="会場名・エリア・住所で検索（例：有明）"/>{query && <button type="button" className="icon-button" aria-label="検索語をクリア" onClick={() => setQuery('')}><X size={18}/></button>}</div>
    <div className="filters">
      <div className="filters-heading"><h3><SlidersHorizontal size={17}/> 車両条件で絞り込み</h3><button className="text-button" type="button" onClick={reset} disabled={!query && !height && !vehicle && !area}>リセット</button></div>
      <div className="filter-body">
        <div className="height-control"><label htmlFor="vehicle-height"><Ruler size={16}/> 車高</label><div className="unit-input"><input id="vehicle-height" type="number" inputMode="decimal" step="any" min="0.01" placeholder="例 3.2" value={height} aria-invalid={invalidHeight} aria-describedby={invalidHeight ? 'height-error' : undefined} onChange={event => setHeight(event.target.value)}/><span>m</span></div></div>
        <fieldset className="vehicle-filters"><legend className="sr-only">車種</legend><span aria-hidden="true" className="filter-label"><Truck size={17}/> 車種</span><div className="chips">{vehicleTypes.map(type => <button type="button" className="chip" aria-pressed={vehicle === type} onClick={() => setVehicle(vehicle === type ? '' : type)} key={type}>{type}</button>)}</div></fieldset>
      </div>
      <fieldset className="area-filter">
        <legend><MapPin size={17}/> エリア</legend>
        <div className="area-chips">
          <button type="button" className="chip" aria-pressed={!area} onClick={() => setArea('')}>すべて</button>
          {areas.map(option => <button type="button" className="chip" aria-pressed={area === option} key={option} onClick={() => setArea(area === option ? '' : option)}>{option}</button>)}
        </div>
      </fieldset>
      {invalidHeight && <p id="height-error" className="form-error" role="alert">車高は0より大きい数値を入力してください。</p>}
    </div>
    {error && <p className="notice" role="alert">保存済みの会場を読み込めませんでした。サンプル会場を表示しています。</p>}
    <div className="results-heading"><h3>会場一覧 <span role="status">該当会場：{results.length}件</span></h3></div>
    <p className="sample-notice"><CircleAlert size={16}/> 車両条件は配車の目安です。棟・バース、実車寸法、当日の指定ルートは主催者に確認してください。</p>
    {results.length ? <div className="card-grid">{results.map(item => <article key={item.id} className="venue-card">
      <a className="card-link" href={'/venues/' + item.id}>
        <div className="card-image">{item.cover ? <img src={item.cover} alt={item.name + 'の外観'}/> : <Building2 size={42}/>}<span className="area-badge"><MapPin size={13}/>{item.area}</span></div>
        <div className="card-body"><p className="hall">{item.hall}{item.sample && <span>サンプル</span>}</p><h4>{item.name}</h4><p className="address"><MapPin size={15}/>{item.address}</p>
          <div className="card-specs"><div><span><Ruler size={15}/> {item.bays ? '高さ上限（バース別）' : '高さ制限'}</span><strong>{item.height.toFixed(2).replace(/(\.\d)0$/, '$1')} <small>m</small></strong></div><div><span><Truck size={15}/> 最大車種</span><strong>{item.vehicle}</strong></div></div>
          <div className="card-action">搬入情報を見る <ArrowRight size={18}/></div>
        </div>
      </a>
    </article>)}</div> : <div className="empty"><Search size={32}/><h4>条件に合う会場が見つかりません</h4><button className="button secondary" type="button" onClick={reset}>絞り込みをリセット</button></div>}
  </section>;
}
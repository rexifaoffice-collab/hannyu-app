'use client';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowDownToLine, ArrowLeft, ArrowLeftToLine, ArrowRightToLine, ArrowUp, ArrowUpRight, Building2, ChevronDown, CircleAlert, Clock3, FileText, MapPin, MessageCircle, Navigation, Pencil, Route, Ruler, ShieldCheck, TriangleAlert, Truck } from 'lucide-react';
import { DispatchPanel } from '@/components/dispatch-panel';
import { mockTips, mockVenues } from '@/data/mock-venues';
import { subscribeToVenueChanges, venueRepository } from '@/lib/repository';
import { venueBays, type Tip, type Venue } from '@/lib/venues';

const sections = [
  ['specs', '基本スペック・制限', Ruler],
  ['route', '進入ルート・目印', Route],
  ['reception', '待機場所・受付ルール', ShieldCheck],
  ['equipment', '館内動線・設備サイズ', Building2],
  ['tips', '現場の口コミ・Tips', MessageCircle],
  ['documents', '資料・申請書', FileText],
] as const;
const turnIcon = { '直進': ArrowUp, '左折': ArrowLeftToLine, '右折': ArrowRightToLine, '注意': TriangleAlert };

function Facts({ entries }: { entries: [string, ReactNode][] }) {
  return <dl className="facts">{entries.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function VenueDetail({ id }: { id: string }) {
  const initialVenue = mockVenues.find(item => item.id === id);
  const [venue, setVenue] = useState<Venue | undefined>(initialVenue);
  const [tips, setTips] = useState<Tip[]>(mockTips[id] ?? []);
  const [loading, setLoading] = useState(!initialVenue);
  const [error, setError] = useState('');
  const [tipError, setTipError] = useState('');
  const [posting, setPosting] = useState(false);
  const [loadMap, setLoadMap] = useState(false);

  useEffect(() => {
    let active = true;
    async function refresh() {
      try {
        const [item, comments] = await Promise.all([venueRepository.find(id), venueRepository.listTips(id)]);
        if (active) { setVenue(item); setTips(comments); setError(''); }
      } catch {
        if (active) setError('会場情報の読み込みに失敗しました。');
      } finally {
        if (active) setLoading(false);
      }
    }
    void refresh();
    const unsubscribe = subscribeToVenueChanges(refresh);
    return () => { active = false; unsubscribe(); };
  }, [id]);

  async function postTip(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const author = String(values.get('author') ?? '').trim();
    const message = String(values.get('tip') ?? '').trim();
    if (!author || !message) { setTipError('名前とコメントを入力してください。'); return; }
    setTipError('');
    setPosting(true);
    try {
      const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
      await venueRepository.addTip(id, { id: Date.now() + '-' + crypto.randomUUID(), author, text: message, date });
      setTips(await venueRepository.listTips(id));
      form.reset();
    } catch { setTipError('投稿を保存できませんでした。端末のストレージを確認してください。'); }
    finally { setPosting(false); }
  }

  if (!venue) return <main className="wrap inner-page"><a href="/" className="back"><ArrowLeft size={18}/> 会場一覧に戻る</a><div className="empty"><h1>{loading ? '会場情報を読み込み中…' : error || '会場が見つかりません'}</h1></div></main>;
  const coords = encodeURIComponent(venue.latitude + ',' + venue.longitude);
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;
  const embed = key ? 'https://www.google.com/maps/embed/v1/place?key=' + encodeURIComponent(key) + '&q=' + coords + '&zoom=17' : 'https://maps.google.com/maps?q=' + coords + '&z=17&output=embed';
  const referenceMap = 'https://www.google.com/maps/search/?api=1&query=' + coords;
  const nav = 'https://www.google.com/maps/dir/?api=1&destination=' + coords + '&travelmode=driving&dir_action=navigate';
  const elevator = venue.elevator;
  const sourced = venue.sample && venue.documents.some(document => document.label.startsWith('公式：'));
  const content: Record<typeof sections[number][0], ReactNode> = {
    specs: <div className="detail-stack"><Facts entries={[[ '高さ制限', venue.height + ' m' ], [ '車幅制限', venue.width + ' m' ], [ '全長制限', venue.length + ' m' ], [ '最大進入可能車種', venue.vehicle ], [ '搬入可能時間帯', venue.hours ]]}/>{venue.bays && <Facts entries={venueBays(venue).map(bay => [bay.label, bay.height + ' m ／ ' + bay.vehicle])}/>} {venue.vehicleNote && <p className="sample-notice"><TriangleAlert size={17}/>{venue.vehicleNote}</p>}</div>,
    route: <div className="detail-stack"><p>{venue.approach}</p>
      <div className="map-panel">{loadMap ? <iframe src={embed} title={venue.name + (venue.sample ? 'の会場周辺マップ' : 'の搬入口マップ')} allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/> : <button type="button" className="button secondary" onClick={() => setLoadMap(true)}><MapPin size={18}/> {venue.sample ? '会場周辺の地図を表示' : '搬入口の地図を表示'}</button>}</div>
      {!venue.sample && <a className="button primary w-fit" href={nav} target="_blank" rel="noreferrer"><Navigation size={18}/> Googleマップでナビ開始 <ArrowUpRight size={16}/></a>}
      {venue.sample && <a className="button secondary w-fit" href={referenceMap} target="_blank" rel="noreferrer"><Navigation size={18}/> Googleマップで会場周辺を確認（参考ピン） <ArrowUpRight size={16}/></a>}
      {venue.photos.length > 0 && <><h3>目印写真</h3><div className="gallery">{venue.photos.map((photo, index) => {
        const Icon = turnIcon[photo.turn];
        return <figure key={index}><img src={photo.src} alt={photo.caption} loading="lazy"/><figcaption><span><Icon size={17}/>{photo.turn}</span>{photo.caption}</figcaption></figure>;
      })}</div></>}
    </div>,
    reception: <Facts entries={[[ '早着時の待機・周辺情報', venue.waiting ], [ '受付場所・手順', venue.reception ], [ '車両証', venue.permit ]]}/>,
    equipment: <Facts entries={[[ '荷捌き場からの距離・動線', <>{venue.distance} m{sourced ? '（デモ目安）' : ''}<br/>{venue.indoor}</> ], [ '段差・傾斜', venue.steps ], [ '養生箇所', venue.protection ], [ venue.elevatorSource === 'official' ? '搬入用EV（公式資料）' : venue.elevatorSource === 'mixed' ? '搬入用EV（積載量はデモ値）' : venue.sample ? '搬入用EV（デモ値）' : '搬入用エレベーター', elevator.count ? <>{elevator.width} × {elevator.depth} × {elevator.height} m（{venue.elevatorWidthIsOpening === false ? '公表幅' : '間口'} × 奥行 × 高さ）<br/>積載量 {elevator.load.toLocaleString('ja-JP')} kg ／ {elevator.count} 台</> : 'なし' ]]}/>,
    tips: <div className="detail-stack">
      <div className="tips" aria-live="polite">{tips.length ? tips.map(tip => <article key={tip.id}><p><strong>{tip.author}</strong> <time dateTime={tip.date}>{tip.date}</time></p><p>{tip.text}</p></article>) : <p>口コミはまだありません。</p>}</div>
      <form className="form-grid tip-form" onSubmit={postTip}><h3 className="full">現場のTipsを投稿する</h3><label className="field full">表示名<input name="author" required maxLength={40} placeholder="例：搬入スタッフ"/></label><label className="field full">コメント<textarea name="tip" required maxLength={600} rows={3} placeholder="例：朝はゲートが混みやすい、台車は持参"/></label><p className="muted full">投稿はこのブラウザに保存されます。</p>{tipError && <p className="form-error full" role="alert">{tipError}</p>}<button className="button primary w-fit" type="submit" disabled={posting}><MessageCircle size={17}/> 投稿する</button></form>
    </div>,
    documents: venue.documents.length ? <ul className="documents">{venue.documents.map((document, index) => <li key={index}><span><FileText size={19}/>{document.label}</span><div><a className="button secondary" href={document.url} target="_blank" rel="noreferrer">閲覧 <ArrowUpRight size={15}/></a>{document.url.startsWith('/') && <a className="button secondary" href={document.url} download><ArrowDownToLine size={16}/> 保存</a>}</div></li>)}</ul> : <p>登録済みの資料はありません。</p>,
  };

  return <main className="wrap inner-page detail-page">
    <a href="/" className="back"><ArrowLeft size={18}/> 会場一覧に戻る</a>
    <div className="detail-hero">
      {venue.cover && <img src={venue.cover} alt={venue.name + 'の外観'}/>}
      <div className="detail-title"><p className="detail-location"><MapPin size={16}/> {venue.area}　/　{venue.hall}</p><h1>{venue.name}</h1><p>{venue.address}</p></div>
    </div>
    <div className="detail-stats">
      <div><span><Ruler size={17}/> 高さ制限</span><strong>{venue.height} <small>m</small></strong></div>
      <div><span><Truck size={17}/> 最大車種</span><strong>{venue.vehicle}</strong></div>
      <div><span><Clock3 size={17}/> 搬入時間</span><strong>{venue.hours}</strong></div>
    </div>
    <div className="detail-actions">{venue.sample && <p className="sample-notice"><CircleAlert size={17}/> {sourced ? '配車上限と、公式の記載を明示していない搬入条件はデモ設定です。地図ピンは会場周辺を示します。搬入前に主催者の当日案内を確認してください。' : '制限・ルート・座標はデモ用です。搬入前に主催者の案内を確認してください。'}</p>}<a className="button secondary" href={'/venues/' + id + '/edit'}><Pencil size={16}/> 会場情報を編集</a></div>
    {error && <p className="notice" role="alert">{error}</p>}
    <DispatchPanel venue={venue} sharedVenue={initialVenue}/>
    <div className="accordion">{sections.map(([section, label, Icon], index) => <details key={section} open={index === 0 ? true : undefined}>
      <summary><span><Icon size={20}/>{label}</span><ChevronDown size={20} className="chevron"/></summary>
      <div className="accordion-content">{content[section]}</div>
    </details>)}</div>
  </main>;
}
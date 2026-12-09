'use client';
import { useEffect, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { ArrowLeft, Camera, FileText, Plus, Save, Trash2 } from 'lucide-react';
import { preparePhoto } from '@/lib/photos';
import { venueRepository } from '@/lib/repository';
import { isDocumentUrl, turns, vehicleTypes, type Document, type Photo, type Venue, type VehicleType } from '@/lib/venues';

function TextField({ label, name, value, long = false, placeholder }: { label: string; name: string; value?: string; long?: boolean; placeholder?: string }) {
  const props = { name, defaultValue: value ?? '', required: true, maxLength: long ? 800 : 150, placeholder };
  return <label className={'field' + (long ? ' full' : '')}>{label}{long ? <textarea {...props} rows={2}/> : <input {...props}/>}</label>;
}

function NumberField({ label, name, value, min = 0.01, max, step = 'any', required = true }: { label: string; name: string; value?: number; min?: number; max?: number; step?: string; required?: boolean }) {
  return <label className="field">{label}<input name={name} type="number" inputMode={step === '1' ? 'numeric' : 'decimal'} defaultValue={value} min={min} max={max} step={step} required={required}/></label>;
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return <fieldset className="editor-group"><legend>{title}</legend><div className="form-grid">{children}</div></fieldset>;
}

export function VenueEditor({ id }: { id?: string }) {
  const [venue, setVenue] = useState<Venue>();
  const [loading, setLoading] = useState(Boolean(id));
  const [loadError, setLoadError] = useState('');
  useEffect(() => {
    if (!id) return;
    let active = true;
    void venueRepository.find(id).then(item => { if (active) setVenue(item); })
      .catch(() => { if (active) setLoadError('会場情報の読み込みに失敗しました。'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);
  const back = id ? '/venues/' + id : '/';
  return <main className="wrap inner-page editor-page">
    <a href={back} className="back"><ArrowLeft size={18}/> {id ? '会場詳細に戻る' : '会場一覧に戻る'}</a>
    <h1>{id ? '会場情報を編集' : '新しい会場を登録'}</h1>
    {loading ? <p role="status">会場情報を読み込み中…</p> : id && !venue ? <p role="alert">{loadError || '会場が見つかりません。'}</p> : <EditorForm key={venue?.id ?? 'new'} venue={venue} back={back}/>}
  </main>;
}

function EditorForm({ venue, back }: { venue?: Venue; back: string }) {
  const [cover, setCover] = useState(venue?.cover ?? '');
  const [photos, setPhotos] = useState<Photo[]>(venue?.photos ?? []);
  const [documents, setDocuments] = useState<Document[]>(venue?.documents ?? []);
  const [elevatorCount, setElevatorCount] = useState(String(venue?.elevator.count ?? 0));
  const [busy, setBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function upload(event: ChangeEvent<HTMLInputElement>, isCover: boolean) {
    const input = event.currentTarget;
    const files = Array.from(input.files ?? []);
    input.value = '';
    if (!files.length) return;
    if (!isCover && photos.length + files.length > 8) { setError('目印写真は8枚まで登録できます。'); return; }
    setError('');
    setBusy(true);
    try {
      const sources = await Promise.all(files.map(preparePhoto));
      if (isCover) setCover(sources[0]);
      else setPhotos(previous => [...previous, ...sources.map(src => ({ src, caption: '', turn: '注意' as const }))]);
    } catch (failure) { setError(failure instanceof Error ? failure.message : '画像を読み込めませんでした。'); }
    finally { setBusy(false); }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || saving) return;
    const values = new FormData(event.currentTarget);
    const string = (key: string) => String(values.get(key) ?? '').trim();
    const number = (key: string) => Number(string(key));
    const docLinks = documents.map(item => ({ label: item.label.trim(), url: item.url.trim() }));
    if (docLinks.some(item => !item.label || !isDocumentUrl(item.url))) { setError('資料名と有効な HTTPS の資料リンクを入力してください。'); return; }
    if (photos.some(photo => !photo.caption.trim())) { setError('目印写真の説明を入力してください。'); return; }
    const count = number('count');
    const item: Venue = {
      id: venue?.id ?? crypto.randomUUID(), sample: venue?.sample ?? false,
      areas: venue?.areas, aliases: venue?.aliases, bays: venue?.bays, vehicleNote: venue?.vehicleNote,
      closedThrough: venue?.closedThrough,
      elevatorSource: venue?.sample ? 'sample' : undefined, elevatorWidthIsOpening: venue?.elevatorWidthIsOpening,
      name: string('name'), area: string('area'), address: string('address'), hall: string('hall'),
      height: number('height'), width: number('width'), length: number('length'), vehicle: string('vehicle') as VehicleType, hours: string('hours'),
      latitude: number('latitude'), longitude: number('longitude'), approach: string('approach'),
      cover, photos: photos.map(photo => ({ ...photo, caption: photo.caption.trim() })),
      waiting: string('waiting'), reception: string('reception'), permit: string('permit'),
      distance: number('distance'), indoor: string('indoor'), steps: string('steps'), protection: string('protection'),
      elevator: { count, width: count ? number('elevator-width') : 0, depth: count ? number('elevator-depth') : 0, height: count ? number('elevator-height') : 0, load: count ? number('elevator-load') : 0 },
      documents: docLinks,
    };
    const requiredText = [item.name, item.area, item.address, item.hall, item.hours, item.approach, item.waiting, item.reception, item.permit, item.indoor, item.steps, item.protection];
    if (requiredText.some(value => !value)) { setError('必須項目を空白だけで登録することはできません。'); return; }
    setError('');
    setSaving(true);
    try { await venueRepository.save(item); window.location.assign('/venues/' + item.id); }
    catch { setError('会場情報を保存できませんでした。ブラウザの保存領域を確認してください。'); }
    finally { setSaving(false); }
  }

  const elevator = venue?.elevator;
  return <form className="editor-form" onSubmit={submit}>
    <p className="muted">会場情報と写真はこのブラウザに保存されます。写真・資料以外は入力必須です。</p>
    {venue?.sample && <p className="sample-notice">この会場はサンプルとして保存されます。</p>}
    <Group title="会場情報">
      <TextField label="会場名" name="name" value={venue?.name}/>
      <TextField label="エリア" name="area" value={venue?.area} placeholder="例：東京・有明"/>
      <TextField label="住所" name="address" value={venue?.address}/>
      <TextField label="対象ホール・棟" name="hall" value={venue?.hall}/>
      <div className="full photo-field"><span>サムネイル写真</span>
        {cover && <img src={cover} alt="サムネイルのプレビュー"/>}
        <div><label className="button secondary photo-upload"><Camera size={17}/> 写真を選択<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={busy} aria-label="サムネイル写真を選択" onChange={event => void upload(event, true)}/></label>{cover && <button className="button secondary" type="button" onClick={() => setCover('')} disabled={busy}><Trash2 size={17}/> 削除</button>}</div>
      </div>
    </Group>
    <Group title="車両制限・搬入時間">
      <NumberField label="高さ制限（m）" name="height" value={venue?.height}/>
      <NumberField label="車幅制限（m）" name="width" value={venue?.width}/>
      <NumberField label="全長制限（m）" name="length" value={venue?.length}/>
      <label className="field">最大進入可能車種<select name="vehicle" defaultValue={venue?.vehicle ?? ''} required><option value="" disabled>車種を選択</option>{vehicleTypes.map(type => <option key={type}>{type}</option>)}</select></label>
      <TextField label="搬入可能時間帯" name="hours" value={venue?.hours} placeholder="例：08:00〜18:00（予約枠制）"/>
    </Group>
    <Group title="進入ルート・目印">
      <NumberField label="搬入口の緯度" name="latitude" min={-90} max={90} value={venue?.latitude}/>
      <NumberField label="搬入口の経度" name="longitude" min={-180} max={180} value={venue?.longitude}/>
      <p className="muted full">Googleマップで搬入口の位置を長押しし、表示された座標を入力してください。</p>
      <TextField label="進入ルート・注意点" name="approach" value={venue?.approach} long/>
      <div className="full photo-field"><span>目印写真（最大8枚）</span><label className="button secondary photo-upload"><Camera size={17}/> 写真を追加<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple disabled={busy || photos.length >= 8} aria-label="目印写真を追加" onChange={event => void upload(event, false)}/></label>
        {photos.map((photo, index) => <div className="photo-row" key={index}><img src={photo.src} alt={'目印写真 ' + (index + 1)}/>
          <label className="field">矢印・注意マーク<select value={photo.turn} onChange={event => setPhotos(items => items.map((item, position) => position === index ? { ...item, turn: event.target.value as Photo['turn'] } : item))}>{turns.map(turn => <option key={turn}>{turn}</option>)}</select></label>
          <label className="field">写真の説明<input value={photo.caption} maxLength={200} required onChange={event => setPhotos(items => items.map((item, position) => position === index ? { ...item, caption: event.target.value } : item))}/></label>
          <button type="button" className="icon-button" aria-label={'目印写真 ' + (index + 1) + ' を削除'} disabled={busy} onClick={() => setPhotos(items => items.filter((_, position) => position !== index))}><Trash2 size={18}/></button>
        </div>)}
      </div>
    </Group>
    <Group title="待機場所・受付ルール">
      <TextField label="早着時の待機可否・周辺情報" name="waiting" value={venue?.waiting} long/>
      <TextField label="受付場所・受付手順" name="reception" value={venue?.reception} long/>
      <TextField label="車両証の要否・提示方法" name="permit" value={venue?.permit} long/>
    </Group>
    <Group title="館内動線・設備">
      <NumberField label="荷捌き場から会場まで（m）" name="distance" min={0} value={venue?.distance}/>
      <TextField label="館内ルート" name="indoor" value={venue?.indoor} long/>
      <TextField label="段差・傾斜" name="steps" value={venue?.steps} long/>
      <TextField label="養生箇所" name="protection" value={venue?.protection} long/>
      <label className="field full">搬入用エレベーター（台数）<input name="count" type="number" inputMode="numeric" step="1" min="0" required value={elevatorCount} onChange={event => setElevatorCount(event.target.value)}/></label>
      {Number(elevatorCount) > 0 && <>
        <NumberField label="間口（m）" name="elevator-width" value={elevator?.width || undefined}/>
        <NumberField label="奥行（m）" name="elevator-depth" value={elevator?.depth || undefined}/>
        <NumberField label="高さ（m）" name="elevator-height" value={elevator?.height || undefined}/>
        <NumberField label="積載量（kg）" name="elevator-load" value={elevator?.load || undefined}/>
      </>}
    </Group>
    <Group title="資料・申請書">
      {documents.map((item, index) => <div className="document-row full" key={index}>
        <label className="field">資料名<input value={item.label} maxLength={120} required onChange={event => setDocuments(items => items.map((doc, position) => position === index ? { ...doc, label: event.target.value } : doc))}/></label>
        <label className="field">資料のURL<input value={item.url} maxLength={2048} inputMode="url" placeholder="https://" required onChange={event => setDocuments(items => items.map((doc, position) => position === index ? { ...doc, url: event.target.value } : doc))}/></label>
        <button type="button" className="icon-button" aria-label={'資料 ' + (index + 1) + ' を削除'} onClick={() => setDocuments(items => items.filter((_, position) => position !== index))}><Trash2 size={18}/></button>
      </div>)}
      <button type="button" className="button secondary w-fit" onClick={() => setDocuments(items => [...items, { label: '', url: '' }])}><FileText size={17}/><Plus size={15}/> 資料リンクを追加</button>
    </Group>
    <div className="editor-save">{error && <p className="form-error" role="alert">{error}</p>}{busy && <p role="status">写真を処理中…</p>}<div><a href={back} className="button secondary">キャンセル</a><button type="submit" className="button primary" disabled={busy || saving}><Save size={18}/> {saving ? '保存中…' : '会場情報を保存'}</button></div></div>
  </form>;
}
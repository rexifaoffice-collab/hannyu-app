'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Clipboard, Link2, TriangleAlert, Truck } from 'lucide-react';
import { fitsBay, venueBays, vehicleTypes, type VehicleType, type Venue } from '@/lib/venues';

type Dispatch = { bay: string; vehicle: VehicleType; height: number; note: string };

function parseDispatch(hash: string): Dispatch | 'invalid' | null {
  const params = new URLSearchParams(hash.slice(1));
  if (!params.has('dispatch')) return null;
  const vehicle = params.get('vehicle') as VehicleType;
  const height = Number(params.get('height'));
  const bay = params.get('bay') ?? '';
  if (params.get('dispatch') !== '1' || !vehicleTypes.includes(vehicle)
    || !Number.isFinite(height) || height <= 0 || !/^[a-z0-9-]{1,32}$/.test(bay)) return 'invalid';
  return { bay, vehicle, height, note: (params.get('note') ?? '').slice(0, 240) };
}

export function DispatchPanel({ venue, sharedVenue }: { venue: Venue; sharedVenue?: Venue }) {
  const [received, setReceived] = useState<Dispatch | 'invalid' | null>(null);
  const [generated, setGenerated] = useState<Dispatch | null>(null);
  const [url, setUrl] = useState('');
  const [feedback, setFeedback] = useState('');
  const reference = sharedVenue ?? venue;
  const bays = venueBays(reference);
  const dispatch = received ?? generated;
  const selected = typeof dispatch === 'object' && dispatch ? bays.find(bay => bay.id === dispatch.bay) : undefined;
  const todayInJapan = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(new Date());
  const closed = Boolean(reference.closedThrough && todayInJapan <= reference.closedThrough);
  const matches = selected && dispatch && dispatch !== 'invalid' && fitsBay(selected, dispatch.height, dispatch.vehicle);

  useEffect(() => {
    function sync() { setReceived(parseDispatch(window.location.hash)); }
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const data = parseDispatch('#' + new URLSearchParams({
      dispatch: '1', bay: String(fields.get('bay')), vehicle: String(fields.get('vehicle')),
      height: String(fields.get('height')), note: String(fields.get('note') ?? '').trim(),
    }));
    if (!data || data === 'invalid' || !bays.some(bay => bay.id === data.bay)) {
      setFeedback('搬入口・車種・実車高を確認してください。');
      return;
    }
    const link = new URL(window.location.pathname, window.location.origin);
    link.hash = new URLSearchParams({ dispatch: '1', bay: data.bay, vehicle: data.vehicle, height: String(data.height), note: data.note }).toString();
    setReceived(null);
    setGenerated(data);
    setUrl(sharedVenue ? link.href : '');
    setFeedback('');
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setFeedback('配車指示URLをコピーしました。');
    } catch { setFeedback('URL欄からリンクを選択してコピーしてください。'); }
  }

  return <section className="dispatch" aria-label="配車指示">
    {closed && <p className="dispatch-banner dispatch-fail" role="status"><TriangleAlert size={19}/> 対象アリーナは改修休館中です。公式の再開案内を確認してください。</p>}
    {(dispatch === 'invalid' || (dispatch && !selected)) && <p className="dispatch-banner dispatch-fail" role="alert"><TriangleAlert size={19}/> 配車指示URLが無効です。発行元に確認してください。</p>}
    {dispatch && dispatch !== 'invalid' && selected && <div className={'dispatch-banner ' + (matches && !closed ? 'dispatch-pass' : 'dispatch-fail')} role="status">
      {matches && !closed ? <CheckCircle2 size={20}/> : <TriangleAlert size={20}/>}
      <div><strong>{closed ? '配車不可（対象アリーナは改修休館中）' : matches ? '配車条件に一致・入庫要確認' : '進入不可（入力車両が配車上限を超過）'}</strong>
        <p>{selected.label} ／ 入力 {dispatch.vehicle}・{dispatch.height} m ／ 上限 {selected.vehicle}・{selected.height} m</p>
        {dispatch.note && <p className="dispatch-note">{dispatch.note}</p>}
        {reference.vehicleNote && <p>{reference.vehicleNote}</p>}
      </div>
    </div>}
    <details className="dispatch-form">
      <summary><Truck size={18}/> 配車指示URL・車両判定</summary>
      <form className="form-grid" onSubmit={generate}>
        <p className="muted full">{sharedVenue ? '配車URLは初期データの条件を共有します。実車の全高と搬入口を入力してください。' : 'この端末で登録した会場は、この画面で車両判定を使えます。端末間で共有できるURLは初期登録会場が対象です。'}</p>
        <label className="field full">搬入口・対象棟<select name="bay" defaultValue={bays.length === 1 ? bays[0].id : ''} required>
          {bays.length > 1 && <option value="" disabled>搬入口・対象棟を選択</option>}
          {bays.map(bay => <option key={bay.id} value={bay.id}>{bay.label}</option>)}
        </select></label>
        <label className="field">車種<select name="vehicle" defaultValue="" required><option value="" disabled>車種を選択</option>{vehicleTypes.map(vehicle => <option key={vehicle}>{vehicle}</option>)}</select></label>
        <label className="field">実車高（m）<input name="height" type="number" min="0.01" step="any" inputMode="decimal" required placeholder="例：2.65"/></label>
        <label className="field full">配車メモ（任意）<textarea name="note" maxLength={240} rows={2} placeholder="例：08:30受付、Cホール担当者と合流"/></label>
        <button className="button primary w-fit" type="submit"><Link2 size={17}/> {sharedVenue ? '判定してURLを発行' : '車両を判定'}</button>
      </form>
      {url && <div className="dispatch-copy"><label className="field">共有用URL<input readOnly value={url} onFocus={event => event.currentTarget.select()}/></label><button className="button secondary" type="button" onClick={() => void copy()}><Clipboard size={17}/> コピー</button></div>}
      {feedback && <p className="muted" role="status">{feedback}</p>}
    </details>
  </section>;
}
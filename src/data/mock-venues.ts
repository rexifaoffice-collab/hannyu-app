import { additionalArenaEntries } from './arenas-additional';
import { kantoArenaEntries } from './arenas-kanto';
import { majorHallEntries } from './major-halls';
import { additionalTips, additionalVenues } from './additional-venues';
import { ikebukuroShinjukuTips, ikebukuroShinjukuVenues } from './ikebukuro-shinjuku-venues';
import { updatedTips, updatedVenues } from './updated-venues';
import type { Tip, Venue } from '@/lib/venues';

const documents = [
  { label: '搬入経路図（サンプル）', url: '/documents/loading-route.pdf' },
  { label: '車両申請書（サンプル）', url: '/documents/vehicle-application.pdf' },
];

const majorEntries = [...majorHallEntries, ...kantoArenaEntries, ...additionalArenaEntries];

export const mockVenues: Venue[] = [
  {
    id: 'tokyo-big-sight', name: '東京ビッグサイト', area: '東京・有明', areas: ['お台場'], address: '東京都江東区有明3-11-1', hall: '東展示棟',
    height: 4.1, width: 2.5, length: 12, vehicle: '10t', hours: '07:00〜20:00（指定枠制）',
    latitude: 35.6307, longitude: 139.7968, approach: '有明通りから展示棟の外周へ。東展示棟の搬入車両案内に従い、ゲート手前で一時停止します。',
    cover: '/images/big-sight.jpg',
    photos: [
      { src: '/images/big-sight.jpg', turn: '直進', caption: '会場外観の参考。会議棟が見える周辺では、一般車入口と搬入車案内を見分ける。' },
      { src: '/images/big-sight-east.jpg', turn: '注意', caption: '東展示棟側の参考。ホール番号を確認し、指定されたゲートへ。' },
    ],
    waiting: '早着時は主催者指定の待機列へ。満車の場合は主催者に連絡。会場外周での路上待機は不可。',
    reception: '東展示棟車両ゲートで、催事名・小間番号・予約枠を警備員に伝える。',
    permit: '要。印刷した車両証をダッシュボードに掲示。',
    distance: 90, indoor: '指定バース → 東展示棟サービス通路 → 各ホールの搬入口。',
    steps: 'バース端に約3 cmの継ぎ目。小径キャスターは注意。',
    protection: 'サービス通路からブース位置までの床面と、扉の角を養生。',
    elevator: { width: 2.4, depth: 3.0, height: 2.5, load: 3000, count: 2 }, documents, sample: true,
  },
  {
    id: 'makuhari-messe', name: '幕張メッセ', area: '千葉・幕張', address: '千葉県千葉市美浜区中瀬2-1', hall: '国際展示場1〜8・9〜11ホール／幕張イベントホール',
    height: 4.2, width: 2.5, length: 16.5, vehicle: '10t', hours: '催事別の指定枠。配車例 08:00〜19:00',
    bays: [{ id: 'main', label: '国際展示場1〜8ホール', height: 4.2, vehicle: '10t' }, { id: 'halls-9-11', label: '国際展示場9〜11ホール', height: 4.2, vehicle: '10t' }, { id: 'event-hall', label: '幕張イベントホール', height: 4.2, vehicle: '10t' }],
    vehicleNote: '大型ウイング車・トレーラーは指定ゲート・ヤードで主催者の個別承認が必要です。この配車判定では連結車の全長・旋回やホール内への乗入れを判定しません。',
    latitude: 35.6485, longitude: 140.0323, approach: 'メッセ大通り周辺から催事の車両進入図を確認。国際展示場1〜8ホールは該当棟の専用外周ゲートから指定ヤードへ。9〜11ホールは別棟の車両ゲート・ヤードを使用。幕張イベントホールはイベントホール側の指定搬入口と待機列へ。いずれも出発前にホール番号・ゲート・ヤードを照合し、車両証を掲示してから進入。歩行者デッキ下の合流部は徐行。',
    cover: '/images/makuhari.jpg',
    photos: [
      { src: '/images/makuhari-avenue.jpg', turn: '注意', caption: 'メッセ大通りの景観。歩行者デッキ付近では一般利用者に注意。' },
      { src: '/images/makuhari.jpg', turn: '直進', caption: '展示場外観の参考。外周案内板で対象ホールの番号を照合。' },
    ],
    waiting: '指定時間前はゲート前やメッセ大通りで待たず、主催者指定の待機・呼び込み場所を利用。別棟のヤードへ回り込まない。',
    reception: '指定ゲートで催事名、ホール・小間番号、入構枠と車両証を照合。大型車はヤードの誘導員が指定する向きで待機・接車。',
    permit: '必須。催事指定の車両証を事前発行し、ゲート到着前にフロントガラス越しに読める位置へ掲示。大型ウイング車・トレーラーは全長、旋回と開翼に必要な空間を別途申告。',
    distance: 120, indoor: '指定ヤード → 対象ホール外周のサービス通路 → 指定扉・小間。トレーラーがヤード進入可能でも、ホール内乗入れは床荷重・搬入口の実寸と催事規定で別判定。',
    steps: '床の継ぎ目と傾斜あり。台車は減速。',
    protection: '共用通路の床面と搬入口扉まわり。',
    elevator: { width: 2.0, depth: 2.8, height: 2.3, load: 2000, count: 1 },
    documents: [
      { label: '公式：国際展示場1〜8ホール配置図', url: 'https://www.m-messe.co.jp/docs/layout/floor_ex1-8.pdf' },
      { label: '公式：国際展示場9〜11ホール周辺・1F配置図', url: 'https://www.m-messe.co.jp/docs/exibition_9-11_1F.pdf' },
      { label: '公式：幕張イベントホール主催者向け施設案内', url: 'https://www.m-messe.co.jp/organizers/guide/eventhall/guide_eventhall?hl=ja' },
      ...documents,
    ], sample: true,
  },
  {
    id: 'pacifico-yokohama', name: 'パシフィコ横浜', area: '神奈川・みなとみらい', areas: ['横浜'], address: '神奈川県横浜市西区みなとみらい1-1-1', hall: '展示ホール',
    height: 3.2, width: 2.2, length: 7.2, vehicle: '2tロング', hours: '09:00〜18:00（指定枠制）',
    latitude: 35.4576, longitude: 139.6349, approach: 'みなとみらい大通りから展示ホール外周へ。乗用車用駐車場に入らず、搬入係員の誘導を待ちます。',
    cover: '/images/pacifico.jpg',
    photos: [
      { src: '/images/pacifico.jpg', turn: '注意', caption: '展示ホールの波形屋根が周辺の目印。歩道を横切る際は徐行。' },
      { src: '/images/pacifico-side.jpg', turn: '直進', caption: '展示ホール沿いの参考。催事案内の指定ゲートを確認。' },
    ],
    waiting: '敷地内の早着待機は不可。近隣の時間貸し駐車場は車高・車長を確認。',
    reception: '搬入受付で催事名と予約番号を申告し、指定バースを確認。',
    permit: '催事によって必要。受付前に主催者へ確認。',
    distance: 60, indoor: '荷捌き場 → 展示ホール裏通路 → 指定搬入口。',
    steps: '原則フラット。排水溝のグレーチングに注意。',
    protection: '共用部の床面、壁角、エレベーターの扉枠。',
    elevator: { width: 1.8, depth: 2.4, height: 2.2, load: 1500, count: 1 }, documents, sample: true,
  },
  ...additionalVenues,
  ...updatedVenues,
  ...ikebukuroShinjukuVenues,
  ...majorEntries.map(([venue]) => venue),
];

export const mockTips: Record<string, Tip[]> = {
  ...additionalTips,
  ...updatedTips,
  ...ikebukuroShinjukuTips,
  ...Object.fromEntries(majorEntries.map(([venue, tip]) => [venue.id, [tip]])),
  'tokyo-big-sight': [{ id: 's1', author: '展示施工スタッフ（サンプル）', text: '朝一番はゲート前が混みやすいです。車両証をすぐ出せるようにしておくと受付がスムーズでした。', date: '2026-11-18' }],
  'makuhari-messe': [{ id: 's2', author: '搬入ドライバー（サンプル）', text: 'ホールを間違えると外周を回り直します。搬入前にホール番号を同乗者と確認しました。', date: '2026-11-20' }],
  'pacifico-yokohama': [{ id: 's3', author: '運営スタッフ（サンプル）', text: '台車は持参しました。雨天は外周からバースに入るまでの床が滑りやすいので注意。', date: '2026-11-24' }],
};
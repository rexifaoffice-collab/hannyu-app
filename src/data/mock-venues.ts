import { additionalTips, additionalVenues } from './additional-venues';
import { updatedTips, updatedVenues } from './updated-venues';
import type { Tip, Venue } from '@/lib/venues';

const documents = [
  { label: '搬入経路図（サンプル）', url: '/documents/loading-route.pdf' },
  { label: '車両申請書（サンプル）', url: '/documents/vehicle-application.pdf' },
];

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
    id: 'makuhari-messe', name: '幕張メッセ', area: '千葉・幕張', address: '千葉県千葉市美浜区中瀬2-1', hall: '国際展示場',
    height: 3.8, width: 2.5, length: 9.6, vehicle: '4t', hours: '08:00〜19:00（催事別）',
    latitude: 35.6485, longitude: 140.0323, approach: 'メッセ大通りから外周道路に入り、指定されたホールの車両ゲートへ。歩行者デッキ下の合流部に注意。',
    cover: '/images/makuhari.jpg',
    photos: [
      { src: '/images/makuhari-avenue.jpg', turn: '注意', caption: 'メッセ大通りの景観。歩行者デッキ付近では一般利用者に注意。' },
      { src: '/images/makuhari.jpg', turn: '直進', caption: '展示場外観の参考。外周案内板で対象ホールの番号を照合。' },
    ],
    waiting: '指定時間までは会場敷地に進入不可。主催者に待機場所を確認。',
    reception: '指定ゲートの受付で車両証と運転者名を提示し、誘導スタッフの指示を待つ。',
    permit: '要。催事指定の車両証を事前発行。',
    distance: 120, indoor: '車両バース → ホール裏のサービス通路 → 主催者指定の扉。',
    steps: '床の継ぎ目と傾斜あり。台車は減速。',
    protection: '共用通路の床面と搬入口扉まわり。',
    elevator: { width: 2.0, depth: 2.8, height: 2.3, load: 2000, count: 1 }, documents, sample: true,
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
];

export const mockTips: Record<string, Tip[]> = {
  ...additionalTips,
  ...updatedTips,
  'tokyo-big-sight': [{ id: 's1', author: '展示施工スタッフ（サンプル）', text: '朝一番はゲート前が混みやすいです。車両証をすぐ出せるようにしておくと受付がスムーズでした。', date: '2026-11-18' }],
  'makuhari-messe': [{ id: 's2', author: '搬入ドライバー（サンプル）', text: 'ホールを間違えると外周を回り直します。搬入前にホール番号を同乗者と確認しました。', date: '2026-11-20' }],
  'pacifico-yokohama': [{ id: 's3', author: '運営スタッフ（サンプル）', text: '台車は持参しました。雨天は外周からバースに入るまでの床が滑りやすいので注意。', date: '2026-11-24' }],
};
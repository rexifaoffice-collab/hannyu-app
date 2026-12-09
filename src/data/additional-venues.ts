import type { Document, Tip, Venue } from '@/lib/venues';

const form: Document = { label: '車両申請書（記入用サンプル）', url: '/documents/vehicle-application.pdf' };
type Sample = Omit<Venue, 'cover' | 'photos' | 'sample' | 'elevator' | 'documents'> & {
  lift: [opening: number, depth: number, clearHeight: number, kg: number, count: number];
  docs: [label: string, url: string][];
  tip: string;
};
export function sample({ lift: [width, depth, height, load, count], docs, tip, ...venue }: Sample): [Venue, Tip] {
  return [
    { ...venue, elevatorSource: venue.elevatorSource ?? 'sample', elevator: { width, depth, height, load, count }, documents: [...docs.map(([label, url]) => ({ label, url })), form], cover: '', photos: [], sample: true },
    { id: 'sample-' + venue.id, author: '配車チェック例（サンプル）', text: tip, date: '2026-12-09' },
  ];
}

const entries = [
  sample({
    id: 'omotesando-hills', name: '表参道ヒルズ（スペース オー）', area: '表参道', address: '東京都渋谷区神宮前4-12-10', hall: '本館 B3F スペース オー',
    height: 2.8, width: 2.5, length: 6, vehicle: '2tショート', hours: '主催者指定枠。例：08:00〜10:00',
    latitude: 35.6670, longitude: 139.7087, approach: '表参道の大通り・正面玄関から直接進入しない。裏通り側からB4Fの荷捌き場・駐車場へ。公式案内の左折入出庫図と誘導員の指示を確認。',
    waiting: '周辺道路・敷地内での早着待機は計画しない。荷捌きは原則2台までとし、枠を超える場合は主催者が調整。',
    reception: '駐車場係員へ予約枠と許可証を提示。館内移動用のカードは会場使用者の代表者から受け取る。', permit: '事前に車両申請必須。変更時は再申請。4t車はこの配車条件では除外。',
    distance: 65, indoor: 'B4F荷捌き場 → 貨物用EVホール → B3F スペース オー。EVホール手前の扉は公式資料で有効幅0.97 m、高さ2.10 m。公式の車高上限は空荷2.9 m。アプリの配車上限は2.8 m。',
    steps: '段差・継ぎ目は下見で確認。入口扉が荷物寸法のボトルネック。', protection: 'EV扉枠・床・B3Fへのサービス通路を会場指定の資材で養生。',
    elevatorSource: 'official', lift: [0.99, 2.44, 2.09, 2000, 1], docs: [['公式：車両搬出入案内・L2 EV仕様', 'https://www.omotesandohills.com/event-space/pdf/form2-2.pdf'], ['公式：平面図・使用規則', 'https://www.omotesandohills.com/event-space/space-o.html']],
    tip: '幅0.97 mの扉に梱包材と台車ごと通るか、現地入り前に確認。荷降ろし後はすぐに車両を出庫させる。',
  }),
  sample({
    id: 'gotanda-toc', name: '五反田TOCビル', area: '五反田', address: '東京都品川区西五反田7-22-17', hall: 'TOC展示会場（13F等）',
    height: 3.3, width: 2.5, length: 9, vehicle: '4t', hours: '催事の指定枠。Dランプの開場時間は当日案内で照合',
    latitude: 35.6230, longitude: 139.7183, approach: '西口のDランプから3Fプラットホームへ。大型車は1Fの低い乗用車入口に入らない。ご指定の3.4 mに対し、公式のD・Eランプは3.3 m。',
    waiting: '3F荷捌き所は積み下ろし専用。混雑時は主催者の整理員から進入時刻の指示を受ける。',
    reception: 'Dランプ係員に催事名・対象階・予約枠を伝える。16号機の予約は催事担当と3F防災センターへ照会。', permit: '車両証の書式と提出期限は催事別。EV専用使用は事前申請。',
    distance: 90, indoor: '3Fプラットホーム → 人荷用9〜15・17・18号機／荷物用16号機 → 指定階。人荷用は間口1.50 m、奥行1.90〜2.10 m、高さ2.20 m、積載2,300 kg、計9台。',
    steps: 'バースとの高さ差とEV扉の敷居を確認。長尺物は16号機までの曲がり角も下見。', protection: 'バースから指定ホールまでの扉枠・床面。台車は持参。',
    elevatorSource: 'official', lift: [2.5, 6.3, 2.2, 4000, 1], docs: [['公式：Dランプと16号機・人荷用EV仕様', 'https://saiji2.toc.co.jp/building/equipment/'], ['公式：搬出入規程', 'https://www.saiji2.toc.co.jp/building/use_policy/']],
    tip: '16号機の間口は2.50 m、かご内幅は2.40 m。梱包後の幅・長さと運転担当者の手配を確認。',
  }),
  sample({
    id: 'trc-heiwajima', name: 'TRC（東京流通センター）', area: '平和島', address: '東京都大田区平和島6-1-1', hall: '第一展示場 A〜D／第二展示場 E・F',
    height: 3.8, width: 2.5, length: 12, vehicle: '10t', hours: '催事の指定枠。例：07:00〜19:00',
    bays: [{ id: 'abcd', label: '第一展示場 A〜D', height: 3.435, vehicle: '4t' }, { id: 'ef', label: '第二展示場 E・F', height: 3.8, vehicle: '10t' }],
    latitude: 35.5793, longitude: 139.7476, approach: '第一展示場A〜Dは公式図の南ゲート経由で専用スロープへ。第二展示場E・Fは別棟の専用ヤードへ。10tはE・Fを選び、第一展示場スロープへ進まない。',
    waiting: '第一展示場は構内待機場所なし。入構時刻を分け、主催者指定ホール前だけで荷捌き。',
    reception: '入構前にフロントガラスへ催事指定の車両証を掲示。係員にA〜Fのホール名と搬入枠を伝える。', permit: 'サンプル運用では必要。掲示位置・書式は催事通知を優先。',
    distance: 55, indoor: 'A〜Dはホール前の搬入口。Eは1Fでヤード直結、Fは第二展示場の専用EVで2Fへ。第一展示場の資料に示される搬出入口は高さ3.435 m×幅2.66 m。',
    steps: '第一展示場はスロープあり。第二展示場はヤードの継ぎ目・EV敷居に注意。', protection: '荷物重量に応じてホール床・荷捌き場からの導線を養生。',
    elevatorSource: 'official', lift: [2, 3.5, 2.8, 3500, 2], docs: [['公式：A〜D搬入ガイド', 'https://www.trc-event.jp/download/pdf/guide_abcd.pdf'], ['公式：E・F搬入ガイド・図面一覧', 'https://trc-event.jp/download/'], ['公式：Fホール設備図', 'https://www.trc-event.jp/download/pdf/setsubi_f.pdf']],
    tip: '配車票に「第1／第2」だけでなくホールのアルファベットを入れる。Fホールは2FなのでEV枠も押さえる。',
  }),
  sample({
    id: 'aoyama-grand-hotel', name: '青山グランドホテル', area: '青山', address: '東京都港区北青山2-14-4', hall: '青山グランドホール／宴会・イベントフロア',
    height: 2.7, width: 2.1, length: 5.5, vehicle: '2tショート', hours: 'ホテルと事前調整。例：07:00〜09:30',
    latitude: 35.6712, longitude: 139.7159, approach: '外苑前交差点付近で左折・右折の指定を当日の車両図と照合。ホテルの客用車寄せではなく、指示された地下荷捌き入口へ。',
    waiting: '地下バースに空きが出るまで公道・車寄せで待たず、ホテル担当へ連絡して枠を調整。',
    reception: '地下防災センターで催事名・会社名・担当者を伝え、入館証と使用EVの指示を受ける。', permit: '車両番号・全高・全長を前日までに共有する想定。ハイエース／低背の2tショートを優先。',
    distance: 75, indoor: '地下荷捌き場 → バックヤードEV → 指定イベントフロア。宴会場とレストランのサービス導線を混同しない。',
    steps: 'スロープから水平床への切替点とEV前の方向転換箇所を確認。', protection: 'EV床・サービス扉・宴会場側の床材をホテル指定の方法で保護。',
    lift: [1.25, 2.1, 2.1, 1250, 1], docs: [['公式：グランドホール・フロア図', 'https://aoyamagrand.com/meetings-events/hall/']],
    tip: '箱車は空荷状態で最高点を実測してホテルへ伝える。本番前にEV扉の有効幅と台車の貸出可否を確認。',
  }),
  sample({
    id: 'spiral', name: 'スパイラル（SPIRAL）', area: '青山', areas: ['表参道'], address: '東京都港区南青山5-6-23', hall: '3F スパイラルホール',
    height: 2.5, width: 2, length: 5.2, vehicle: '2tショート', hours: '原則08:00〜22:00（12:00〜13:00を除く。例外は要許可）',
    bays: [{ id: 'street', label: '1F 搬入出口（指定枠）', height: 2.5, vehicle: '2tショート' }, { id: 'basement', label: '地下駐車場（催事で利用可の場合）', height: 2.3, vehicle: 'ハイエース' }],
    latitude: 35.6632, longitude: 139.7115, approach: '青山通り沿いの正面客入口を使わず、公式図の1F搬入出口か、催事が許可した地下駐車場から。裏手の私道と入口付近は駐車不可。',
    waiting: '敷地外・私道に待機列を作らない。地下駐車場を使う場合は、公式資料では事前連絡のうえ原則1日3台まで。',
    reception: 'B1防災センターで入退館手続き。スタッフは客用エレベーターを使わない。', permit: '地下利用時は公式資料で3営業日前までに車両情報・時間・台数を連絡。ハイルーフ・2tは実車高と使用口を確認。',
    distance: 45, indoor: '1F搬入出口または地下 → 荷物用EV → 3F。公式図で扉は幅1.50 m×高さ2.60 m、かごは幅2.18 m×奥行1.84 m×高さ3.00 m。積載荷重は要確認（下の数値はデモ）。',
    steps: '1F扉の高さと荷物の向きに注意。EVに入らない長尺物は裏手のホイスト利用を会場と事前協議。', protection: 'ホワイエの養生シートを使用。重量物は追加養生の可否を事前協議。',
    elevatorSource: 'mixed', lift: [1.5, 1.84, 2.6, 1000, 1], docs: [['公式：3F搬入出の注意事項・経路図', 'https://www.spiral.co.jp/wp-content/uploads/2026/04/%E2%98%86%E6%96%99%E9%87%91%E8%A1%A820260401.pdf#page=15'], ['公式：レンタル案内', 'https://www.spiral.co.jp/services/spiral_hall']],
    tip: '地下の2.3 mと1F向け配車上限の2.5 mを混同しない。昼の停止時間を避け、EVの開口寸法から荷姿を決める。',
  }),
  sample({
    id: 'tokyu-plaza-harajuku', name: '東急プラザ表参道「オモカド」・ハラカド', area: '表参道', areas: ['原宿', '渋谷'], address: '東京都渋谷区神宮前4-30-3 / 6-31-21', hall: 'オモカド／ハラカド（予約した棟）',
    height: 2.8, width: 2.2, length: 6, vehicle: '2tショート', hours: '棟別の事前バース予約枠。例：07:00〜10:00',
    bays: [{ id: 'omokado', label: 'オモカド', height: 2.8, vehicle: '2tショート' }, { id: 'harakado', label: 'ハラカド', height: 2.8, vehicle: '2tショート' }],
    latitude: 35.6687, longitude: 139.7058, approach: '神宮前交差点を挟む別棟。公式の一般駐車場案内はオモカドが明治通り新宿方面から左折、ハラカドが渋谷方面から左折。搬入は棟別のバース案内と当日の進入方向指定を確認。',
    waiting: '明治通り・交差点周辺は早着待機不可の想定。予約時刻直前に担当に連絡し、空き確認後に到着。',
    reception: '予約した棟の防災センターで催事名、予約番号、搬入先フロアを照合し、入館証を受け取る。', permit: 'サンプル運用では棟別の事前バース予約必須。車番・車格の変更は受付前に申告。',
    distance: 70, indoor: '棟別の荷捌きバース → 各棟のサービスEV → 予約フロア。反対棟へ館内搬送する前提で配車しない。',
    steps: '歩道横断部は歩行者優先。EV前とサービス扉の敷居は各棟で確認。', protection: '壁角、共用サービス廊下、店舗・イベント区画境界の床。',
    lift: [1.4, 2.2, 2.2, 1500, 1], docs: [['公式：オモカド周辺・車両アクセス', 'https://tokyu-plaza.com/omokado/access/'], ['公式：ハラカド周辺・車両アクセス', 'https://tokyu-plaza.com/harakado/access/']],
    tip: '配車票の先頭に棟名と番地を記載。神宮前交差点で無理な方向転換はせず、担当者と合流方法を確認。',
  }),
  sample({
    id: 'ginza-mitsukoshi', name: '銀座三越', area: '銀座', address: '東京都中央区銀座4-6-16', hall: '本館・新館 催事区画',
    height: 2.7, width: 2.1, length: 5.5, vehicle: '2tショート', hours: '事前承認枠。例：07:00〜09:30',
    latitude: 35.6716, longitude: 139.7659, approach: '搬入は裏手の三原通り側を前提に催事指定図で入口を照合。晴海通り・中央通りから直接入らない。一般駐車場に誘導する地図とは区別。',
    waiting: '早着用の待機場所なし。三原通りや交差点周辺で待機せず、入庫時間前に主催者へ連絡。',
    reception: '搬入係員に事前申請の車両番号、催事名、納品先（本館／新館）を伝える。入館証の受渡場所は当日資料で確認。', permit: 'サンプル運用では事前車両申請必須。未申請車の現地差替えは受付前に要確認。',
    distance: 85, indoor: '指定荷捌き場 → 業務用EV → 本館または新館の指定階。店舗の客用区画は通らず、必要に応じて館内係員と合流。',
    steps: '地下への曲がり角とEV前の敷居を事前確認。台車の荷崩れを防止。', protection: '業務用EV、搬送通路の床・壁角、売場との境界。',
    lift: [1.45, 2.35, 2.2, 1600, 1], docs: [['公式：銀座三越の住所・周辺案内', 'https://www.mistore.jp/store/ginza/access.html/index.html'], ['公式：銀座三越の周辺図', 'https://www.mistore.jp/content/dam/isetan_mitsukoshi/site/ginza/access/ginza_img_map02.pdf']],
    tip: '晴海通り側に案内された場合は停車・切り返しを急がず、交通を妨げない場所から催事担当に連絡する。',
  }),
  sample({
    id: 'matsuya-ginza', name: '松屋銀座', area: '銀座', address: '東京都中央区銀座3-6-1', hall: '本店 催事フロア',
    height: 2.2, width: 1.9, length: 5, vehicle: 'ハイエース', hours: '開店前・閉店後の指定枠。例：07:30〜09:30',
    latitude: 35.6722, longitude: 139.7663, approach: '主催者指定の裏側入口から地下スロープへ。銀座中央通りの車両規制日を確認。高さバーの手前で停止して最高点を照合。',
    waiting: '急勾配のスロープ上・入口前は待機不可の想定。時間前なら周辺で停まらず、担当者へ到着見込みを伝える。',
    reception: '催事担当または指定受付へ車番と枠を申告。申請された車両の実車高が2.2 m以下か確認。', permit: 'ハイルーフ車・2t車は進入不可の配車設定。標準ルーフでもキャリア・架装込みの実車高を入力。',
    vehicleNote: 'ハイルーフ車・2t車は進入不可。標準ルーフも架装込みで実測してください。',
    distance: 60, indoor: '地下バース → 館内サービスEV → 指定催事フロア。長尺物はEV前の屈曲と扉の有効幅を確認。',
    steps: '地下スロープは勾配変化あり。フロント・後端の接触と台車の逸走に注意し、水平な荷捌き位置で荷降ろし。', protection: '階間のEV前・売場手前の床、スロープから作業位置までの搬送経路。',
    lift: [1.35, 2.15, 2.1, 1400, 1], docs: [['公式：住所・銀座中央通り規制の案内', 'https://www.matsuyaginza.com/jp/ginza/access']],
    tip: 'ハイエースの車種名だけで適合と判断しない。ルーフ・キャリア最上端を測り、2.2 m超や2tなら車両を変更。',
  }),
  sample({
    id: 'ginza-six', name: 'GINZA SIX', area: '銀座', address: '東京都中央区銀座6-10-1', hall: '商業区画・イベントスペース',
    height: 3.2, width: 2.5, length: 8.5, vehicle: '4t', hours: '事前バース予約枠。例：06:30〜10:00',
    bays: [{ id: 'large', label: '4t対応エリア（バース要確認）', height: 3.2, vehicle: '4t' }, { id: 'standard', label: '小型車向け配車例', height: 2.8, vehicle: '2tショート' }],
    latitude: 35.6696, longitude: 139.7642, approach: '三原通り側の地下搬入口を前提に、主催者の車両図で一般駐車場との分岐・予約したバース列を確認。',
    waiting: '事前にバースを予約。三原通りやスロープの途中で待機せず、時間を調整。',
    reception: '指定の防災センターで会社名・催事名・予約番号を提示。入館証を受領し、搬出後に返却。', permit: '車両事前登録・バース予約必須の想定。4tは大型対応エリアを指定。',
    distance: 110, indoor: '地下バース → 防災センターで受付 → 指定サービスEV → イベントフロア。テナント荷物と催事荷物の行き先を仕分け。',
    steps: '地下スロープの合流・バースの輪止め・EVの敷居を確認。', protection: 'サービス廊下の床・角、貸出EVとイベント区画の仕上げ面。',
    lift: [1.6, 2.7, 2.35, 2000, 1], docs: [['公式：周辺・アクセス案内', 'https://www.ginza6.tokyo/access/']],
    tip: '4tは高さだけで判断せず、全長と予約バース番号を確認。同日に複数台入れるときは到着時刻をずらす。',
  }),
  sample({
    id: 'isetan-shinjuku', name: '伊勢丹 新宿店', area: '新宿', address: '東京都新宿区新宿3-14-1', hall: '本館・別館 パークシティ',
    height: 2.6, width: 2.1, length: 5.5, vehicle: '2tショート', hours: '催事別の指定枠。例：07:00〜09:30',
    latitude: 35.6915, longitude: 139.7040, approach: '本館の配車例では靖国通りから左折進入。手前で主催者の搬入図・当日の標識を確認。別館パークシティ行きは同じ荷捌き場に向かわない。',
    waiting: '靖国通り・歩道沿いでの待機は計画しない。早着や遅延時は催事担当へ連絡し、入り直し時刻を確認。',
    reception: '本館／別館の指定荷捌き受付で催事名と搬入先を照合。入館証の受領と業務用EV利用の指示を受ける。', permit: 'サンプル運用では事前車番共有。別館の場合はパークシティの棟番号も記載。',
    distance: 95, indoor: '指定荷捌きバース → 館ごとの業務用EV → 催事フロア。本館とパークシティでEV・台車動線が異なるため館・階を確認。',
    steps: '荷捌き場の車止め・鉄板・EV敷居に注意。長尺荷物は前室の折り返し寸法も確認。', protection: '館別の共用バックヤードと売場手前の床・壁面。',
    lift: [1.45, 2.4, 2.2, 1600, 1], docs: [['公式：本館・パークシティ周辺案内', 'https://www.mistore.jp/store/shinjuku/access.html']],
    tip: '「伊勢丹新宿」だけでは荷捌き場が特定できない。本館かパークシティか、棟と入口の案内図を前日に照合。',
  }),
  sample({
    id: 'shibuya-hikarie', name: '渋谷ヒカリエ', area: '渋谷', address: '東京都渋谷区渋谷2-21-1', hall: '9F ヒカリエホール A・B',
    height: 3.4, width: 2.5, length: 12, vehicle: '10t', hours: '申請した荷捌き場・EVの予約時間内。例：07:00〜10:00',
    latitude: 35.6589, longitude: 139.7036, approach: '宮益坂下・明治通り付近で契約区画の車両案内を確認。9Fホールの公式資料では1Fに専用搬入口あり。地下バースが指定されている場合は別経路として主催者に図面を確認。',
    waiting: '荷捌き室は館内共用。明治通り沿いに待機せず、主催者と予約枠を確認して進入。',
    reception: '指定搬入口でホールA／Bと予約枠を照合。荷捌き室・大型EVの専用枠は、事前申請した時間内で使用。', permit: '搬入出申請時に車種・車番・搬入時間・ホールを申告する想定。',
    distance: 85, indoor: '公式では1F搬入口から9Fホールへ。大型EVは公表寸法 W8.0×D3.0×H4.5 m・10,000 kg・1機。小型はW1.45×D2.4×H3.5 m・1,600 kg・2機。大型EVの有効開口は図面・担当者に確認。',
    steps: 'プラットホームと荷台の高低差あり。鉄板の要否、共用通路の敷居、ホール前の方向転換を下見。', protection: '荷捌き室から9Fホールまで、EV内・待機スペース・搬入通路を指示に従い養生。',
    elevatorSource: 'official', elevatorWidthIsOpening: false, lift: [8, 3, 4.5, 10000, 1], docs: [['公式：搬入動線', 'https://space.hikarie.jp/hall/access/'], ['公式：大型・小型EV設備表', 'https://space.hikarie.jp/hall/facility/'], ['公式：使用規則と図面', 'https://space.hikarie.jp/hall/document/']],
    tip: '公式の1Fホール搬入口と、催事が案内した地下バースの呼称を現場責任者に確認。EV枠に積み下ろし・養生の時間を含める。',
  }),
];

export const additionalVenues = entries.map(([venue]) => venue);
export const additionalTips = Object.fromEntries(entries.map(([venue, tip]) => [venue.id, [tip]]));

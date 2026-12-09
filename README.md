# 搬入ナビ

イベントスタッフ・搬入ドライバー向けの会場別搬入ガイド。Next.js App Router、TypeScript、Tailwind CSS、Lucide Reactで構成しています。

## 起動

Node.js 20.9以上で実行します。

```sh
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開きます。pnpmを使う場合は `pnpm install` と `pnpm dev` でも起動できます。

会場名・住所での検索と、エリア別の絞り込みに対応します。車高と車種を併用すると、車高が登録された上限以下で、かつ登録された最大車種以内の会場を表示します。車種区分は画面の並び順を使用します。複数のバースを持つ会場は、車高・車種の両方に一致するバースが1つ以上ある場合に一覧に表示します。実際の進入可否は車幅・全長や催事条件も確認してください。

初期データは66会場です。広域の地域タグと、検索・車高・車種に連動する該当件数を用意し、公式資料で確認できた仕様とサンプルの運用値を分けています。例えば五反田TOCの配車上限はDランプ公式値の3.3 m、TRCの10tは第二展示場、SPIRALの地下駐車場は2.3 mとして扱います。サンプルのTips・配車上限・設備値・ピンは当日の催事案内で照合してください。写真の提供元とライセンスは「写真クレジット」に記載しています。

会場詳細の「配車指示URL・車両判定」から、対象バース、実車高、車種、任意の指示メモを共有できます。URLを受け取った側でも、同じ初期データを使って判定を表示します。URLを知る人はメモを閲覧できます。端末で新規登録した会場は車両判定のみ使えます。

## 構成

| パス | 役割 |
| --- | --- |
| `src/app/` | 会場一覧、詳細、登録・編集、写真クレジット、PWAマニフェスト |
| `src/components/` | 検索・車両フィルター、アコーディオン、口コミ、編集フォーム、インストールUI |
| `src/data/mock-venues.ts` | 初期データの統合と既存3会場 |
| `src/data/additional-venues.ts` | 追加11会場の詳細・資料・サンプルTips |
| `src/data/updated-venues.ts` | 新規8会場の詳細・資料・サンプルTips |
| `src/data/backfill-venues.ts` | 未反映だった12会場の詳細・資料・サンプルTips |
| `src/data/ikebukuro-shinjuku-venues.ts` | 池袋・新宿の8会場の詳細・資料・サンプルTips |
| `src/data/major-halls.ts`、`src/data/arenas-*.ts` | 大型ホール・ホテル・主要アリーナ等の24会場 |
| `src/lib/venues.ts` | データ型、リポジトリの契約、フィルター |
| `src/lib/repository.ts` | ブラウザの保存とサンプルデータの統合 |
| `src/lib/photos.ts` | アップロード画像の整形と縮小 |
| `public/` | 写真、PDF、PWAアイコン、Service Worker |

## Googleマップ

`.env.example` を `.env.local` にコピーし、Google Cloudで Maps Embed API を有効にしたキーを `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` に設定します。キーはブラウザに公開されるため、HTTP リファラーと対象APIを制限してください。キーなしの場合は公開のiframe表示を試みます。Googleマップのナビ開始リンクはキー不要です。

## PWA

```sh
npm run build
npm run start
```

`localhost` またはHTTPSで開きます。対応ブラウザのインストール操作、またはiOS Safariの共有メニューからホーム画面に追加できます。Service Workerは本番ビルドで有効です。キャッシュ済みページと写真・資料をオフラインで参照できます。Googleマップと外部資料へのアクセスには通信が必要です。

## Supabaseへの移行

現状の登録・編集・口コミはブラウザのIndexedDBに保存します。Supabaseに移す際は、`VenueRepository` を実装するアダプターを追加し、`repository.ts` のエクスポートを差し替えます。会場と口コミをPostgres、写真をStorageに格納し、認証ユーザー単位の書き込み権限をRLSで設定します。登録時の画像データURLはStorage上のURLへ解決するようアダプターで処理します。
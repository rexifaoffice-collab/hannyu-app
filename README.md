# 搬入ナビ

イベントスタッフ・搬入ドライバー向けの会場別搬入ガイド。Next.js App Router、TypeScript、Tailwind CSS、Lucide Reactで構成しています。

## 起動

Node.js 20.9以上で実行します。

```sh
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開きます。pnpmを使う場合は `pnpm install` と `pnpm dev` でも起動できます。

会場名、エリア、住所で検索できます。車高と車種を併用すると、車高が登録された上限以下で、かつ登録された最大車種以内の会場を表示します。車種区分は画面の並び順を使用します。実際の進入可否は車幅・全長や催事条件も確認してください。

東京ビッグサイト、幕張メッセ、パシフィコ横浜の搬入ルール、座標、口コミ、PDFはデモ用です。写真は会場外観・周辺の参考資料で、提供元とライセンスは「写真クレジット」に記載しています。

## 構成

| パス | 役割 |
| --- | --- |
| `src/app/` | 会場一覧、詳細、登録・編集、写真クレジット、PWAマニフェスト |
| `src/components/` | 検索・車両フィルター、アコーディオン、口コミ、編集フォーム、インストールUI |
| `src/data/mock-venues.ts` | 会場3件とサンプル口コミ |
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
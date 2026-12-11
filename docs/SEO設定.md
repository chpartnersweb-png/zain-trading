# SEO設定

更新日：2026年12月8日

2026年12月11日追記：車両・パーツの各国への輸出をユーザー指定に基づきタイトル・説明文・本文へ反映。WhatsAppの問い合わせ先と、ご指定の野田ヤードの地図リンクを構造化データにも反映。修正後のビルド・検証・再デプロイは実施していない。

## 公開URLと対象

- 正規URL：`https://zain-trading.pages.dev/`
- 中古車の買取・販売、乗用車・トラック・商用車の購入・売却相談を案内する1ページのサイト。
- 埼玉県草加市の本社、千葉県野田市のヤード、全国からの相談対応という既存情報をもとに設定。
- 編集前の公開HTMLではcanonicalが出力されておらず、OGP画像は相対URLだったため、公開URLを設定して絶対URLに統一。

## 変更内容

### タイトルと説明文

タイトル：

> 中古車買取・販売・輸出｜草加市・野田市のゼーントレーディング合同会社

説明文：

> 埼玉県草加市のゼーントレーディング合同会社。中古車の買取・販売、トラック・商用車の購入・売却を全国対応。車両やパーツを世界各国へ輸出しています。新田駅徒歩6分の本社と千葉県野田市のヤード。LINE・WhatsApp・電話で気軽にご相談ください。

- ページ本文の短い説明とサービスの見出しにも、実際の事業内容・地域が分かる文言を反映。
- ヒーローの大見出しは保持。
- 未確認の取扱品目・料金・買取実績・評価などは追加していない。

### 正規URLとSNS

- `astro.config.mjs` の `site` に公開URLを設定。
- canonical・og:urlをトップページの正規URLに統一。クエリ文字列やページ内アンカーは含めない。
- OGP画像を `https://zain-trading.pages.dev/ogp.png` に設定。
- 既存OGP画像の寸法（1744×901px）・画像形式・代替テキストを指定。
- X向けのタイトル・説明文・画像情報を追加。
- 公開URLの変更時は `astro.config.mjs` の `site` を更新する。

### 構造化データ

`src/lib/seo.ts` にJSON-LDを集約。

- `AutoDealer`：会社名、正式名称、英語表記、URL、実写の事務所画像、ロゴ、電話、住所、営業時間、全国対応、問い合わせ先、SNS。
- `Place`：野田ヤードの名称・住所・地図。
- `WebSite`：サイト名、URL、言語、運営会社。
- `WebPage`：ページ名、説明文、サイト・会社・ヤードとの関連。
- `ImageObject`：提供済みの会社ロゴと実写写真を使用。

住所・営業時間・連絡先は `src/data/site.ts` を参照し、画面上の会社情報と整合させる。本社の番地やヤードの郵便番号・緯度経度など、未提供の情報は補完していない。レビュー・星評価・在庫商品・販売価格などの架空データも追加していない。

### クロール用ファイル

Astroの静的エンドポイントを使用し、ビルド時に次のファイルを出力する実装。

| ファイル | ソース | 内容 |
| --- | --- | --- |
| `/robots.txt` | `src/pages/robots.txt.ts` | クロールを許可し、サイトマップの絶対URLを記載 |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | 実在するインデックス対象ページ（現在はトップページのみ）を記載 |

- 本文のページ内アンカーは独立したページとして登録しない。
- 404ページはサイトマップに含めない。
- 根拠のない更新日を出さないため `lastmod` は指定していない。
- ページを追加したときは `src/pages/sitemap.xml.ts` の `indexablePaths` に正規パスを追加する。
- トップページには `index, follow, max-image-preview:large` を指定。

### 404

`src/pages/404.astro` を追加。Cloudflare Pagesが存在しないURLにもトップページを返すフォールバックを避けるためのもの。404ページには `noindex, follow` を指定し、トップページへのリンクを設ける。

## 変更を公開へ反映する際の作業

この作業ではソースを編集したのみ。再ビルド・再デプロイ後に変更が公開サイトへ反映される。

- ユーザーがビルドと公開反映を行う。
- 所有者がGoogle Search Consoleで公開URLのプロパティを登録・確認する。
- Search Consoleから `https://zain-trading.pages.dev/sitemap.xml` を送信する。
- 必要に応じてトップページのURL検査からインデックス登録をリクエストする。
- 公開後にcanonical、OGP、構造化データ、robots.txt、sitemap.xml、存在しないURLの404応答を確認する。

Search Consoleへの登録・送信、所有者確認、デプロイは実施していない。検索結果のタイトル・説明文は検索エンジン側で書き換えられる場合があり、掲載順位やインデックス登録は保証しない。

## 確認の実施範囲

- 編集前に公開トップページのHTMLと既存ソースを読み取り、既存OGP画像の内容と寸法を確認。
- ユーザーの「実装後の確認は自分で行うので不要です」という指定を引き継ぎ、編集後のビルド・テスト・ブラウザーでの表示確認・リンク確認・構造化データ検証・公開サイトへの反映確認は実施していない。

## 参照資料

- [Astro：site設定](https://docs.astro.build/en/reference/configuration-reference/#site)
- [Astro：静的エンドポイント](https://docs.astro.build/en/guides/endpoints/)
- [Google：ローカルビジネスの構造化データ](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Google：サイトマップの作成と送信](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Cloudflare Pages：404とSPAフォールバック](https://developers.cloudflare.com/pages/configuration/serving-pages/)

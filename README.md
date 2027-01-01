# pandam-dev

https://pandam.dev に置く自己紹介ページ

## 始め方

[mise](https://mise.jdx.dev/) を入れて[シェルで有効にして](https://mise.jdx.dev/getting-started.html#activate-mise)から、リポジトリの最上位で実行する

```sh
$ mise trust
$ mise install
$ pnpm install
$ lefthook install # コミットと push の前に検査を流す
$ pnpm dev         # http://localhost:4321 保存するとブラウザが自動で更新される
$ pnpm preview     # http://localhost:8787 ビルドして本番と同じ形で配信する
```

CI と同じ検査は手元でも流せる

```sh
$ pnpm fmt         # 整形する（検査だけなら pnpm fmt:check）
$ pnpm lint
$ pnpm build       # 型の検査（pnpm typecheck）を通ってからビルドする
$ pnpm e2e         # ビルドしたものをブラウザで確かめる
```

スマホの実機で見るときは `pnpm dev --host` で起動し、同じ Wi-Fi のスマホで、表示された Network の URL を開く

## どこを直すか

| 変えたいもの | 場所 |
| --- | --- |
| 文言・リンク | `src/data/profile.ts`<br>足す・消す・並べ替えるは配列の行を動かすだけ |
| かたまりの順番 | `src/pages/index.astro` の部品の行を入れ替える |
| 色・余白 | `src/styles/global.css` の先頭<br>色は上がライト、下の `@media` がダーク |
| 写真 | `src/assets/icon.jpeg` を差し替える<br>縮小はビルドがする |
| リンクのアイコン | `src/data/profile.ts` の `icon` で選ぶ<br>増やすときは `src/assets/icons/` に SVG を置き、`src/data/icons.ts` に足す<br>SVG は単色で `id` の無いものにし、色は直書きせず `currentColor` にする |
| 主催のロゴ | `src/assets/logos/` に正方形の画像を置き、`src/data/profile.ts` で読み込んで `logo` に渡す |
| favicon | `public/favicon.ico`<br>写真を替えても変わらないので、別に差し替える |
| 404 の文言 | `src/pages/404.astro` |

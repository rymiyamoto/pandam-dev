# pandam-dev

https://pandam.dev に置く自己紹介ページ

## 始め方

[mise](https://mise.jdx.dev/) を入れて[シェルで有効にして](https://mise.jdx.dev/getting-started.html#activate-mise)から実行する

```sh
$ mise trust
$ mise install
$ pnpm install
$ lefthook install # コミットと push の前に検査を流す
$ pnpm dev         # スマホの実機で見るときは --host を付ける
```

## 直すとき

- 文言とリンクは `src/data/profile.ts`、並び順は `src/pages/index.astro`
- アイコンを足すときは `src/assets/icons/` に単色の SVG を置き、`src/data/icons.ts` に足す<br>
  色は `currentColor` にする（直書きするとダークで見えなくなる）
- 写真を替えても `public/favicon.ico` は変わらないので、別に差し替える

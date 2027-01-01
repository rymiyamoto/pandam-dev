export type Link = {
  label: string;
  href: string;
  /** ラベルの右に小さく出す。無くてもよい */
  note?: string;
};

export const profile = {
  name: "パンダム",
  id: "rymiyamoto",
  /** 1 要素が 1 行 */
  lead: ["Go がメインウエポンの Web エンジニア。", "最近はフロントエンドも多めです。"],
  /** 検索結果や、SNS に貼ったときのカードに出る */
  description: "パンダム（rymiyamoto）の自己紹介ページ",
};

export const buttons: Link[] = [
  { label: "X", note: "@rymiyamoto129", href: "https://twitter.com/rymiyamoto129" },
  { label: "GitHub", note: "rymiyamoto", href: "https://github.com/rymiyamoto" },
];

export const writings: { title: string; links: Link[] } = {
  title: "書いているもの",
  links: [{ label: "ブログ", href: "https://blog.pandam.dev" }],
};

export const hobbies: { title: string; items: string[] } = {
  title: "仕事以外では",
  items: [
    "バイク（SR400）でぶらっと放浪します",
    "その延長でキャンプや弾丸旅行にも行きます",
    "平成のインターネットに囚われたオタクです",
  ],
};

export const more: Link[] = [{ label: "もっと詳しく", href: "https://blog.pandam.dev/about" }];

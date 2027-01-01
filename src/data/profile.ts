import type { ImageMetadata } from "astro";
import tamachiGo from "../assets/logos/tamachi-go.png";
import techkadan from "../assets/logos/techkadan.png";
import type { IconName } from "./icons";

export type Link = {
  label: string;
  href: string;
  /** 無ければラベルだけのタイルになる */
  icon?: IconName;
};

export type Community = {
  name: string;
  description: string;
  href: string;
  /** 正方形の画像。無ければ文字だけになる */
  logo?: ImageMetadata;
};

type Tagline = {
  /** 空なら出さない */
  text: string;
  /** 無ければただの文字になる */
  href?: string;
};

const tagline: Tagline = {
  text: "鉄火は実家🍶",
  href: "https://tabelog.com/tokyo/A1314/A131402/13123414/",
};

export const profile = {
  tagline,
  name: "パンダム",
  id: "rymiyamoto",
  /** 1 要素が 1 行 */
  lead: ["Go がメインウエポンの Web エンジニア", "最近はフロントエンドも多めです"],
  /** 検索結果や、SNS に貼ったときのカードに出る */
  description: "パンダム（rymiyamoto）の自己紹介ページ",
};

export const links: Link[] = [
  { label: "X", href: "https://x.com/rymiyamoto129", icon: "x" },
  { label: "ブログ", href: "https://blog.pandam.dev", icon: "blog" },
  { label: "GitHub", href: "https://github.com/rymiyamoto", icon: "github" },
];

export const communities: { title: string; items: Community[] } = {
  title: "主催の一人としてやってるもの",
  items: [
    {
      name: "tamachi.go",
      description: "田町駅から半径約20kmのGoコミュニティ",
      href: "https://tamachi-go.connpass.com",
      logo: tamachiGo,
    },
    {
      name: "tech火団",
      description: "Webの技術やキャリアを語り、合同誌をつくるサークル",
      href: "https://github.com/techkadan",
      logo: techkadan,
    },
  ],
};

export const hobbies: { title: string; items: string[] } = {
  title: "仕事以外では",
  items: [
    "バイク（SR400）でぶらっと放浪します",
    "その延長でキャンプや弾丸旅行にも行きます",
    "平成のインターネットに囚われたオタクです",
  ],
};

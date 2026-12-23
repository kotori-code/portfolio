// サイト全体で使うプロフィール。名前や連絡先を変えるときはここだけ直す。

export const profile = {
  name: "kotori-code",
  // 検索エンジンに伝える正式な URL（公開先が 2 つあるため、こちらに統一する）
  siteUrl: "https://kotori-code-portfolio.vercel.app",
  // 文の途中で改行されないよう、区切りごとに配列にしている（画面では区切りの位置でだけ折り返す）
  lead: ["「ちょっと困った」を", "解決します。"],
  description: [
    "中小企業や小さなお店向けに、",
    "LINE と Google スプレッドシートなど",
    "今使っている道具をつなぎ、",
    "問い合わせ・予約・手作業を減らす仕組みを、",
    "提案から運用マニュアルまで",
    "一貫して制作しています。",
  ],
  githubUrl: "https://github.com/kotori-code",
  xUrl: "https://x.com/kotori_code",
  instagramUrl: "https://www.instagram.com/kotori_code.se/",
};

// デジタル名刺（/card）。紙の名刺の QR コードと NFC カードから開くページ
export const card = {
  // フルネームとふりがな。"" の間は、名前の代わりに kotori-code を出す
  // 例: fullName: "山田 太郎", fullNameKana: "やまだ たろう"
  fullName: "高橋　琴美",
  fullNameKana: "たかはし　ことみ",
  title: "アプリ・システム開発",
  tagline: ["毎日の手間を、", "ボタン１つで簡単に。"],
  // 名刺から一番押してほしいボタン（LINE の友だち追加）
  lineUrl: "https://lin.ee/RfUr8Mz",
  email: "kotoricode@gmail.com",
  // メールのボタンを押したときに、件名に最初から入れておく文
  emailSubject: "名刺を見てご連絡しました",
  // 名刺ページに出す作品（works.ts の slug）。並べた順に出る
  workSlugs: ["line-bot-salon", "kintone-photo-studio", "ec-cs-chatbot"],
};

export type Contact = {
  label: string;
  description: string;
  emoji: string;
  /** 空のあいだはボタンを表示しない。URL を入れると表示される */
  href: string;
  /** 目立たせる（直接の相談窓口） */
  primary?: boolean;
};

// お問い合わせ先。href に URL を入れたものだけがサイトに表示される。
export const contacts: Contact[] = [
  {
    label: "お問い合わせフォーム",
    description: "内容がまとまっていなくても大丈夫です。",
    emoji: "✉️",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSca-yni8eHNVeBCeuFlTxHOAZOztxzHarlqHU_nsmfOiMJJYA/viewform?usp=dialog",
    primary: true,
  },
  {
    label: "LINE で相談",
    description: "友だち追加して、気軽にメッセージを送ってください。",
    emoji: "💬",
    href: "https://lin.ee/to10adb",
    primary: true,
  },
  {
    label: "クラウドワークス",
    description: "クラウドワークス経由でのご依頼",
    emoji: "🛒",
    href: "https://crowdworks.jp/public/employees/6427548",
  },
  {
    label: "ランサーズ",
    description: "ランサーズ経由でのご依頼",
    emoji: "🛒",
    href: "https://www.lancers.jp/profile/hasshi-taka23",
  },
  {
    label: "ココナラ",
    description: "ココナラ経由でのご依頼",
    emoji: "🛒",
    href: "https://coconala.com/users/6445163",
  },
];

export const strengths = [
  {
    emoji: "💬",
    title: "LINE × スプレッドシートが得意",
    body: "自動返信・ボタンメニュー・通知・グループへの定期配信まで。お客さまは LINE から、回答や記録の管理は Google スプレッドシートで。いつもの道具のまま使える仕組みを作ります。",
  },
  {
    emoji: "💴",
    title: "続けやすい費用",
    body: "無料プランや月額 0 円の構成を中心に、中小企業や小さなお店でも負担なく続けられる形を提案します。",
  },
  {
    emoji: "📄",
    title: "提案から運用まで",
    body: "提案書・見積もり・要件定義から、専門用語を使わない運用マニュアルまで。納品後に困らない形でお渡しします。",
  },
  {
    emoji: "⚡",
    title: "AI を活用して速く",
    body: "Claude Code などの AI を活用し、短い期間で形にします。設計・テスト・説明資料は自分で確認しています。",
  },
];

// できること。実績がなくても対応できるものも含む（作品として載せているものとは分けて考える）
export const services = [
  {
    emoji: "📱",
    title: "Web アプリ",
    items: [
      "予約・顧客管理・在庫管理・家族や仲間との共有など、小さな Web アプリの新規開発",
      "スマホで使いやすい画面づくり（ホーム画面に追加してアプリのように使える形にも対応）",
      "ログイン・会員機能、データの管理画面",
      "今あるアプリの改修・機能追加・不具合の修正",
    ],
  },
  {
    emoji: "💬",
    title: "LINE 連携",
    items: [
      "LINE 公式アカウントの自動返信・リッチメニュー",
      "LINE への通知・定期配信",
      "LINE ログイン（LINE のアカウントでサイトに入れる仕組み）",
    ],
  },
  {
    emoji: "📊",
    title: "Google ツール・外部サービスとの連携",
    items: [
      "Google スプレッドシート・フォーム・カレンダーと連携した、更新しやすい仕組み",
      "Google Apps Script を使った、手作業の自動化",
      "kintone のカスタマイズ（画面へのボタン追加・Google カレンダーや AI との連携）",
      "天気・地図など、外部サービスのデータを取り込む機能",
      "AI（Claude・ChatGPT など）を組み込んだ機能",
    ],
  },
  {
    emoji: "🌐",
    title: "ホームページ・公開",
    items: [
      "お店や個人のホームページ・紹介ページの制作",
      "公開の設定・独自ドメインの設定",
    ],
  },
  {
    emoji: "📄",
    title: "資料・サポート",
    items: [
      "提案書・見積もり・要件定義",
      "専門用語を使わない運用マニュアルの作成",
    ],
  },
];

// 相談から納品までの流れ。料金の目安や返信期限など、未確認の約束は書かない。
export const processSteps = [
  {
    title: "無料相談",
    body: "相談は無料です。全国オンラインで対応しています。「こんなことはできる？」という段階でも大丈夫です。",
  },
  {
    title: "ヒアリング",
    body: "今のやり方、困っていること、すでに使っている道具を伺います。無理に新しい仕組みを増やすのではなく、今の流れに合う形を考えます。",
  },
  {
    title: "提案・お見積もり",
    body: "進め方と費用は、内容によりお見積もりします。まずは小さく始めて、様子を見ながら広げる形もご提案できます。",
  },
  {
    title: "制作",
    body: "画面や文面を確認していただきながら制作します。LINE や Google スプレッドシートなど、今使っている道具とのつながり方も一緒に確認します。",
  },
  {
    title: "確認・テスト",
    body: "実際の使い方に沿って確認し、直すところがあれば調整します。答えられない問い合わせをどう扱うかなど、運用時の動きも確かめます。",
  },
  {
    title: "納品・運用サポート",
    body: "専門用語を使わない運用マニュアルと一緒にお渡しします。その後の保守や追加のご希望は、内容に応じてご相談いただけます。",
  },
];

// 料金目安。表示は税別。内容により変動するため、最終的には無料相談のうえでお見積もりする。
export const pricingPlans = [
  {
    title: "小さな自動化",
    price: "5万円〜（税別）",
    body: "スプレッドシートの集計、フォーム回答の通知、定期リマインドなど。",
  },
  {
    title: "LINE × スプレッドシート業務改善",
    price: "15万円〜（税別）",
    body: "LINE 自動返信、予約・問い合わせ台帳、担当者への通知、運用マニュアル。",
  },
  {
    title: "AI・複数サービス連携",
    price: "30万円〜（税別）",
    body: "AI による一次返信、社内文書検索、EC・不動産の問い合わせ集約、kintone 連携など。",
  },
  {
    title: "保守サポート（任意）",
    price: "月額1万円〜（税別）",
    body: "必要な場合だけ選べる任意のサポートです。",
  },
];

export const pricingNote =
  "料金は内容、連携先、データ量により変動します。LINE や AI など外部サービスの利用料は別途必要です。まずは無料相談で、必要な範囲とお見積もりをご提案します。";

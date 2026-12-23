import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { KotoriIcon } from "@/components/KotoriIcon";
import { Reveal } from "@/components/Reveal";
import { card, contacts, profile } from "@/data/profile";
import { getWork, type Work } from "@/data/works";

// デジタル名刺。紙の名刺の QR コードと NFC カードから開く（スマホで見る前提）
// URL（/card）は印刷物に入るので変えない

export const metadata: Metadata = {
  title: "デジタル名刺",
  description: `${card.title}｜${card.tagline.join("")}`,
  alternates: { canonical: "/card" },
  // 名刺を受け取った人だけが開くページなので、検索結果には出さない（フルネームを載せるため）
  robots: { index: false, follow: false },
};

// スマホのブラウザの上の帯も、ページの背景（globals.css の .card-page）と同じ色にする
export const viewport: Viewport = { themeColor: "#0a1128" };

// フルネームが入っていればフルネームを大きく出し、kotori-code は屋号として小さく出す
const hasFullName = card.fullName !== "";

const mailUrl = `mailto:${card.email}?subject=${encodeURIComponent(card.emailSubject)}`;
const formUrl = contacts.find((contact) => contact.label === "お問い合わせフォーム")?.href ?? "";
const cardWorks = card.workSlugs
  .map((slug) => getWork(slug))
  .filter((work): work is Work => work !== undefined);

// 上から何番目に出すか（0 はヘッダー。間隔は globals.css の .fade-in）
const order = (n: number) => ({ "--order": n }) as CSSProperties;

export default function CardPage() {
  return (
    // 鳥が画面の外から飛んでくるので、横にはみ出した分は隠す（横スクロールを出さない）
    <div className="card-page hero-tech relative overflow-x-clip">
    <span className="hero-node" style={{ top: "12%", left: "8%" }} aria-hidden />
    <span className="hero-node" style={{ top: "22%", right: "10%", animationDelay: "1.4s" }} aria-hidden />
    <span className="hero-node" style={{ top: "58%", left: "6%", animationDelay: "2.6s" }} aria-hidden />
    <main className="relative z-10 mx-auto max-w-md px-5 pb-16">
      {/* 1 画面目: 名前から「メールを送る」までを、鳥が着地したあとに上から順に出す */}
      <section className="flex min-h-[calc(100svh-3.5rem)] flex-col">
        <div className="flex flex-1 flex-col justify-center py-8">
          <div className="text-center">
            {/* 鳥: 左から羽ばたきながら飛んできて着地する */}
            <div className="bird-fly-in">
              <KotoriIcon className="mx-auto h-24 w-24" wingClassName="bird-wing" />
            </div>
            <div className="fade-in mt-4" style={order(1)}>
              {hasFullName && card.fullNameKana !== "" && (
                <p className="text-xs tracking-widest text-muted">{card.fullNameKana}</p>
              )}
              <h1 className="hero-gradient-text text-2xl font-bold tracking-tight">
                {hasFullName ? card.fullName : profile.name}
              </h1>
            </div>
            <p
              className="fade-in mt-1 text-sm font-medium text-primary-dark"
              style={order(2)}
            >
              {hasFullName ? `${profile.name}｜${card.title}` : card.title}
            </p>
            <p className="fade-in mt-4 text-lg font-bold leading-snug" style={order(3)}>
              {card.tagline.map((phrase) => (
                <span key={phrase} className="inline-block">
                  {phrase}
                </span>
              ))}
            </p>
          </div>

          {/* その場で押してもらうボタン。LINE の友だち追加を一番目立たせる（LINE の緑のまま） */}
          <div className="mt-8 space-y-3">
            <div className="fade-in" style={order(4)}>
              <a
                href={card.lineUrl}
                className="flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-[#06c755] px-6 py-5 text-lg font-bold text-white shadow-md transition hover:bg-[#05a847] active:scale-[0.98]"
              >
                <LineMark />
                LINE で友だち追加
              </a>
              <p className="mt-3 text-center text-xs text-muted">
                押すと LINE が開きます。「追加」を押して完了です
              </p>
            </div>
            <div className="fade-in" style={order(5)}>
              <a
                href={mailUrl}
                className="flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-(--soft) px-6 py-4 font-bold text-ink transition hover:bg-surface active:scale-[0.98]"
              >
                <MailIcon />
                メールを送る
              </a>
            </div>
          </div>
        </div>

        {/* 下にも続きがあることを知らせる */}
        <p
          className="fade-in pb-4 text-center text-xs text-muted"
          style={order(6)}
          aria-hidden
        >
          実績の一例を見る
          <span className="hint-bounce mt-1 block text-base">↓</span>
        </p>
      </section>

      {/* 2 画面目から: スクロールして画面に入ったら出す */}
      <Reveal className="mt-6">
        <Link
          href="/"
          className="flex min-h-14 items-center justify-center rounded-2xl bg-primary px-6 py-4 font-bold text-white transition hover:opacity-90 active:scale-[0.98]"
        >
          ポートフォリオを見る
        </Link>
      </Reveal>

      {/* 実績 */}
      {cardWorks.length > 0 && (
        <section className="mt-12">
          <Reveal>
            <h2 className="text-center text-sm font-bold tracking-widest text-muted">実績の一例</h2>
          </Reveal>
          <ul className="mt-4 space-y-3">
            {cardWorks.map((work, index) => (
              <li key={work.slug}>
                <Reveal delay={index * 120}>
                  <WorkRow work={work} />
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* そのほかの連絡先 */}
      <Reveal className="mt-12 text-center text-sm">
        {formUrl !== "" && (
          <a
            href={formUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary-dark underline underline-offset-4"
          >
            お問い合わせフォーム
          </a>
        )}
        <div className="mt-5 flex justify-center gap-4">
          <a
            href={profile.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-accent active:scale-95"
          >
            <XIcon />
          </a>
          <a
            href={profile.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:border-accent active:scale-95"
          >
            <InstagramIcon />
          </a>
        </div>
      </Reveal>
    </main>
    </div>
  );
}

// 作品の 1 行（小さな画像＋名前＋一言）。押すと作品ページへ
function WorkRow({ work }: { work: Work }) {
  const first = work.screenshots[0];
  // 横長の画像（リッチメニューなど）は切り取らずに全体を見せる
  const isWide = first !== undefined && first.width > first.height * 1.5;
  return (
    <Link
      href={`/works/${work.slug}`}
      className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-3 transition hover:border-accent"
    >
      <div
        className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl"
        style={{ background: `linear-gradient(135deg, ${work.cover.from}, ${work.cover.to})` }}
      >
        {first ? (
          <Image
            src={first.src}
            alt={first.alt}
            fill
            sizes="64px"
            className={isWide ? "object-contain p-1" : "object-cover object-top"}
          />
        ) : (
          <span aria-hidden className="absolute inset-0 flex items-center justify-center text-3xl">
            {work.cover.emoji}
          </span>
        )}
      </div>
      <div className="min-w-0">
        <p className="font-bold leading-snug">{work.title}</p>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{work.catchphrase}</p>
      </div>
    </Link>
  );
}

// LINE ボタンの吹き出しの印（ロゴの画像は使わず、白い吹き出しだけを描く）
function LineMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
      <path
        d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5s5.9-3.5 8-5.9C21.4 14.3 22 12.7 22 11c0-4.4-4.5-8-10-8Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

// メールの封筒（紙の名刺と同じ、線だけの絵）
function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7.5 8.5 6 8.5-6" />
    </svg>
  );
}

// X のマーク（黒 1 色）
function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

// Instagram のマーク（線だけで描いた 1 色）
function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

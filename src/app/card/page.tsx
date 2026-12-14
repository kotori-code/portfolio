import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { KotoriIcon } from "@/components/KotoriIcon";
import { card, contacts, profile } from "@/data/profile";
import { getWork, type Work } from "@/data/works";

// デジタル名刺。紙の名刺の QR コードと NFC カードから開く（スマホで見る前提）
// URL（/card）は印刷物に入るので変えない

export const metadata: Metadata = {
  title: "デジタル名刺",
  description: `${card.title}｜${card.tagline.join("")}`,
  alternates: { canonical: "/card" },
};

const lineUrl = contacts.find((contact) => contact.label === "LINE で相談")?.href ?? "";
const formUrl = contacts.find((contact) => contact.label === "お問い合わせフォーム")?.href ?? "";
const cardWorks = card.workSlugs
  .map((slug) => getWork(slug))
  .filter((work): work is Work => work !== undefined);

export default function CardPage() {
  return (
    <main className="mx-auto max-w-md px-5 pb-16 pt-10">
      {/* 名前・肩書き */}
      <section className="text-center">
        <KotoriIcon className="mx-auto h-24 w-24" />
        <h1 className="mt-4 text-2xl font-bold tracking-tight">{profile.name}</h1>
        <p className="mt-1 text-sm font-medium text-primary-dark">{card.title}</p>
        <p className="mt-4 text-lg font-bold leading-snug">
          {card.tagline.map((phrase) => (
            <span key={phrase} className="inline-block">
              {phrase}
            </span>
          ))}
        </p>
      </section>

      {/* その場で押してもらうボタン */}
      <section className="mt-8 space-y-3">
        {lineUrl !== "" && (
          <a
            href={lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-full bg-primary py-4 text-center font-bold text-white shadow-sm transition hover:bg-primary-dark"
          >
            LINE で友だち追加
          </a>
        )}
        <Link
          href="/"
          className="block rounded-full border border-line bg-surface py-4 text-center font-bold transition hover:border-accent"
        >
          ポートフォリオを見る
        </Link>
      </section>

      {/* 実績 */}
      {cardWorks.length > 0 && (
        <section className="mt-12">
          <h2 className="text-center text-sm font-bold tracking-widest text-muted">実績</h2>
          <ul className="mt-4 space-y-3">
            {cardWorks.map((work) => (
              <li key={work.slug}>
                <WorkRow work={work} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* そのほかの連絡先 */}
      <section className="mt-12 text-center text-sm">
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
        <div className="mt-4 flex justify-center gap-6 text-muted">
          <a href={profile.xUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            X
          </a>
          <a
            href={profile.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink"
          >
            Instagram
          </a>
        </div>
      </section>
    </main>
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

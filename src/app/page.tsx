import type { CSSProperties } from "react";
import { AutomationDemo } from "@/components/AutomationDemo";
import { HeroVisual } from "@/components/HeroVisual";
import { Reveal } from "@/components/Reveal";
import { WorkCard } from "@/components/WorkCard";
import {
  contacts,
  pricingNote,
  pricingPlans,
  processSteps,
  profile,
  services,
  strengths,
} from "@/data/profile";
import { works } from "@/data/works";

// URL が入っている連絡先だけを表示する
const availableContacts = contacts.filter((contact) => contact.href !== "");
const directContacts = availableContacts.filter((contact) => contact.primary);
const platformContacts = availableContacts.filter((contact) => !contact.primary);

// 区切りごとに折り返す（日本語が文の途中で改行されるのを防ぐ）
function Phrases({ phrases }: { phrases: string[] }) {
  return phrases.map((phrase) => (
    <span key={phrase} className="inline-block">
      {phrase}
    </span>
  ));
}

// 開いたときに上から何番目に出すか（間隔は globals.css の .fade-in）
const order = (n: number) => ({ "--order": n }) as CSSProperties;

// 横に並んだものを、左から少しずつずらして出す（ミリ秒）
const stagger = (index: number, columns: number) => (index % columns) * 120;

// 業務改善の代表作を前に出す。ここにない作品は家族・個人向けとして後半にまとめる。
const businessWorkSlugs = [
  "line-bot-salon",
  "realestate-inquiry",
  "ec-cs-chatbot",
  "doc-search-ai",
  "kintone-photo-studio",
  "blog-autopost",
  "knowledge-search-ai",
  "sales-dashboard",
  "buyma-stock-check",
];
const businessWorks = businessWorkSlugs.flatMap((slug) => {
  const work = works.find((item) => item.slug === slug);
  return work ? [work] : [];
});
const personalWorks = works.filter((work) => !businessWorkSlugs.includes(work.slug));

// ヒーロー下部を流れる、よく使う道具の一覧（マーキー表示）
const techStack = [
  "LINE Messaging API",
  "Google Sheets",
  "Google Apps Script",
  "Google Calendar",
  "kintone",
  "Slack",
  "AI / ChatGPT・Claude",
  "Next.js",
  "Web アプリ",
  "自動通知・定期配信",
];

export default function Home() {
  return (
    // 鳥が画面の外から飛んでくるので、横にはみ出した分は隠す（横スクロールを出さない）
    <main className="home-page overflow-x-clip">
      {/* はじめに（近未来7割・遊び心3割のヒーロー） */}
      <section className="hero-tech relative overflow-hidden text-white">
        <span className="hero-node left-[8%] top-[18%]" aria-hidden />
        <span className="hero-node right-[12%] top-[12%]" style={{ animationDelay: "1.2s" }} aria-hidden />
        <span className="hero-node bottom-[26%] left-[46%]" style={{ animationDelay: "2.1s" }} aria-hidden />
        <div className="relative mx-auto max-w-5xl px-5 pb-14 pt-16 sm:pt-24">
          <div className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="hero-kicker fade-in" style={order(0)}>
                LINE × GOOGLE SHEETS AUTOMATION
              </p>
              <h1
                className="fade-in mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl"
                style={order(0)}
              >
                <span className="inline-block">{profile.lead[0]}</span>
                <span className="hero-gradient-text inline-block">{profile.lead[1]}</span>
              </h1>
              <p className="fade-in mt-6 max-w-2xl leading-relaxed text-white/75" style={order(1)}>
                <Phrases phrases={profile.description} />
              </p>
              <div className="fade-in mt-8 flex flex-wrap gap-3" style={order(2)}>
                <a href="#works" className="cta-glow">
                  作品を見る
                </a>
                <a href="#contact" className="cta-glass">
                  無料相談・連絡先
                </a>
              </div>
              <p className="fade-in mt-4 flex items-center gap-2 text-sm text-white/65" style={order(3)}>
                <span className="demo-live-dot" aria-hidden />
                相談は無料です。全国オンラインで対応しています。
              </p>
            </div>
            <HeroVisual />
          </div>

          <div className="mt-14">
            <AutomationDemo />
          </div>
        </div>

        {/* よく使う道具のマーキー */}
        <div className="tech-marquee" aria-hidden>
          <div className="tech-marquee-track">
            {[0, 1].map((copy) => (
              <span key={copy} className="tech-marquee-group">
                {techStack.map((item) => (
                  <span key={`${copy}-${item}`} className="tech-marquee-item">
                    {item}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 強み */}
      <section className="mx-auto max-w-5xl px-5 py-20">
        <div className="grid gap-4 sm:grid-cols-2">
          {strengths.map((item, i) => (
            <Reveal
              key={item.title}
              delay={stagger(i, 2)}
              className="tech-card rounded-2xl border border-line bg-surface p-6"
            >
              <p className="text-2xl" aria-hidden>
                {item.emoji}
              </p>
              <h2 className="mt-2 font-bold">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* できること */}
      <section id="services" className="mx-auto max-w-5xl scroll-mt-16 px-5 py-20">
        <Reveal><h2 className="section-title text-2xl font-bold sm:text-3xl">できること</h2></Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {services.map((group, i) => (
            <Reveal
              key={group.title}
              delay={stagger(i, 2)}
              className="tech-card rounded-2xl border border-line bg-surface p-6"
            >
              <h3 className="font-bold">
                <span aria-hidden>{group.emoji}</span> {group.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed">
                    <span className="text-primary" aria-hidden>
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 作品 */}
      <section id="works" className="scroll-mt-16 border-y border-line bg-surface/60 py-20">
        <div className="mx-auto max-w-5xl px-5">
          <Reveal><h2 className="section-title text-2xl font-bold sm:text-3xl">作品</h2></Reveal>
          <p className="mt-2 leading-relaxed text-muted">
            業務改善の作品は、練習・提案用に制作したサンプルです。実在のお客様の導入事例ではありません。画面の写真もサンプルのデータです。
          </p>

          <h3 className="mt-10 text-xl font-bold">業務改善の作品</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            問い合わせ・予約・社内文書など、中小企業や小さなお店の手作業を減らすための仕組みです。
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {businessWorks.map((work, i) => (
              <Reveal key={work.slug} delay={stagger(i, 3)} className="grid">
                <WorkCard work={work} priority={i < 3} />
              </Reveal>
            ))}
          </div>

          <h3 className="mt-14 text-xl font-bold">家族・個人向けの作品</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            毎日の暮らしの中で使う、家族や個人向けの小さな Web アプリです。
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {personalWorks.map((work, i) => (
              <Reveal key={work.slug} delay={stagger(i, 3)} className="grid">
                <WorkCard work={work} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 料金目安 */}
      <section id="pricing" className="mx-auto max-w-5xl scroll-mt-16 px-5 py-20">
        <Reveal><h2 className="section-title text-2xl font-bold sm:text-3xl">料金目安</h2></Reveal>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">
          まずは小さく始めて、様子を見ながら広げる形もご提案できます。表示は税別です。
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {pricingPlans.map((plan, i) => (
            <Reveal
              key={plan.title}
              delay={stagger(i, 2)}
              className={`tech-card relative rounded-2xl border bg-surface p-6 ${
                i === 1 ? "pricing-featured border-primary/50" : "border-line"
              }`}
            >
              {i === 1 && <span className="pricing-badge">主力プラン</span>}
              <h3 className={`font-bold ${i === 1 ? "pr-24" : ""}`}>{plan.title}</h3>
              <p className="mt-3 text-2xl font-bold text-primary-dark">{plan.price}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{plan.body}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted">{pricingNote}</p>
      </section>

      {/* 相談から納品までの流れ */}
      <section id="process" className="mx-auto max-w-5xl scroll-mt-16 px-5 pb-20 pt-4">
        <Reveal><h2 className="section-title text-2xl font-bold sm:text-3xl">相談から納品までの流れ</h2></Reveal>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">
          相談は無料です。全国オンラインで対応しています。料金は内容によりお見積もりします。まずは小さく始めて、様子を見ながら広げる形もご提案できます。
        </p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, i) => (
            <Reveal
              key={step.title}
              delay={stagger(i, 3)}
              className="tech-card rounded-2xl border border-line bg-surface p-6"
            >
              <p className="step-number" aria-hidden>
                {i + 1}
              </p>
              <h3 className="mt-2 font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* 連絡先 */}
      <section id="contact" className="scroll-mt-16 bg-ink py-20 text-white">
        <div className="mx-auto max-w-5xl px-5 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">ご相談・お問い合わせ</h2>
          <p className="mt-4 text-white/70">相談は無料です。全国オンラインで対応しています。「こんなことはできる？」という段階でも、お気軽にどうぞ。</p>

          {directContacts.length > 0 && (
            <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
              {directContacts.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card rounded-2xl bg-white p-6 text-left text-ink"
                >
                  <p className="text-2xl" aria-hidden>
                    {contact.emoji}
                  </p>
                  <p className="mt-2 text-lg font-bold">{contact.label} →</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{contact.description}</p>
                </a>
              ))}
            </div>
          )}

          {platformContacts.length > 0 && (
            <>
              <p className="mt-10 text-sm text-white/70">お仕事サービスからのご依頼も受け付けています</p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                {platformContacts.map((contact) => (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-medium transition hover:bg-white/10"
                  >
                    {contact.label}
                  </a>
                ))}
              </div>
            </>
          )}

          {directContacts.length === 0 && platformContacts.length === 0 && (
            <p className="mt-8 text-white/70">連絡先は準備中です。</p>
          )}
        </div>
      </section>
    </main>
  );
}

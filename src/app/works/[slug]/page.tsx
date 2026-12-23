import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WorkCover } from "@/components/WorkCover";
import { getWork, works, type Screenshot } from "@/data/works";

// 作品ページはビルド時にすべて作る。一覧にない URL はページ内の notFound() で 404 にする
// （cacheComponents が有効なので dynamicParams は使えない）。
export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata(props: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const work = getWork(slug);
  if (!work) return {};
  return {
    title: work.title,
    description: work.catchphrase,
    alternates: { canonical: `/works/${work.slug}` },
  };
}

export default async function WorkPage(props: PageProps<"/works/[slug]">) {
  const { slug } = await props.params;
  const work = getWork(slug);
  if (!work) notFound();

  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <Link href="/#works" className="text-sm text-muted hover:text-ink">
        ← 作品一覧へ
      </Link>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {work.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-muted">
            {tag}
          </span>
        ))}
      </div>
      <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{work.title}</h1>
      <p className="mt-3 text-lg text-muted">{work.catchphrase}</p>

      {work.notice && (
        <p className="mt-6 rounded-xl border-l-4 border-accent bg-surface p-4 text-sm leading-relaxed">
          {work.notice}
        </p>
      )}

      {work.screenshots.length === 0 && (
        <div className="mt-8 overflow-hidden rounded-2xl">
          <WorkCover work={work} priority />
        </div>
      )}

      <p className="mt-8 leading-relaxed">{work.summary}</p>

      {work.facts && (
        <dl className="mt-8 grid gap-3 sm:grid-cols-3">
          {work.facts.map((fact) => (
            <div key={fact.label} className="rounded-xl border border-line bg-surface p-4">
              <dt className="text-xs text-muted">{fact.label}</dt>
              <dd className="mt-1 font-bold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <Section title="解決したい困りごと">
        <p className="leading-relaxed">{work.problem}</p>
      </Section>

      <Section title="できること">
        <ul className="space-y-2">
          {work.features.map((feature) => (
            <li key={feature} className="flex gap-2 leading-relaxed">
              <span className="text-primary" aria-hidden>
                ●
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </Section>

      {work.screenshots.length > 0 && (
        <Section title="画面">
          {work.screenshotGroups ? (
            <div className="grid gap-12">
              {work.screenshotGroups.map((group) => (
                <section key={group.title}>
                  <h3 className="text-lg font-bold">
                    <span aria-hidden="true" className="mr-1 text-primary">・</span>
                    {group.title}
                  </h3>
                  {group.description && (
                    <p className="mt-1 text-sm leading-relaxed text-muted">{group.description}</p>
                  )}
                  <ShotGrid shots={group.shots} stackOnPhone />
                </section>
              ))}
            </div>
          ) : (
            <ShotGrid shots={work.screenshots} />
          )}
          <p className="mt-3 text-xs text-muted">※ 画面の写真はサンプルのデータです。</p>
        </Section>
      )}

      <Section title="工夫したところ">
        <div className="grid gap-4">
          {work.highlights.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-surface p-5">
              <h3 className="font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="使った技術">
        <ul className="flex flex-wrap gap-2">
          {work.tech.map((tech) => (
            <li key={tech} className="rounded-lg border border-line bg-surface px-3 py-1 text-sm">
              {tech}
            </li>
          ))}
        </ul>
      </Section>

      {work.role && (
        <Section title="対応した作業">
          <p>{work.role}</p>
        </Section>
      )}

      {(work.repoUrl || work.links) && (
        <div className="mt-12 flex flex-wrap gap-3">
          {work.links?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-primary px-6 py-3 font-medium text-white transition hover:bg-primary-dark"
            >
              {link.label}
            </a>
          ))}
          {work.repoUrl && (
            <a
              href={work.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-ink px-6 py-3 font-medium text-white transition hover:bg-ink/85"
            >
              GitHub でコードを見る
            </a>
          )}
        </div>
      )}
    </main>
  );
}

// 画面の写真を並べる。横長の図は横いっぱい、縦長の画面は 2 列。
// 文字のある画面写真なので、表示の幅の 2 倍の画像を読み込み、画質も上げてぼやけないようにする。
// stackOnPhone: スマホでは 1 列にして、画面の文字が読める大きさで出す（できることごとにまとめたとき）。
function ShotGrid({ shots, stackOnPhone = false }: { shots: Screenshot[]; stackOnPhone?: boolean }) {
  return (
    <div className={`mt-4 grid items-start gap-4 sm:grid-cols-2 sm:gap-6 ${stackOnPhone ? "grid-cols-1" : "grid-cols-2"}`}>
      {shots.map((shot) => {
        const wide = shot.width > shot.height * 1.5;
        return (
          <figure key={shot.src} className={wide ? "col-span-full" : stackOnPhone ? "mx-auto w-full max-w-sm sm:max-w-none" : undefined}>
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              quality={90}
              sizes={wide ? "(min-width: 768px) 1536px, 200vw" : "(min-width: 768px) 768px, 100vw"}
              className="h-auto w-full rounded-xl border border-line bg-surface"
            />
            {shot.caption && (
              <figcaption className="mt-2 text-center text-xs text-muted">{shot.caption}</figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 border-b-2 border-accent pb-2 text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

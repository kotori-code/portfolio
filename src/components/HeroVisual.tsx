import Image from "next/image";
import { KotoriIcon } from "@/components/KotoriIcon";

// トップの最初の画面に置く、中小企業向け業務系作品の画面写真のコラージュ
export function HeroVisual() {
  return (
    <div className="hero-visual fade-in relative mx-auto aspect-[5/6] w-full max-w-md">
      {/* 奥：売上分析ダッシュボード */}
      <div className="hero-shot absolute left-0 top-[4%] w-[66%] -rotate-2 overflow-hidden rounded-2xl border border-cyan-200/30 bg-surface">
        <Image
          src="/works/sales-dashboard/dashboard.png"
          alt="作品「売上分析ダッシュボード」の画面。売上・粗利・リピート率と月ごとの推移グラフ"
          width={1900}
          height={1242}
          priority
          sizes="(min-width: 768px) 300px, 66vw"
        />
        <span className="absolute bottom-2 left-2 rounded-full bg-slate-950/75 px-2 py-0.5 text-[10px] font-bold text-cyan-100 backdrop-blur">
          売上ダッシュボード
        </span>
      </div>

      {/* 手前右：ECサイトの問い合わせチャット（スマホの枠） */}
      <div className="hero-shot hero-shot-main absolute right-0 top-0 z-10 w-[32%] overflow-hidden rounded-[1.6rem] border-[6px] border-slate-900 bg-slate-900">
        <Image
          src="/works/ec-cs-chatbot/chat-answer.png"
          alt="作品「ECサイトの問い合わせチャット」の画面。AIが送料や交換の質問に答えている"
          width={364}
          height={660}
          priority
          className="rounded-[1.1rem]"
          sizes="(min-width: 768px) 145px, 32vw"
        />
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-950/75 px-2 py-0.5 text-[10px] font-bold text-cyan-100 backdrop-blur">
          EC問い合わせ
        </span>
      </div>

      {/* 左下：社内文書検索AI */}
      <div className="hero-shot absolute left-[1%] top-[40%] z-10 w-[42%] rotate-1 overflow-hidden rounded-2xl border border-cyan-200/30 bg-surface">
        <Image
          src="/works/doc-search-ai/chat.png"
          alt="作品「社内文書検索AI」の画面。出典付きで質問に答えるチャット"
          width={622}
          height={612}
          sizes="(min-width: 768px) 190px, 42vw"
        />
        <span className="absolute bottom-2 left-2 whitespace-nowrap rounded-full bg-slate-950/75 px-2 py-0.5 text-[10px] font-bold text-cyan-100 backdrop-blur">
          社内文書検索AI
        </span>
      </div>

      {/* 下部：不動産会社の問い合わせ集約（Slackへの自動投稿） */}
      <div className="hero-shot absolute bottom-[2%] right-0 z-20 w-[58%] -rotate-1 overflow-hidden rounded-xl border border-emerald-200/40 bg-surface">
        <Image
          src="/works/realestate-inquiry/slack-complaint.png"
          alt="作品「不動産会社の問い合わせ集約」の画面。問い合わせがSlackのチャンネルに自動投稿されている"
          width={950}
          height={385}
          sizes="(min-width: 768px) 260px, 58vw"
        />
        <span className="absolute bottom-2 left-2 whitespace-nowrap rounded-full bg-slate-950/75 px-2 py-0.5 text-[10px] font-bold text-cyan-100 backdrop-blur">
          不動産の問い合わせ集約
        </span>
      </div>

      <span className="hero-chip left-[2%] top-0" aria-hidden>
        AIが一次対応
      </span>
      <span className="hero-chip bottom-[3%] left-[1%]" style={{ animationDelay: "1.4s" }} aria-hidden>
        担当者へ通知
      </span>

      {/* 小鳥：左から羽ばたきながら飛んできて、スマホの上にとまる（名刺ページと同じ動き） */}
      <div className="bird-fly-in absolute -top-[7%] right-[8%] z-30 w-[16%]">
        <KotoriIcon className="w-full drop-shadow-[0_0_14px_rgba(74,222,128,0.65)]" wingClassName="bird-wing" />
      </div>
    </div>
  );
}

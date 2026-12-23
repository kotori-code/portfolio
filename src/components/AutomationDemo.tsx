import type { CSSProperties } from "react";

// トップで「LINE の問い合わせが台帳に記録されて通知が届く」流れを見せる実演アニメーション。
// 動きは globals.css の demo-* クラス（CSS のみ）。JS がなくても中身はそのまま読める。
export function AutomationDemo() {
  return (
    <div className="demo-panel fade-in" style={{ "--order": 4 } as CSSProperties}>
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-cyan-200/90">
          AUTOMATION FLOW
        </p>
        <p className="flex items-center gap-2 text-xs text-white/60">
          <span className="demo-live-dot" aria-hidden />
          自動化のイメージ
        </p>
      </div>

      <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        {/* LINE の問い合わせ受付 */}
        <div className="demo-card flex-1">
          <p className="demo-label text-emerald-300">LINEで問い合わせ受付</p>
          <div className="demo-bubble">
            見積もりの相談はできますか？
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-white/60">
            <span className="demo-typing" aria-hidden>
              <span />
              <span />
              <span />
            </span>
            自動返信で受付完了を案内
          </div>
        </div>

        <div className="demo-wire" aria-hidden>
          <span className="demo-packet" />
        </div>

        {/* スプレッドシートの問い合わせ台帳 */}
        <div className="demo-card relative flex-1">
          <span className="demo-badge" aria-hidden>
            通知
          </span>
          <p className="demo-label text-cyan-200">問い合わせ台帳（スプレッドシート）</p>
          <ul className="demo-rows">
            <li>
              <span>09:00</span>
              <span>新規問い合わせ</span>
              <span className="demo-status">割当済</span>
            </li>
            <li>
              <span>09:30</span>
              <span>資料請求</span>
              <span className="demo-status">対応中</span>
            </li>
            <li className="demo-row-new">
              <span>10:00</span>
              <span>見積もり相談</span>
              <span className="demo-status">自動記録</span>
            </li>
          </ul>
        </div>
      </div>

      <ol className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-white/75">
        <li className="demo-chip" style={{ animationDelay: "0s" }}>
          1. LINEで問い合わせ受付
        </li>
        <li className="demo-chip" style={{ animationDelay: "1.6s" }}>
          2. 台帳へ自動記録
        </li>
        <li className="demo-chip" style={{ animationDelay: "3.2s" }}>
          3. 担当者へ通知
        </li>
      </ol>
    </div>
  );
}

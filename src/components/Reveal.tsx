"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// スクロールして画面に入ったら、その場でだんだん濃くなる。
// 初期表示では必ず見える状態にし、画面の外にあるものだけを一時的に隠す。
// JavaScript や IntersectionObserver が効かない場合でも、空白のままにはならない。
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  /** 出てくるまでの待ち時間（ミリ秒）。並んだものを少しずつずらして出すときに使う */
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"initial" | "pending" | "visible">("initial");

  useEffect(() => {
    const element = ref.current;
    if (element === null) return;

    const show = () => setState("visible");

    // 動きを減らす設定の人と、IntersectionObserver が使えない環境では、そのまま見せる
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      show();
      return;
    }

    // すでに画面内（アンカー移動直後を含む）なら、隠さずにそのまま見せる
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      show();
      return;
    }

    setState("pending");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px 80px 0px" },
    );
    observer.observe(element);

    // 何らかの理由で判定が届かなくても、見えないまま残らないようにする
    const fallback = window.setTimeout(show, 2000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${state === "pending" ? "is-pending" : "is-visible"} ${className}`}
      style={{ transitionDelay: state === "visible" ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

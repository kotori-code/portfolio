import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { KotoriIcon } from "@/components/KotoriIcon";
import { profile } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: profile.name,
    template: `%s | ${profile.name}`,
  },
  description: profile.description.join(""),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <header className="sticky top-0 z-10 border-b border-line bg-background/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
            <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
              <KotoriIcon className="h-7 w-7" />
              {profile.name}
            </Link>
            <nav className="flex gap-4 text-sm text-muted sm:gap-5">
              <Link href="/#services" className="hidden hover:text-ink sm:block">
                できること
              </Link>
              <Link href="/#works" className="hover:text-ink">
                作品
              </Link>
              <Link href="/#pricing" className="hover:text-ink">
                料金
              </Link>
              <Link href="/#process" className="hover:text-ink">
                流れ
              </Link>
              <Link href="/#contact" className="hover:text-ink">
                連絡先
              </Link>
            </nav>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t border-line py-6 text-sm text-muted">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5">
            <p>© 2026 {profile.name}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={profile.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink"
              >
                X（制作のようすを発信）
              </a>
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink"
              >
                Instagram
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink"
              >
                GitHub（コードを見る）
              </a>
            </div>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}

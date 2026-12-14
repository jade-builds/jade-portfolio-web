import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/public/SiteFooter";
import { SiteHeader } from "@/components/public/SiteHeader";
import { CAREER_PROFILE } from "@/data/career";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "임재원 | Backend · Platform · AI-Native Engineer",
    template: "%s | 임재원 (Jaewon Lim)",
  },
  description: CAREER_PROFILE.headline,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "임재원 (Jaewon Lim)",
    title: "임재원 | Backend · Platform · AI-Native Engineer",
    description: CAREER_PROFILE.headline,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "임재원 (Jaewon Lim) — Backend · Platform · AI-Native Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "임재원 | Backend · Platform · AI-Native Engineer",
    description: CAREER_PROFILE.headline,
    images: ["/opengraph-image"],
  },
};

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

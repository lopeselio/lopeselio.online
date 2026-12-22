import type { Metadata } from "next";
import Link from "next/link";
import s from "./exit-value.module.css";
import { articleHtml } from "./article";

// lopeselio.online/exit-value: how Exit Value was built for the CoinGecko x Superteam Long Tail hackathon.

const title = "Your Solana Wallet Is Lying About What You Can Actually Sell: Building Exit Value with CoinGecko API";
const description =
  "How I priced Solana wallets, loans and LP positions at what they'd actually sell for, using CoinGecko onchain data, Jupiter quotes and Solana RPC.";
const url = "https://lopeselio.online/exit-value";
const published = "2026-12-22";
const xPost = "https://x.com/ElioCodes/status/2135412858997649556";

export const metadata: Metadata = {
  title: `${title} · lopeselio.online`,
  description,
  alternates: { canonical: "/exit-value" },
  openGraph: {
    title,
    description,
    url,
    siteName: "lopeselio.online",
    type: "article",
    publishedTime: published,
    authors: ["Elio Jordan Lopes"],
    images: [{ url: "/exit-value/header.jpg", width: 1500, height: 600, alt: "Exit Value: $11.4M on paper, $6.25M if you sell" }],
  },
  twitter: { card: "summary_large_image", title, description, creator: "@ElioCodes", images: ["/exit-value/header.jpg"] },
};

// Tells search engines this page is an article.
const article = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: title,
  description,
  datePublished: published,
  image: "https://lopeselio.online/exit-value/header.jpg",
  url,
  author: { "@type": "Person", name: "Elio Jordan Lopes", url: "https://lopeselio.online" },
};

export default function ExitValuePage() {
  return (
    <div className={s.main}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <header className={`${s.wrap} ${s.top}`}>
        <Link href="/" className={s.brand}>
          lopeselio<span>.online</span>
        </Link>
        <nav aria-label="Exit Value" className={s.nav}>
          <a href="https://exit-value-seven.vercel.app" target="_blank" rel="noopener">Live app</a>
          <a href="https://github.com/lopeselio/exit-value" target="_blank" rel="noopener">Code</a>
          <a href={xPost} target="_blank" rel="noopener">On X</a>
        </nav>
      </header>

      <article className={s.wrap}>
        <div className={s.head}>
          <h1>{title}</h1>
          <p className={s.meta}>
            By <Link href="/">Elio Jordan Lopes</Link> · 22 December 2026 · Also published on{" "}
            <a href={xPost} target="_blank" rel="noopener">X</a>
          </p>
          <img className={s.cover} src="/exit-value/header.jpg" alt="Exit Value: $11.4M on paper, $6.25M if you sell. Built on the CoinGecko API for Superteam." width={1500} height={600} />
        </div>
        <div className={s.body} dangerouslySetInnerHTML={{ __html: articleHtml }} />
      </article>
    </div>
  );
}

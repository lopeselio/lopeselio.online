import type { Metadata } from "next";
import Link from "next/link";
import s from "./blog.module.css";
import { formatDate, posts } from "./posts";

// lopeselio.online/blogs: write-ups on what I build and how.

const description = "Write-ups on what I build and how: Solana, onchain data, games and AI agents.";

export const metadata: Metadata = {
  title: "Blog · lopeselio.online",
  description,
  alternates: { canonical: "/blogs" },
  openGraph: { title: "Blog · Elio Jordan Lopes", description, url: "https://lopeselio.online/blogs", siteName: "lopeselio.online", type: "website" },
};

export default function BlogsPage() {
  return (
    <div className={s.main}>
      <header className={`${s.wrap} ${s.top}`}>
        <Link href="/" className={s.brand}>
          lopeselio<span>.online</span>
        </Link>
        <nav aria-label="Main" className={s.nav}>
          <Link href="/">Home</Link>
          <Link href="/#work">Projects</Link>
        </nav>
      </header>
      <main className={`${s.wrap} ${s.main}`}>
        <div className={s.head}>
          <h1>Blog</h1>
          <p className={s.meta}>Write-ups on what I build and how.</p>
        </div>
        <ul className={s.list}>
          {posts.map((p) => (
            <li key={p.slug} className={s.item}>
              <Link href={`/blogs/${p.slug}`}>
                <span className={s.meta}>{formatDate(p.date)}</span>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
                <span className={s.tags}>{p.tags.map((t) => <span key={t}>{t}</span>)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

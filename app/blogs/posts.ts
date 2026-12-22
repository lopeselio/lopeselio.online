// Every post on lopeselio.online/blogs, newest first. Each post has its own folder: app/blogs/<slug>/.

export type Post = { slug: string; title: string; description: string; date: string; tags: string[] };

export const posts: Post[] = [
  {
    slug: "exit-value",
    title: "Your Solana Wallet Is Lying About What You Can Actually Sell: Building Exit Value with CoinGecko API",
    description:
      "How I priced Solana wallets, loans and LP positions at what they'd actually sell for, using CoinGecko onchain data, Jupiter quotes and Solana RPC.",
    date: "2026-12-22",
    tags: ["Solana", "CoinGecko API", "AI agents"],
  },
];

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

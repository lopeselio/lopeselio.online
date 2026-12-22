import Link from "next/link";
import s from "./two-sides.module.css";
import { APP_STORE } from "./info";

// Header and footer shared by every Two Sides page.
export default function TwoSidesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.page}>
      <div className={s.band} />
      <header className={`${s.wrap} ${s.top}`}>
        <Link href="/two-sides" className={s.brand}>
          <img src="/two-sides/icon.png" alt="" width={40} height={40} />
          <span>
            <span className={s.a}>Two</span> <span className={s.b}>Sides</span>
          </span>
        </Link>
        <nav aria-label="Two Sides" className={s.nav}>
          <Link href="/two-sides#how">How it works</Link>
          <Link href="/two-sides/support">Support</Link>
          <Link href="/two-sides/privacy">Privacy</Link>
          <a href={APP_STORE} className={s.btn} target="_blank" rel="noopener">
            Get it on iPhone
          </a>
        </nav>
      </header>

      <main className={s.main}>{children}</main>

      <footer className={`${s.wrap} ${s.footer}`}>
        <div className={s.row}>
          <span>
            © 2026 Two Sides · made by <Link href="/">Elio Jordan Lopes</Link>
          </span>
          <nav aria-label="Two Sides legal">
            <Link href="/two-sides/support">Support</Link>
            <Link href="/two-sides/privacy">Privacy</Link>
            <Link href="/two-sides/terms">Terms</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

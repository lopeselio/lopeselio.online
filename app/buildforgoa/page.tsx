import type { Metadata } from "next";
import Link from "next/link";
import s from "./buildforgoa.module.css";

// lopeselio.online/buildforgoa: the umbrella page for software sold to businesses in Goa.
// FleetGoa is the live product; the others are planned and say so.

const WHATSAPP = "https://wa.me/919370610551";
const INSTAGRAM = "https://www.instagram.com/lopeselio_/";

const description =
  "Booking websites, WhatsApp automation and dashboards for Goa's rentals, stays, tours and weddings. Home of FleetGoa.";

export const metadata: Metadata = {
  title: "Software for Goa's businesses · lopeselio.online",
  description,
  alternates: { canonical: "/buildforgoa" },
  openGraph: {
    title: "Software for Goa's businesses",
    description,
    url: "https://lopeselio.online/buildforgoa",
    siteName: "lopeselio.online",
    type: "website",
  },
  twitter: { card: "summary", title: "Software for Goa's businesses", description },
};

const planned = [
  { name: "Stays", text: "For homestays and villas: rooms by night, deposits online, check-in details on WhatsApp." },
  { name: "Tours", text: "For cruises, water sports and tour operators: seats per slot, group bookings, reminders the day before." },
  { name: "Weddings", text: "For venues, photographers and decorators: dates held with an advance, packages and add-ons." },
];

const custom = [
  { name: "Websites", text: "Fast, mobile-first sites that turn visitors into enquiries." },
  { name: "WhatsApp automation", text: "Confirmations, reminders and replies sent for you." },
  { name: "Dashboards", text: "Revenue, bookings and stock on one screen, from any phone." },
  { name: "Apps and integrations", text: "Payments, invoices and the tools you already use, connected." },
];

const steps = [
  { title: "Say hello on WhatsApp", text: "Tell us about your business and see a live demo." },
  { title: "We set it up for you", text: "Your cars, rooms or tours, your prices, photos and policies." },
  { title: "Go live under your name", text: "Bookings start coming in; you run it all from your phone." },
];

export default function BuildForGoaPage() {
  return (
    <>
      <header className={`${s.wrap} ${s.top}`}>
        <Link href="/" className={s.brand}>
          lopeselio<span>.online</span>
        </Link>
        <nav aria-label="Main" className={s.nav}>
          <a href="#products">Products</a>
          <a href="#custom">Custom work</a>
          <a href="#how">How it works</a>
          <a href={WHATSAPP} className={s.btn} target="_blank" rel="noopener">
            WhatsApp us
          </a>
        </nav>
      </header>

      <main className={s.main}>
        <section className={`${s.wrap} ${s.hero}`}>
          <div className={s.heroText}>
            <p className={s.eyebrow}>Software for Goa&apos;s businesses</p>
            <h1>Run your business from one place. Win bookings while you sleep.</h1>
            <p className={s.lead}>
              Booking websites, WhatsApp automation and dashboards for the businesses that keep Goa
              moving: rentals, stays, tours and weddings.
            </p>
            <div className={s.row}>
              <a href={WHATSAPP} className={s.btn} target="_blank" rel="noopener">
                Chat on WhatsApp
              </a>
              <a href="#products" className={s.ghost}>
                See the products
              </a>
            </div>
          </div>

          {/* A drawn booking, not a screenshot: what a customer's booking looks like to the owner. */}
          <div className={s.mock} aria-label="Example: a new booking with the advance paid">
            <div className={s.mockHead}>
              <span>New booking</span>
              <span className={s.pill}>Advance paid</span>
            </div>
            <dl className={s.panel}>
              <div><dt>Car</dt><dd>Rolls-Royce Phantom</dd></div>
              <div><dt>Date</dt><dd>Sat, 14 Feb · 3:30 PM</dd></div>
              <div><dt>Pickup</dt><dd>Panaji</dd></div>
            </dl>
            <div className={s.days} aria-hidden="true">
              <span>9</span><span>10</span><span className={s.booked}>11</span><span>12</span>
              <span>13</span><span className={s.picked}>14</span><span>15</span>
            </div>
            <p className={s.wa}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#25d366" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5Z" />
              </svg>
              Confirmation sent to the customer on WhatsApp
            </p>
          </div>
        </section>

        <section id="products" className={s.deep}>
          <div className={`${s.wrap} ${s.section}`}>
            <div className={s.head}>
              <p className={s.eyebrow}>Products</p>
              <h2>One booking engine, shaped for each kind of business</h2>
            </div>

            <article className={s.feature}>
              <div className={s.featureText}>
                <div className={s.titleRow}>
                  <h3>
                    Fleet<span className={s.accent}>Goa</span>
                  </h3>
                  <span className={s.live}>Live</span>
                </div>
                <p>
                  Booking software for car and bike rental businesses. Customers check availability,
                  pick a package and pay a small advance; you confirm from your phone.
                </p>
                <div className={s.row}>
                  <a href={WHATSAPP} className={s.btn} target="_blank" rel="noopener">
                    Book a demo
                  </a>
                  <a href="#how" className={s.ghost}>
                    How it works
                  </a>
                </div>
              </div>
              <ul className={s.ticks}>
                <li>Availability calendar, no double bookings</li>
                <li>Advance paid online by UPI or card, GST worked out</li>
                <li>WhatsApp confirmations and alerts</li>
                <li>Your own name, colours and logo</li>
              </ul>
            </article>

            <div className={s.grid}>
              {planned.map((p) => (
                <article key={p.name} className={s.card}>
                  <span className={s.planned}>Planned</span>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="custom" className={`${s.wrap} ${s.section}`}>
          <div className={s.head}>
            <p className={s.eyebrow}>Custom work</p>
            <h2>Need something else? It gets built.</h2>
            <p>For what the products don&apos;t cover, the same team builds it for you.</p>
          </div>
          <div className={s.grid}>
            {custom.map((c) => (
              <div key={c.name} className={s.item}>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className={s.deep}>
          <div className={`${s.wrap} ${s.section}`}>
            <div className={s.head}>
              <p className={s.eyebrow}>How it works</p>
              <h2>Three steps to going live</h2>
            </div>
            <ol className={s.grid}>
              {steps.map((st, i) => (
                <li key={st.title} className={s.step}>
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className={`${s.wrap} ${s.end}`}>
        <div className={s.endRow}>
          <h2>Let&apos;s build what your business needs.</h2>
          <div className={s.row}>
            <a href={WHATSAPP} className={s.btn} target="_blank" rel="noopener">
              WhatsApp +91 93706 10551
            </a>
            <a href={INSTAGRAM} className={s.ghost} target="_blank" rel="noopener">
              Instagram @lopeselio_
            </a>
          </div>
        </div>
        <div className={s.foot}>
          <Link href="/">lopeselio.online · Software for Goa&apos;s businesses</Link>
          <p>FleetGoa is a product of lopeselio.online</p>
        </div>
      </footer>
    </>
  );
}

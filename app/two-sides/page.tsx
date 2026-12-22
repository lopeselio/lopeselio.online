import type { Metadata } from "next";
import Link from "next/link";
import s from "./two-sides.module.css";
import { APP_STORE, BASE, EMAIL } from "./info";

// lopeselio.online/two-sides: the home page for the Two Sides daily game.

const description =
  "A two-minute daily game: pick your side of today's divide, then guess what the other side really thinks. Free on iPhone, no ads, no account.";

export const metadata: Metadata = {
  title: "Two Sides: Daily Divide · Can you read the other side?",
  description,
  alternates: { canonical: "/two-sides" },
  openGraph: {
    title: "Two Sides: Daily Divide",
    description,
    url: BASE,
    siteName: "lopeselio.online",
    type: "website",
    images: [{ url: "/two-sides/og.jpg", width: 1024, height: 500, alt: "Two Sides: Can you read the other side?" }],
  },
  twitter: { card: "summary_large_image", title: "Two Sides: Daily Divide", description, images: ["/two-sides/og.jpg"] },
  itunes: { appId: "6848215522" },
};

// Tells search engines this page is about an app.
const app = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Two Sides: Daily Divide",
  operatingSystem: "iOS",
  applicationCategory: "GameApplication",
  url: BASE,
  installUrl: APP_STORE,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  author: { "@type": "Person", name: "Elio Jordan Lopes", url: "https://lopeselio.online" },
};

const steps = [
  { img: "1-side", title: "Pick your side", text: "City or country? Saver or spender? Morning person or night owl? One new divide every day." },
  { img: "2-guess", title: "Guess the other side", text: "For five short statements, say whether you agree, then guess what percent of the other side does." },
  { img: "3-reveal", title: "See the real answer", text: "Live results from everyone who played today show how close you were." },
  { img: "4-done", title: "Get your Empathy Score", text: "How well you read people who aren't like you, as a little grid of squares to share." },
];

const promises = [
  { title: "Two minutes a day", text: "One puzzle for everyone, a new one at midnight your time, and a streak to keep." },
  { title: "Real answers", text: "Percentages come from real players, updated live, not from a survey company." },
  { title: "No account, no ads", text: "Nothing to sign up for. No ads, no tracking, no analytics SDKs." },
  { title: "Your results stay on your phone", text: "Only anonymous totals leave the device. Details in the privacy policy." },
  { title: "No politics, no religion", text: "Everyday divides only, so you can practise without anyone getting defensive." },
  { title: "Optional reminder", text: "A gentle nudge at 9:00 if you want one, scheduled on your phone." },
];

export default function TwoSidesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app) }} />

      <section className={`${s.wrap} ${s.hero}`}>
        <div className={s.heroText}>
          <p className={s.eyebrow}>A daily game about empathy</p>
          <h1>
            Can you read the <span className={s.b}>other side?</span>
          </h1>
          <p className={s.lead}>
            Every day there&apos;s a new divide. Pick your side, then guess what the other side really thinks.
            Most people are surprised how wrong they are, and how much they share.
          </p>
          <div className={s.row}>
            <a href={APP_STORE} className={s.btn} target="_blank" rel="noopener">
              Download on the App Store
            </a>
            <a href="#how" className={s.ghost}>
              How it works
            </a>
          </div>
          <p className={`${s.muted} ${s.small}`}>Free on iPhone and iPad. On Android? <Link href="/two-sides/android">Join the beta</Link>.</p>
        </div>
        <div className={s.heroShot}>
          <img src="/two-sides/2-guess.jpg" alt="Two Sides asking what percent of the other side agrees with a statement" width={720} height={1280} />
        </div>
      </section>

      <section id="how" className={s.section}>
        <div className={s.wrap}>
          <p className={s.eyebrow}>How it works</p>
          <h2>One divide. Five statements. Two minutes.</h2>
          <div className={s.steps}>
            {steps.map((step) => (
              <figure key={step.img} className={s.shot} style={{ margin: 0 }}>
                <img src={`/two-sides/${step.img}.jpg`} alt={step.title} width={720} height={1280} loading="lazy" />
                <figcaption>
                  <b>{step.title}</b>
                  {step.text}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <p className={s.eyebrow}>Why I built it</p>
          <h2>
            Empathy you can <span className={s.a}>actually</span> <span className={s.b}>score.</span>
          </h2>
          <p>
            Everyone feels more divided lately. Online, we argue with a version of the other side that mostly lives in
            our heads. I love a good daily game, so I made one that trains the opposite: empathy.
          </p>
          <p>
            Psychologists call it perspective-taking: accurately imagining what someone else thinks. Most apps that
            claim to build empathy ask you to feel it. Two Sides tests it. You guess, you see the real answer, and the
            gap between the two is your score.
          </p>
          <div className={s.bars} aria-label="Example round">
            <div className={s.barRow}>
              <span>Your guess</span>
              <span className={s.a}>80%</span>
            </div>
            <div className={s.track}>
              <div className={s.fill} style={{ width: "80%", background: "var(--ts-a)" }} />
            </div>
            <div className={s.barRow}>
              <span>What they really said</span>
              <span className={s.b}>45%</span>
            </div>
            <div className={s.track}>
              <div className={s.fill} style={{ width: "45%", background: "var(--ts-b)" }} />
            </div>
            <p className={`${s.muted} ${s.small}`} style={{ margin: "14px 0 0" }}>
              An example round: off by 35.
            </p>
          </div>
          <p style={{ marginTop: 28 }}>
            Research on the &ldquo;perception gap&rdquo; finds that people overestimate how extreme the other side is.
            The other side usually agrees with us more than we expect. Two Sides shows you that gap every day, on
            harmless topics like saver vs spender, so you can practise without getting defensive.
          </p>
          <p className={s.quote}>Empathy isn&apos;t agreeing. It&apos;s understanding.</p>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <p className={s.eyebrow}>What you get</p>
          <h2>Small, private and made to come back to.</h2>
          <div className={s.cards}>
            {promises.map((p) => (
              <div key={p.title} className={s.card}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <h2>Play today&apos;s divide.</h2>
          <p>
            Free on the App Store. On Android, <Link href="/two-sides/android">join the beta</Link> and help it launch on
            Google Play.
          </p>
          <div className={s.row}>
            <a href={APP_STORE} className={s.btn} target="_blank" rel="noopener">
              Download on the App Store
            </a>
            <Link href="/two-sides/support" className={s.ghost}>
              Questions? Support
            </Link>
          </div>
          <p className={`${s.muted} ${s.small}`} style={{ marginTop: 24 }}>
            Ideas for a divide, or think a statement is unfair? Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </div>
      </section>
    </>
  );
}

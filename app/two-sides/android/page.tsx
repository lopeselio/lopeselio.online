import type { Metadata } from "next";
import Link from "next/link";
import s from "../two-sides.module.css";
import { BASE, EMAIL, PLAY_TESTING, TESTER_GROUP } from "../info";

// lopeselio.online/two-sides/android: how to join the Two Sides Android beta on Google Play.

const description =
  "Help test Two Sides on Android before it launches on Google Play. Join in two taps, play for two weeks, tell me what breaks.";

export const metadata: Metadata = {
  title: "Android beta · Two Sides",
  description,
  alternates: { canonical: "/two-sides/android" },
  openGraph: {
    title: "Test Two Sides on Android",
    description,
    url: `${BASE}/android`,
    siteName: "lopeselio.online",
    type: "website",
    images: [{ url: "/two-sides/og.jpg", width: 1024, height: 500, alt: "Two Sides: Daily Divide" }],
  },
  twitter: { card: "summary_large_image", title: "Test Two Sides on Android", description, images: ["/two-sides/og.jpg"] },
};

export default function AndroidBetaPage() {
  return (
    <article className={`${s.wrap} ${s.doc}`}>
      <p className={s.eyebrow}>Android beta</p>
      <h1>
        Test Two Sides on <span className={s.b}>Android.</span>
      </h1>
      <p>
        Two Sides is live on iPhone. Before it can launch on Google Play, Google needs a group of people to play it
        for two weeks. It&apos;s free, takes two minutes a day, and you&apos;ll get every update before anyone else.
      </p>

      <h2>1. Join the testers group</h2>
      <p>
        Open the group and tap <b>Join group</b>. Use the Google account that&apos;s signed in to the Play Store on your
        phone.
      </p>
      <p>
        <a href={TESTER_GROUP} className={s.btn} target="_blank" rel="noopener">
          Join the testers group
        </a>
      </p>

      <h2>2. Become a tester on Google Play</h2>
      <p>
        Open this link on your Android phone, tap <b>Become a tester</b>, then <b>Download it on Google Play</b>.
        If it says the app isn&apos;t available, wait a few minutes after joining the group and try again.
      </p>
      <p>
        <a href={PLAY_TESTING} className={s.btn} target="_blank" rel="noopener">
          Get the beta on Google Play
        </a>
      </p>

      <h2>3. Play for 14 days</h2>
      <p>
        Keep the app installed and play when you can. Google counts testers who stay opted in for 14 days in a row, so
        please don&apos;t uninstall it before then.
      </p>

      <h2>Found something?</h2>
      <p>
        Send feedback from the app&apos;s Play Store page, or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Screenshots
        help. Thank you for helping it launch.
      </p>
      <p className={`${s.muted} ${s.small}`}>
        On iPhone or iPad? <Link href="/two-sides">Get Two Sides on the App Store</Link>.
      </p>
    </article>
  );
}

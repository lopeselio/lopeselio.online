import type { Metadata } from "next";
import Link from "next/link";
import s from "../two-sides.module.css";
import { EMAIL } from "../info";

export const metadata: Metadata = {
  title: "Terms of Use · Two Sides",
  description: "The short terms for using the Two Sides app.",
  alternates: { canonical: "/two-sides/terms" },
};

export default function TermsPage() {
  return (
    <article className={`${s.wrap} ${s.doc}`}>
      <h1>Terms of Use</h1>
      <p className={s.muted}>Last updated: 22 December 2026</p>
      <p>
        These terms cover the Two Sides app (&ldquo;the app&rdquo;), made by Elio Jordan Lopes. By using the app you
        agree to them. If you don&apos;t agree, please don&apos;t use it.
      </p>

      <h2>The app</h2>
      <p>
        Two Sides is a free daily game. You pick a side of a question, answer short statements and guess how people on
        the other side answered. It has no accounts, no ads and no purchases.
      </p>

      <h2>Fair play</h2>
      <ul>
        <li>Answer honestly. The totals other players see are built from everyone&apos;s answers.</li>
        <li>
          Don&apos;t use bots, scripts or modified versions of the app to send answers, and don&apos;t try to flood,
          overload or break the service.
        </li>
        <li>Don&apos;t copy, resell or redistribute the app or its puzzles.</li>
      </ul>

      <h2>The results you see</h2>
      <p>
        Percentages come from people who played that day, and early in a day some statements show a starting estimate,
        labelled as a sample number. Results are for fun and reflection. They aren&apos;t a scientific survey and
        shouldn&apos;t be used to make decisions about anyone.
      </p>

      <h2>Your privacy</h2>
      <p>
        What the app stores and sends is described in the <Link href="/two-sides/privacy">privacy policy</Link>, which
        is part of these terms.
      </p>

      <h2>Ownership</h2>
      <p>
        The app, its name, design and puzzles belong to Elio Jordan Lopes. Using the app gives you a personal,
        non-transferable licence to play it. The score images you share are yours to share.
      </p>

      <h2>No warranty</h2>
      <p>
        The app is provided &ldquo;as is&rdquo;. I work to keep it running and accurate, but I can&apos;t promise it
        will always be available, error-free or that puzzles won&apos;t change. To the extent the law allows, I&apos;m
        not liable for any loss that comes from using or not being able to use the app. Nothing in these terms limits
        rights you have under consumer law that can&apos;t be limited.
      </p>

      <h2>App stores</h2>
      <p>
        If you got the app from the App Store or Google Play, their terms also apply to how you download and use it.
        Apple and Google aren&apos;t responsible for the app or for supporting it.
      </p>

      <h2>Changes</h2>
      <p>
        I may update these terms. The new version will be posted here with a new date, and continuing to use the app
        means you accept it. I may also change or stop the app at any time.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    </article>
  );
}

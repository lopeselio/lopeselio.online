import type { Metadata } from "next";
import Link from "next/link";
import s from "../two-sides.module.css";
import { EMAIL } from "../info";

export const metadata: Metadata = {
  title: "Support · Two Sides",
  description: "How to play Two Sides, where the numbers come from, and how to get in touch.",
  alternates: { canonical: "/two-sides/support" },
};

const faqs = [
  {
    q: "How do I play?",
    a: "Pick your side of today's question. For each of the five statements, answer Agree or Disagree for yourself, then drag the slider to guess what percent of the other side agrees. Your score is how close your guesses were.",
  },
  {
    q: "Where do the percentages come from?",
    a: "From everyone who played that day. When a statement has fewer than 20 answers from the other side, the app shows a starting estimate instead and labels it as a sample number.",
  },
  {
    q: "When is the new puzzle?",
    a: "At midnight, your local time. Turn on the daily reminder (Stats tab) to get a nudge at 9:00.",
  },
  {
    q: "I missed a day. Can I play old puzzles?",
    a: "Not yet. Your streak counts consecutive days played.",
  },
  {
    q: "Is it on Android?",
    a: "It's in beta on Google Play. Join at lopeselio.online/two-sides/android to play it before launch.",
  },
];

export default function SupportPage() {
  return (
    <article className={`${s.wrap} ${s.doc}`}>
      <h1>Support</h1>
      <p>
        Found a bug, have an idea for a divide, or think a statement is unfair? Email{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. I read everything and usually reply within a couple of days.
      </p>

      {faqs.map((f) => (
        <section key={f.q}>
          <h2>{f.q}</h2>
          <p>{f.a}</p>
        </section>
      ))}

      <h2 id="delete">How do I delete my data?</h2>
      <p>
        Your results live only on your phone, so deleting the app deletes them. The random ID the app uses to count
        each phone once is deleted from our server automatically after 3 days, and the totals it adds to are anonymous.
        If you want us to confirm anything, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with &ldquo;Two Sides data&rdquo;
        in the subject. See the <Link href="/two-sides/privacy">privacy policy</Link> for the details.
      </p>
    </article>
  );
}

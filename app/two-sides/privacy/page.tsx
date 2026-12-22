import type { Metadata } from "next";
import s from "../two-sides.module.css";
import { EMAIL } from "../info";

export const metadata: Metadata = {
  title: "Privacy Policy · Two Sides",
  description: "What the Two Sides app keeps on your phone, what it sends to the server, and for how long.",
  alternates: { canonical: "/two-sides/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className={`${s.wrap} ${s.doc}`}>
      <h1>Privacy Policy</h1>
      <p className={s.muted}>Last updated: 22 December 2026</p>
      <p>
        Two Sides is built to know as little about you as possible. There are no accounts, no ads, no analytics SDKs
        and no tracking across apps or websites. This policy covers the Two Sides app on iPhone, iPad and Android.
      </p>

      <h2>What stays on your phone</h2>
      <p>
        Your results, streak, side choices and reminder setting are stored only on your device. They are never
        uploaded. Deleting the app deletes them.
      </p>

      <h2>What is sent to our server</h2>
      <p>When you answer a statement, the app sends:</p>
      <table>
        <thead>
          <tr>
            <th>Data</th>
            <th>Why</th>
            <th>How long</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Puzzle number, statement number, your side and whether you agreed</td>
            <td>Added to anonymous totals (for example, &ldquo;41 of 100 night owls agreed&rdquo;) that every player sees</td>
            <td>Only the totals are kept, indefinitely. Your individual answer is not stored.</td>
          </tr>
          <tr>
            <td>A random ID created by the app on first launch</td>
            <td>So each phone is counted once per statement</td>
            <td>Deleted automatically after 3 days</td>
          </tr>
          <tr>
            <td>Your IP address</td>
            <td>To stop abuse (limit of 60 answers per minute)</td>
            <td>About one minute in our rate limiter; our host may keep it briefly in request logs</td>
          </tr>
        </tbody>
      </table>
      <p>
        The random ID is not your name, email, phone number, advertising ID or any hardware ID. It is not linked to
        your identity and is not shared with anyone. Reinstalling the app creates a new one.
      </p>

      <h2>Notifications</h2>
      <p>If you turn on the daily reminder, it is scheduled locally on your phone. No push token is sent to us.</p>

      <h2>Sharing</h2>
      <p>
        When you tap Share, the app creates an image of your score on your phone and hands it to the share sheet.
        Nothing is uploaded unless you choose to send it somewhere.
      </p>

      <h2>Service providers</h2>
      <p>
        The server runs on Vercel and the anonymous totals are stored with Upstash. They process data only to run the
        service.
      </p>

      <h2>Children</h2>
      <p>Two Sides is not directed at children under 13 and does not knowingly collect personal information from them.</p>

      <h2>Your rights and deleting data</h2>
      <p>
        Because we don&apos;t hold data that identifies you, there is usually nothing to access or delete: your
        results go when you delete the app, the random ID expires after 3 days, and the totals can&apos;t be traced
        back to you. If you have a question or request, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>

      <h2>Changes</h2>
      <p>If this policy changes, the new version will be posted here with a new date.</p>
    </article>
  );
}

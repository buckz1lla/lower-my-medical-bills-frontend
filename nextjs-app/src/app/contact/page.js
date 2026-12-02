import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = {
  title: "Contact | Lower My Medical Bills",
  description: "How to contact Lower My Medical Bills for support, corrections, and policy questions.",
  alternates: { canonical: "https://lowermymedicalbills.com/contact" },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  return (
    <main className="content-page">
      <section className="content-card">
        <h1>Contact</h1>
        <p>
          Lower My Medical Bills is run by one person, so every message goes to the same inbox.
        </p>

        <h2>Email</h2>
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>

        <h2>What to write about</h2>
        <ul>
          <li>
            <strong>Corrections.</strong> If something in a guide is wrong or out of date, send the
            page address and what you think it should say. A link to an official source helps.
          </li>
          <li>
            <strong>Payments and refunds.</strong> Include the email address you used at checkout.
            The refund policy is in the <Link href="/terms">Terms of Use</Link>.
          </li>
          <li>
            <strong>Privacy requests.</strong> You can delete an analysis yourself from the{" "}
            <Link href="/analyzer">analyzer page</Link>, and anything left is deleted automatically
            after 24 hours. Write if you have a question the{" "}
            <Link href="/privacy">Privacy Policy</Link> does not answer.
          </li>
          <li>
            <strong>Problems with the site or analyzer.</strong> Say what you were doing, what
            happened, and which browser or device you used.
          </li>
        </ul>

        <h2>Please do not email your documents</h2>
        <p>
          Email is not a secure way to send health information. Do not attach your EOB, bills or
          medical records, and leave out member ID numbers, claim numbers, Social Security numbers
          and dates of birth. A description of the problem is enough.
        </p>

        <h2>What we cannot do</h2>
        <ul>
          <li>Review your individual claim or tell you whether to pay, appeal or dispute a bill.</li>
          <li>Give legal, medical or insurance advice.</li>
          <li>Contact your insurer, provider or a collection agency for you.</li>
        </ul>
        <p>
          For questions about a specific claim, start with the phone number on your insurance card
          and your provider&rsquo;s billing office. The <Link href="/guides">guides</Link> explain
          what to ask.
        </p>

        <h2>Response time</h2>
        <p>
          There is no guaranteed response time. If you are up against an appeal or payment
          deadline, do not wait for a reply. Contact your insurer or provider directly and follow
          the deadline in your denial notice or bill.
        </p>
      </section>
    </main>
  );
}

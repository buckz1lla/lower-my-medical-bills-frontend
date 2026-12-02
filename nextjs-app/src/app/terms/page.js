import Link from "next/link";

export const metadata = {
  title: "Terms of Use | Lower My Medical Bills",
  description:
    "Terms for using the Lower My Medical Bills guides, templates and EOB analyzer, including payments and refunds.",
  alternates: { canonical: "https://lowermymedicalbills.com/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <main className="content-page">
      <section className="content-card">
        <h1>Terms of Use</h1>
        <p>Last updated: December 2, 2026</p>
        <p>
          These terms apply when you use lowermymedicalbills.com, including the guides, the
          templates and the EOB analyzer. By using the site you agree to them. If you do not agree,
          please do not use the site.
        </p>

        <h2>What the site provides</h2>
        <p>
          Lower My Medical Bills provides educational guides and templates about U.S. medical bills
          and insurance claims, and an automated tool that reviews an Explanation of Benefits you
          upload. Everything on the site is informational. It is not legal, medical or insurance
          advice. See the <Link href="/disclaimer">Disclaimer</Link>.
        </p>

        <h2>Using the analyzer</h2>
        <ul>
          <li>Upload only documents that are yours or that you have permission to share.</li>
          <li>You are responsible for the accuracy and legality of the documents you upload.</li>
          <li>
            Results depend on the document. Verify them against your EOB and billing statements
            before you act.
          </li>
          <li>
            Uploaded files are handled as described in the{" "}
            <Link href="/privacy">Privacy Policy</Link>.
          </li>
        </ul>

        <h2>Acceptable use</h2>
        <ul>
          <li>Do not misuse the service or attempt unauthorized access.</li>
          <li>
            Do not interfere with how the site runs, for example by flooding it with automated
            requests.
          </li>
          <li>Do not upload files that contain malicious code.</li>
        </ul>

        <h2>Free review and paid toolkit</h2>
        <p>
          The EOB review is free. An optional appeal prep toolkit is available for a one-time
          payment. The price is shown before you pay, and there is no subscription or recurring
          charge. Payment is processed by Stripe. We do not receive or store your card number.
        </p>
        <p>
          Access is tied to the file you uploaded. Results are deleted 24 hours after upload, so
          download your toolkit once it unlocks. If you upload the same file again later, your
          purchase is recognized and you are not charged again. If access does not unlock after
          payment, use the &ldquo;Already paid? Recover access&rdquo; link on the results page with
          the email address you used at checkout, or <Link href="/contact">contact us</Link>.
        </p>

        <h2>Refunds</h2>
        <p>
          If you are not satisfied with a purchase, <Link href="/contact">email us</Link> and we
          will refund it. Include the email address you used at checkout so we can find the
          payment. Refunds go back to the original payment method.
        </p>

        <h2>Changes to the site</h2>
        <p>
          We may update, pause or remove features as we improve reliability and accuracy, and we
          revise guides when the information in them changes.
        </p>

        <h2>Using our content</h2>
        <p>
          You are welcome to use the templates and scripts for your own bills and appeals, or to
          help someone you are assisting. Please do not republish site content as your own.
        </p>

        <h2>Outside links</h2>
        <p>
          The site links to government and other third-party websites. We do not control them and
          are not responsible for their content or availability.
        </p>

        <h2>No warranty</h2>
        <p>
          The site is provided as is. We work to keep it accurate and available, but we do not
          promise that it will be complete, current, free of errors or always online.
        </p>

        <h2>Limitation</h2>
        <p>
          Final billing decisions are made by providers and insurers. Always verify findings
          directly against your EOB and billing statements. To the extent the law allows, we are
          not liable for losses that result from relying on the site, including missed deadlines,
          denied appeals, or payments made or withheld.
        </p>

        <h2>Changes to these terms</h2>
        <p>
          We may update these terms. The date at the top of this page shows when they last changed.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent through the <Link href="/contact">contact page</Link>.
        </p>
      </section>
    </main>
  );
}

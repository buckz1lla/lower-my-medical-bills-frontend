import Link from "next/link";

export const metadata = {
  title: "Disclaimer | Lower My Medical Bills",
  description:
    "The limits of the guides, templates and EOB analyzer on Lower My Medical Bills, and how to use them safely.",
  alternates: { canonical: "https://lowermymedicalbills.com/disclaimer" },
  robots: { index: true, follow: true },
};

export default function DisclaimerPage() {
  return (
    <main className="content-page">
      <section className="content-card">
        <h1>Disclaimer</h1>
        <p>
          Lower My Medical Bills provides general educational information about U.S. medical bills
          and health insurance claims. Please read this page before relying on anything on the
          site.
        </p>

        <h2>Not professional advice</h2>
        <p>
          Nothing on this site is legal, medical, financial, tax or insurance advice, and using it
          does not create a professional relationship with us. Lower My Medical Bills is not a law
          firm, medical provider, insurer or insurance agency. For advice about your own situation,
          talk to a qualified professional.
        </p>

        <h2>Guides are general, and rules vary</h2>
        <p>
          The guides describe how billing and appeals commonly work and point to official sources.
          Your rights and deadlines depend on your plan, your employer&rsquo;s contract, your state
          and the type of service. A rule described in a guide may not apply to you. Rely on your
          own plan documents and the notices your insurer sends you, especially for deadlines.
        </p>
        <p>
          Each guide shows the date it was last updated. Laws and insurer practices change, and a
          guide may be out of date. If you find an error, please{" "}
          <Link href="/contact">tell us</Link>.
        </p>

        <h2>The analyzer is automated</h2>
        <ul>
          <li>
            It reads only the file you upload and applies pattern-based rules. It does not see your
            plan documents, your provider&rsquo;s records or your insurer&rsquo;s systems.
          </li>
          <li>
            A flagged item is a question to raise with your insurer or provider. It is not a
            finding that a charge is wrong.
          </li>
          <li>
            A document can be misread, especially a photo. Check every amount against your original
            EOB.
          </li>
          <li>
            Savings estimates are rough guides, not amounts you are owed, and are not guaranteed.
          </li>
          <li>
            Deadlines shown are estimates. Use the deadline in your denial notice or plan
            documents.
          </li>
          <li>
            Confirm all numbers with your insurer and provider before you make or withhold a
            payment.
          </li>
        </ul>

        <h2>Templates and scripts</h2>
        <p>
          The letter templates and phone scripts are starting points. Edit them to match your own
          facts before you use them. Using one does not guarantee a result.
        </p>

        <h2>No guarantee of results</h2>
        <p>
          We do not guarantee that an appeal, dispute, negotiation or financial assistance
          application will succeed, or that you will save money. Insurers and providers make the
          final decisions on claims and bills.
        </p>

        <h2>Outside links</h2>
        <p>
          We link to government and other third-party sites for reference. We do not control those
          sites and are not responsible for their content. A link is not an endorsement, and those
          organizations do not endorse this site.
        </p>

        <h2>Related pages</h2>
        <ul>
          <li><Link href="/terms">Terms of Use</Link></li>
          <li><Link href="/privacy">Privacy Policy</Link></li>
          <li><Link href="/editorial-policy">Editorial Policy</Link></li>
          <li><Link href="/affiliate-disclosure">Affiliate Disclosure</Link></li>
        </ul>
      </section>
    </main>
  );
}

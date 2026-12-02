import Link from "next/link";

export const metadata = {
  title: "Editorial Policy | Lower My Medical Bills",
  description:
    "How Lower My Medical Bills researches, updates, and quality-checks medical billing and appeal guidance.",
  alternates: { canonical: "https://lowermymedicalbills.com/editorial-policy" },
  robots: { index: true, follow: true },
};

export default function EditorialPolicyPage() {
  return (
    <main className="content-page">
      <section className="content-card">
        <h1>Editorial Policy</h1>
        <p>
          Lower My Medical Bills publishes practical guidance for understanding EOBs,
          billing errors, and claim appeals. Our goal is to make complex insurance workflows
          easier to follow without overstating legal or financial outcomes.
        </p>

        <h2>Who is behind the site</h2>
        <p>
          Lower My Medical Bills is built and maintained by one person who has worked in the health
          insurance industry for 20 years. The site is not run by an attorney, a clinician or a
          professional medical biller, so the guides stay close to what official sources say. See{" "}
          <Link href="/about">About</Link> for more.
        </p>

        <h2>How content is created</h2>
        <ul>
          <li>Topics are selected from recurring patient billing and denial scenarios.</li>
          <li>Guides are drafted as action workflows, not generic encyclopedia summaries.</li>
          <li>Recommendations focus on documentation quality, process sequencing, and timeline control.</li>
        </ul>

        <h2>Source standards</h2>
        <p>
          We prioritize primary or first-party policy sources, including federal agency guidance,
          insurer documentation, and standard claim-processing references. Background sources are
          used only when they improve clarity and do not contradict primary materials.
        </p>
        <p>
          Each guide lists the sources it relies on at the bottom of the page, and the full list is
          on the <Link href="/sources">Sources</Link> page.
        </p>

        <h2>Dates on guides</h2>
        <p>
          The date shown on a guide is the date its content was last changed. It is not refreshed
          automatically, so an older date means the guide has not been edited since then.
        </p>

        <h2>Updates and corrections</h2>
        <p>
          Guides are revised when we learn that a rule, deadline or source has changed, or when a
          reader reports a mistake. When a guide is revised, its date is updated.
        </p>
        <p>
          To report an error, use the <Link href="/contact">contact page</Link>. Include the page
          address and, if you can, a link to an official source. Confirmed errors are corrected in
          the guide itself.
        </p>

        <h2>Money and independence</h2>
        <p>
          No one pays to be mentioned in a guide, and we do not publish sponsored guides. How the
          site is funded, including advertising and any affiliate links, is explained in the{" "}
          <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>.
        </p>

        <h2>Guides and the analyzer are separate</h2>
        <p>
          The guides are written content. The EOB analyzer is an automated tool that applies
          pattern-based rules to a document you upload. Its limits are described on the{" "}
          <Link href="/analyzer">analyzer page</Link> and in the{" "}
          <Link href="/disclaimer">Disclaimer</Link>.
        </p>

        <h2>Limits of content</h2>
        <p>
          This site provides educational guidance and workflow support. It is not legal advice,
          medical advice, or a guarantee of claim outcomes. For case-specific decisions, users
          should confirm details directly with their insurer, provider billing office, and licensed
          professionals.
        </p>

        <h2>Related pages</h2>
        <ul>
          <li><Link href="/about">About and methodology</Link></li>
          <li><Link href="/sources">Source methodology</Link></li>
          <li><Link href="/disclaimer">Disclaimer</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </section>
    </main>
  );
}

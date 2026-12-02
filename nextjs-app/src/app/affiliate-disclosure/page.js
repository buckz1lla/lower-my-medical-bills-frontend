import Link from "next/link";
import { AFFILIATE_SLOT_KEYS, getAffiliateLink } from "@/lib/affiliateLinks";

export const metadata = {
  title: "Affiliate Disclosure | Lower My Medical Bills",
  description:
    "How Lower My Medical Bills is funded, whether any links pay a commission, and how advertising works on the site.",
  alternates: { canonical: "https://lowermymedicalbills.com/affiliate-disclosure" },
  robots: { index: true, follow: true },
};

export default function AffiliateDisclosurePage() {
  // Read from the same registry that renders the links, so this page cannot drift from them.
  const activeCategories = AFFILIATE_SLOT_KEYS.map((key) => getAffiliateLink(key))
    .filter((link) => link.isAffiliate)
    .map((link) => link.category);

  return (
    <main className="content-page">
      <section className="content-card">
        <h1>Affiliate Disclosure</h1>
        <p>
          This page explains how Lower My Medical Bills is funded and whether we are paid when you
          follow a link.
        </p>

        <h2>What an affiliate link is</h2>
        <p>
          An affiliate link points to another company&rsquo;s site and pays us a commission if you
          sign up or buy something after following it. It costs you nothing extra.
        </p>

        <h2>Affiliate links on this site right now</h2>
        {activeCategories.length ? (
          <>
            <p>Links in these categories currently pay us a commission:</p>
            <ul>
              {activeCategories.map((category) => (
                <li key={category}>{category}</li>
              ))}
            </ul>
            <p>All other outside links earn us nothing.</p>
          </>
        ) : (
          <p>
            None. No link on this site currently pays us a commission. Outside links go to official
            sources such as HealthCare.gov, CMS.gov, the IRS and the Consumer Financial Protection
            Bureau, and we earn nothing when you follow them.
          </p>
        )}
        <p>
          This section is generated from the site&rsquo;s own link settings, so it changes as soon
          as a partner link is switched on or off.
        </p>

        <h2>Links do not change your results</h2>
        <p>
          The analyzer flags items based on what is in the document you upload. It has no
          information about partners. Which resource links appear on a results page depends on what
          the review found, not on whether a link pays.
        </p>

        <h2>Advertising</h2>
        <p>
          We may show ads from Google AdSense on guides and information pages. Ads are not loaded
          on the analyzer or on results pages. Google selects the ads, so an ad is not a
          recommendation from us. The <Link href="/privacy">Privacy Policy</Link> explains the
          cookies involved.
        </p>

        <h2>The paid toolkit</h2>
        <p>
          The EOB review is free. The optional appeal prep toolkit is a one-time purchase from us,
          described in the <Link href="/terms">Terms of Use</Link>.
        </p>

        <h2>Independence</h2>
        <p>
          Lower My Medical Bills is an independent, self-funded project. No one pays to be
          mentioned in a guide.
        </p>

        <h2>Questions</h2>
        <p>
          If you think a link or ad is misleading, please <Link href="/contact">tell us</Link>.
        </p>
      </section>
    </main>
  );
}

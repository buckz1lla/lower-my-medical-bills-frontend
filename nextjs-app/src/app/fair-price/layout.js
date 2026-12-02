import { Suspense } from "react";
import Link from "next/link";
import { medicareRates, ratesSource } from "@/lib/medicareRates";

export const metadata = {
  title: "Medicare Rate Lookup: What Medicare Pays for Common Services | Lower My Medical Bills",
  description:
    "Look up the national Medicare payment amount for common doctor visits, imaging, therapy and procedures, taken from the official Medicare Physician Fee Schedule.",
  alternates: { canonical: "https://lowermymedicalbills.com/fair-price" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Medicare Rate Lookup: What Medicare Pays for Common Services",
    description:
      "Look up the national Medicare payment amount for common services, taken from the official Medicare Physician Fee Schedule.",
    url: "https://lowermymedicalbills.com/fair-price",
    siteName: "Lower My Medical Bills",
    type: "website",
  },
};

export default function MedicareRateLookupLayout({ children }) {
  return (
    <>
      <div className="fair-price-page" style={{ paddingBottom: 0 }}>
        <section className="fair-price-hero">
          <div className="fair-price-hero-inner">
            <span className="fair-price-kicker">Free Tool · No Sign-Up Required</span>
            <h1>Medicare Rate Lookup</h1>
            <p>
              See what Medicare pays a doctor for a common service, taken from the{" "}
              {ratesSource.year} Medicare Physician Fee Schedule. Use it as a reference point when
              you ask a provider to explain a charge.
            </p>
          </div>
        </section>
      </div>

      <Suspense>{children}</Suspense>

      <div className="content-page">
        <section className="content-card" aria-labelledby="rate-lookup-details">
          <h2 id="rate-lookup-details">What the amounts are</h2>
          <p>
            Every amount comes from the {ratesSource.name}{" "}
            that the Centers for Medicare &amp;
            Medicaid Services publishes ({ratesSource.release}). It is the national payment amount:
            the service&rsquo;s total relative value units multiplied by the {ratesSource.year}{" "}
            conversion factor of ${ratesSource.conversion_factor}. The lookup covers{" "}
            {medicareRates.length} common services. You can check any figure against the{" "}
            <a href={ratesSource.url} target="_blank" rel="noopener noreferrer">
              CMS files
            </a>
            .
          </p>
          <p>
            Many services have two amounts. The office amount applies when the service is done in a
            doctor&rsquo;s office or clinic, where the practice covers its own overhead. The
            facility amount is usually lower because it pays only the doctor; the hospital or
            surgery center is paid separately.
          </p>

          <h2>What they do not include</h2>
          <ul>
            <li>
              <strong>Facility charges.</strong>{" "}
              For care in a hospital or surgery center, Medicare pays the facility under a
              different payment system. That payment is not part of these amounts, so a hospital
              bill cannot be compared with them directly.
            </li>
            <li>
              <strong>Your area.</strong>{" "}
              Medicare adjusts each payment for local costs. These are the national amounts before
              that adjustment.
            </li>
            <li>
              <strong>Lab tests.</strong>{" "}
              Medicare pays for lab tests under a separate fee schedule, so they are not listed.
            </li>
            <li>
              <strong>Other items on the same bill.</strong>{" "}
              Anesthesia and most drugs are paid separately.
            </li>
            <li>
              <strong>What you owe.</strong>{" "}
              Your deductible, coinsurance and copay depend on your own plan.
            </li>
          </ul>

          <h2>How to use it</h2>
          <ul>
            <li>
              Find the procedure code on your itemized bill or Explanation of Benefits. If you do
              not have an itemized bill,{" "}
              <Link href="/guides/request-itemized-medical-bill-template">ask for one</Link>, and see{" "}
              <Link href="/guides/how-to-read-cpt-and-hcpcs-codes-on-medical-bill">
                how to read the codes on it
              </Link>
              .
            </li>
            <li>
              If you have insurance, the allowed amount on your EOB is the figure that sets what
              you owe. Compare the provider&rsquo;s bill with the EOB first.
            </li>
            <li>
              If you are paying the bill yourself, ask the provider for its self-pay price and its
              financial assistance policy. The{" "}
              <Link href="/guides/medical-bill-negotiation-scripts-phone-email">negotiation scripts</Link>{" "}
              and the{" "}
              <Link href="/guides/hospital-charity-care-financial-assistance-guide">
                financial assistance guide
              </Link>{" "}
              cover what to say.
            </li>
          </ul>

          <h2>Why this does not call a bill fair or unfair</h2>
          <p>
            An earlier version of this tool labeled bills as typical or high. We removed that. A
            Medicare amount alone cannot tell you whether a bill is correct or what you owe,
            because private insurers negotiate their own rates and providers set their own list
            prices. It is a reference point for a conversation, not a verdict.
          </p>
          <p>
            CPT codes are maintained by the American Medical Association. The descriptions here
            are our own plain-English summaries. See the <Link href="/disclaimer">Disclaimer</Link>{" "}
            for the limits of this site.
          </p>
        </section>
      </div>
    </>
  );
}

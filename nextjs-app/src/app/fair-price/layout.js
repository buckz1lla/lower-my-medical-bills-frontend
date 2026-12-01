export const metadata = {
  title: "Bill Price Comparison Under Review | Lower My Medical Bills",
  description:
    "Our bill price comparison is temporarily unavailable while we review its benchmark data.",
  alternates: { canonical: "https://lowermymedicalbills.com/fair-price" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Bill Price Comparison Under Review",
    description:
      "Our bill price comparison is temporarily unavailable while we review its benchmark data.",
    url: "https://lowermymedicalbills.com/fair-price",
    siteName: "Lower My Medical Bills",
    type: "website",
  },
};

import Link from "next/link";

export default function FairPriceLayout() {
  return (
    <main className="content-page">
      <section className="content-card">
        <h1>Bill price comparison temporarily unavailable</h1>
        <p>
          We are reviewing the source and accuracy of our price data. A Medicare payment
          amount alone cannot determine whether your bill is correct or what you owe.
        </p>
        <p>
          Ask your provider for an itemized bill and, if you have insurance, compare it with
          your Explanation of Benefits. Your insurer and provider can explain the allowed
          amount and your responsibility.
        </p>
        <p><Link href="/guides/medical-bill-too-high-what-to-do">Read our medical bill guide</Link></p>
      </section>
    </main>
  );
}

import { Inter, Fraunces } from "next/font/google";
import Link from "next/link";
import SidebarNav from "@/components/SidebarNav";
import "./globals.css";
import RouteScripts from "./route-scripts";

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-9219272095137377";
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-TR4YNLEVS9";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://lowermymedicalbills.com"),
  title: "Lower My Medical Bills - Appeal-First Claim Review",
  description:
    "Review your EOB with an appeal-first workflow that prioritizes claim risk and next actions.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Lower My Medical Bills - Appeal-First Claim Review",
    description:
      "Review your EOB with an appeal-first workflow that prioritizes claim risk and next actions.",
    url: "https://lowermymedicalbills.com",
    siteName: "Lower My Medical Bills",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Lower My Medical Bills" }],
  },
  twitter: {
    card: "summary",
    title: "Lower My Medical Bills - Appeal-First Claim Review",
    description:
      "Review your EOB with an appeal-first workflow that prioritizes claim risk and next actions.",
    images: ["/logo.png"],
  },
  verification: {
    google: "OKVAopyrrH0mopSTY7ce-29WN-Rq6BPMnmjhXqMGLRo",
  },
};

export default function RootLayout({ children }) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://lowermymedicalbills.com/#organization",
        name: "Lower My Medical Bills",
        url: "https://lowermymedicalbills.com",
        logo: {
          "@type": "ImageObject",
          url: "https://lowermymedicalbills.com/logo.png",
        },
        description:
          "Educational tools and guides that help patients understand their Explanation of Benefits, spot medical billing errors, and prepare stronger insurance appeals.",
        knowsAbout: [
          "Medical billing",
          "Explanation of Benefits (EOB)",
          "Health insurance claim denials",
          "Insurance appeals",
          "Medical bill negotiation",
          "The No Surprises Act",
        ],
        publishingPrinciples: "https://lowermymedicalbills.com/editorial-policy",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          url: "https://lowermymedicalbills.com/contact",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://lowermymedicalbills.com/#website",
        url: "https://lowermymedicalbills.com",
        name: "Lower My Medical Bills",
        publisher: { "@id": "https://lowermymedicalbills.com/#organization" },
        inLanguage: "en-US",
      },
    ],
  };

  return (
      <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <RouteScripts adsenseClient={adsenseClient} gaMeasurementId={gaMeasurementId} />
        <SidebarNav />
        <div className="app-main">
          <main className="main-content">{children}</main>
        <footer className="footer">
          <div className="footer-container">
            <div className="footer-content">
              <p>&copy; 2026 Lower My Medical Bills. All rights reserved.</p>
              <nav className="footer-nav" aria-label="Footer navigation">
                <Link href="/privacy">Privacy Policy</Link>
                <span className="separator">|</span>
                <Link href="/terms">Terms of Use</Link>
                <span className="separator">|</span>
                <Link href="/disclaimer">Disclaimer</Link>
                <span className="separator">|</span>
                <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>
                <span className="separator">|</span>
                <Link href="/templates">Templates</Link>
                <span className="separator">|</span>
                <Link href="/fair-price">Bill Checker</Link>
                <span className="separator">|</span>
                <Link href="/procedures">Procedure Costs</Link>
                <span className="separator">|</span>
                <Link href="/denial-codes">Denial Codes</Link>
                <span className="separator">|</span>
                <Link href="/editorial-policy">Editorial Policy</Link>
                <span className="separator">|</span>
                <Link href="/sources">Sources</Link>
                <span className="separator">|</span>
                <Link href="/contact">Contact</Link>
                <span className="separator">|</span>
                <Link href="/about">About</Link>
              </nav>
            </div>
          </div>
        </footer>
        </div>
      </body>
    </html>
  );
}

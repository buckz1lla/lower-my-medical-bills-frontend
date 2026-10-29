import { Inter } from "next/font/google";
import Link from "next/link";
import MobileNav from "@/components/MobileNav";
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
      <html lang="en" className={inter.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <RouteScripts adsenseClient={adsenseClient} gaMeasurementId={gaMeasurementId} />
        <header className="header">
          <div className="header-container">
            <Link href="/" className="logo">
              <span className="logo-mark" aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="34" height="34" rx="8" fill="#4f46e5" />
                  <rect x="9" y="11" width="3.4" height="14" rx="1.2" fill="#ffffff" />
                  <rect x="15.3" y="15" width="3.4" height="10" rx="1.2" fill="#ffffff" />
                  <rect x="21.6" y="19" width="3.4" height="6" rx="1.2" fill="#ffffff" />
                </svg>
              </span>
              <div className="logo-text">
                <h1>
                  <span className="logo-word-strong">lowermy</span>medicalbills
                </h1>
                <span className="logo-tagline">EOB Review · Appeal Guidance</span>
              </div>
            </Link>
            <nav className="nav" aria-label="Main navigation">
              <Link href="/">Home</Link>
              <Link href="/guides">Guides</Link>
              <Link href="/fair-price">Bill Checker</Link>
              <Link href="/templates">Templates</Link>
              <Link href="/about">About</Link>
              <Link href="/analyzer" className="nav-link-primary">
                Start Review
              </Link>
            </nav>
            <MobileNav />
          </div>
        </header>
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
      </body>
    </html>
  );
}

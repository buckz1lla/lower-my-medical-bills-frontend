import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Lower My Medical Bills",
  description: "How Lower My Medical Bills handles uploaded documents and usage data.",
  alternates: { canonical: "https://lowermymedicalbills.com/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="content-page">
      <section className="content-card">
        <h1>Privacy Policy</h1>
        <p>
          We built this tool to handle your medical billing documents with as little data
          retention as possible. We do not sell your data, and we avoid collecting personal
          information we do not need.
        </p>

        <h2>Your uploaded file is never stored</h2>
        <p>
          When you upload an EOB, it is analyzed in memory and never written to our disk.
          The only thing we keep from the raw file is an irreversible SHA-256 fingerprint
          (a one-way hash) so that if you upload the same file again, we recognize it and
          do not charge you twice. That fingerprint cannot be turned back into your document.
        </p>

        <h2>Analysis results auto-delete</h2>
        <ul>
          <li>The parsed results of your analysis are automatically and permanently deleted 24 hours after upload.</li>
          <li>You can delete an analysis yourself at any time from the &ldquo;Pick up where you left off&rdquo; list on the analyzer page.</li>
          <li>Files are transmitted over encrypted HTTPS.</li>
          <li>We do not share your billing data with any third party.</li>
        </ul>

        <h2>What we do retain</h2>
        <p>
          To keep the service reliable and prevent abuse, we retain anonymized operational
          logs and payment records (handled by our payment processor). Payment records are
          tied to the file fingerprint described above, not to the contents of your document.
        </p>

        <h2>Email addresses</h2>
        <p>
          You do not need to give an email address to use the analyzer. If you enter one on a
          results page to get reminders, we store it with a reference to that analysis and its
          estimated savings total. If you buy the toolkit, the email address you give at checkout
          is held with the payment record so that your access can be restored. To have your email
          address removed, <Link href="/contact">contact us</Link>.
        </p>

        <h2>Cookies, analytics and advertising</h2>
        <ul>
          <li>
            <strong>Google Analytics.</strong> We use Google Analytics to see how many people visit
            and which pages they read. It sets cookies and collects information such as your
            device, browser and approximate location.
          </li>
          <li>
            <strong>Our own usage events.</strong> We record events such as an upload starting, a
            results page being viewed or a checkout starting. An event can include a random
            analysis ID, the file type and size, the number and type of flagged items, the
            estimated savings total and your browser type. It does not include your file, its name
            or the amounts and services on your claims.
          </li>
          <li>
            <strong>Advertising.</strong> Guides and information pages may show ads from Google
            AdSense. Google and its partners use cookies to serve ads based on your visits to this
            and other websites. You can turn off personalized ads in{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
              Google&rsquo;s Ads Settings
            </a>
            . Ads are not loaded on the analyzer or on results pages.
          </li>
        </ul>

        <h2>Your control</h2>
        <p>
          You can remove your analysis at any time, and anything you do not delete is purged
          automatically within 24 hours. For any additional privacy request or question, use the{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </section>
    </main>
  );
}

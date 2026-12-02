import Link from "next/link";

export default function AnalyzerDetails() {
  return (
    <div className="content-page">
      <section className="content-card" aria-labelledby="analyzer-details-heading">
        <h2 id="analyzer-details-heading">How the EOB review works</h2>
        <p>
          The analyzer reads the claim lines on your Explanation of Benefits and compares them
          against a set of common billing and claim-processing patterns. It is automated. Anything
          it flags is a question to check with your insurer or provider, not a finding that your
          bill is wrong.
        </p>

        <h2>What it checks</h2>
        <ul>
          <li>
            <strong>Denial and adjustment codes.</strong> Reason codes on a claim line are matched
            to a plain-English explanation of why the payment was reduced or denied.
          </li>
          <li>
            <strong>Possible duplicate charges.</strong> The same service billed more than once on
            the same date.
          </li>
          <li>
            <strong>Out-of-network processing.</strong> Lines processed out-of-network, including
            labs, anesthesia and other providers you may not have chosen, and situations where
            federal surprise-billing protections may apply.
          </li>
          <li>
            <strong>Denied lines.</strong> Denied services that may be worth appealing.
          </li>
          <li>
            <strong>Billed versus allowed amounts.</strong> Lines where the billed amount is far
            above the amount your plan allowed.
          </li>
          <li>
            <strong>Coding patterns.</strong> Code pairs that are normally billed together as one
            service, and modifiers that change how a service is paid.
          </li>
          <li>
            <strong>Coordination of benefits and prior authorization.</strong> Denials tied to
            another insurance policy, or to a missing authorization or referral.
          </li>
        </ul>

        <h2>What you get, and what costs money</h2>
        <p>
          The review is free and needs no account. It shows a claim summary with totals, the
          flagged items with a confidence rating for each, and a checklist of what to verify
          before you act. An optional appeal prep toolkit, with a downloadable appeal package,
          phone scripts for your insurer and provider, and step-by-step appeal documents, is
          available for a one-time payment. The price is shown on your results page before
          checkout, and there is no subscription. See the <Link href="/terms">Terms of Use</Link>{" "}
          for refunds.
        </p>

        <h2>Files that work</h2>
        <ul>
          <li>
            <strong>PDF.</strong>{" "}
            PDFs with selectable text, such as one downloaded from your
            insurer&rsquo;s member portal, work best. A PDF that is only a scanned image may not
            be readable.
          </li>
          <li>
            <strong>Photo (JPG or PNG).</strong> Photos are read with text recognition, which can
            misread numbers. Use a flat, well-lit photo and check the totals against your paper
            EOB.
          </li>
          <li>
            <strong>CSV.</strong>{" "}
            A claims export from your insurer&rsquo;s portal.
          </li>
        </ul>
        <p>
          Excel files are not supported yet. Save the sheet as a CSV first. If a file cannot be
          read clearly, the results may be incomplete, so compare them with your original
          document.
        </p>

        <h2>Limits</h2>
        <ul>
          <li>
            It only sees the document you upload. It has no access to your plan documents, your
            provider&rsquo;s records, your claims history or your insurer&rsquo;s systems.
          </li>
          <li>
            Results depend on how clearly the file can be read. Compare every amount with your
            original EOB before you act on it.
          </li>
          <li>
            Dollar estimates are rough guides, not amounts you are owed. Outcomes depend on your
            plan and the facts of your claim.
          </li>
          <li>
            Any appeal deadline shown is an estimate based on the date of service. The deadline in
            your denial notice or plan documents is the one that counts.
          </li>
          <li>
            It is not legal, medical or insurance advice. See the{" "}
            <Link href="/disclaimer">Disclaimer</Link>.
          </li>
        </ul>

        <h2>Privacy</h2>
        <ul>
          <li>Your file is sent over encrypted HTTPS and analyzed in memory. It is not saved.</li>
          <li>
            A one-way fingerprint of the file is kept so that uploading the same file again is
            recognized and you are not charged twice. It cannot be turned back into your document.
          </li>
          <li>
            The parsed results are deleted automatically 24 hours after upload. You can delete
            them sooner from the &ldquo;Pick up where you left off&rdquo; list on this page.
          </li>
          <li>
            That list is stored in your own browser, so it only appears on the device you used.
          </li>
        </ul>
        <p>
          Full details are in the <Link href="/privacy">Privacy Policy</Link>. New to EOBs? Start
          with <Link href="/guides/what-is-an-eob-and-how-to-read-it">how to read an EOB</Link>.
        </p>
      </section>
    </div>
  );
}

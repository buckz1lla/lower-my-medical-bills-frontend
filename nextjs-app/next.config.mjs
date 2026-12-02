import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = dirname(fileURLToPath(import.meta.url));

// Google Analytics and AdSense need these hosts; without them the browser blocks
// analytics requests and ad frames. Lists follow Google's published CSP guidance.
const googleScriptHosts = [
  "https://www.googletagmanager.com",
  "https://*.googlesyndication.com",
  "https://*.adtrafficquality.google",
  "https://www.googletagservices.com",
  "https://fundingchoicesmessages.google.com",
].join(" ");

const googleConnectHosts = [
  "https://www.googletagmanager.com",
  "https://*.google-analytics.com",
  "https://*.google.com",
  "https://*.g.doubleclick.net",
  "https://*.googlesyndication.com",
  "https://*.adtrafficquality.google",
].join(" ");

const googleFrameHosts = [
  "https://www.googletagmanager.com",
  "https://*.doubleclick.net",
  "https://*.googlesyndication.com",
  "https://*.adtrafficquality.google",
  "https://www.google.com",
].join(" ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline' ${googleScriptHosts}`,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: https:",
      `connect-src 'self' https://api.lowermymedicalbills.com ${googleConnectHosts}`,
      `frame-src ${googleFrameHosts}`,
      "object-src 'none'",
      "base-uri 'self'",
    ].join("; "),
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: rootDir,
  },
  async redirects() {
    return [
      { source: "/procedures/:path*", destination: "/fair-price", permanent: false },
      // Short guides merged into the fuller guides that cover the same topic.
      {
        source: "/guides/why-am-i-paying-after-deductible-met",
        destination: "/guides/deductible-copay-coinsurance-out-of-pocket-max-difference",
        permanent: true,
      },
      {
        source: "/guides/out-of-pocket-maximum-not-applied-correctly",
        destination: "/guides/deductible-copay-coinsurance-out-of-pocket-max-difference",
        permanent: true,
      },
      {
        source: "/guides/appeal-prior-authorization-denial",
        destination: "/guides/denied-claim-after-prior-authorization",
        permanent: true,
      },
      {
        source: "/guides/deductible-copay-out-of-pocket-explained",
        destination: "/guides/deductible-copay-coinsurance-out-of-pocket-max-difference",
        permanent: true,
      },
      {
        source: "/guides/surprise-out-of-network-bills",
        destination: "/guides/balance-billing-explained-when-it-may-be-illegal",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;

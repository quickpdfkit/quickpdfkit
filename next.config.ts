import type { NextConfig } from "next";
import { toolRedirectRules } from "./config/redirects";

const localePattern = "es|ar|fr|pt|hi";

/**
 * Static security headers for the App Router site.
 *
 * A nonce CSP would force every page to dynamic rendering. These headers stay
 * in `headers()` so the site can remain static on Vercel.
 *
 * script-src keeps Next.js inline bootstrap and the gtag snippet ('unsafe-inline'),
 * AdSense ('unsafe-eval' plus Google script hosts), and PDF.js
 * ('wasm-unsafe-eval', blob workers). frame-src / connect-src / img-src allow
 * AdSense creatives, SafeFrames, and analytics beacons. In-browser tools also
 * need data: and blob: for previews, signatures, and PDF.js workers.
 *
 * Strict-Transport-Security is omitted on purpose. Vercel already sends HSTS.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  [
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' blob:",
    "https://*.googlesyndication.com",
    "https://*.safeframe.googlesyndication.com",
    "https://*.googleadservices.com",
    "https://*.googletagservices.com",
    "https://*.google.com",
    "https://*.gstatic.com",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://*.googletagmanager.com",
    "https://*.adtrafficquality.google",
    "https://*.doubleclick.net",
    "https://*.g.doubleclick.net",
    "https://*.googleapis.com",
    "https://*.2mdn.net",
  ].join(" "),
  [
    "style-src 'self' 'unsafe-inline'",
    "https://fonts.googleapis.com",
    "https://*.gstatic.com",
    "https://*.googlesyndication.com",
  ].join(" "),
  [
    "img-src 'self' data: blob: https:",
  ].join(" "),
  "font-src 'self' data: https://fonts.gstatic.com https://*.gstatic.com",
  [
    "connect-src 'self' data: blob:",
    "https://*.google.com",
    "https://*.googleapis.com",
    "https://*.gstatic.com",
    "https://*.googlesyndication.com",
    "https://*.googleadservices.com",
    "https://*.doubleclick.net",
    "https://*.g.doubleclick.net",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://*.googletagmanager.com",
    "https://*.adtrafficquality.google",
    "https://*.googleusercontent.com",
    "https://*.googlevideo.com",
    "https://*.2mdn.net",
  ].join(" "),
  [
    "frame-src 'self' blob:",
    "https://*.googlesyndication.com",
    "https://*.safeframe.googlesyndication.com",
    "https://*.doubleclick.net",
    "https://*.g.doubleclick.net",
    "https://*.google.com",
    "https://*.adtrafficquality.google",
    "https://*.googleadservices.com",
    "https://*.googletagmanager.com",
  ].join(" "),
  "worker-src 'self' blob:",
  "media-src 'self' data: blob: https://*.googlesyndication.com https://*.g.doubleclick.net https://*.googlevideo.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const permissionsPolicy = [
  "accelerometer=()",
  "ambient-light-sensor=()",
  "bluetooth=()",
  "camera=()",
  "clipboard-read=(self)",
  "clipboard-write=(self)",
  "display-capture=()",
  "document-domain=()",
  "fullscreen=(self)",
  "geolocation=()",
  "gyroscope=()",
  "hid=()",
  "idle-detection=()",
  "interest-cohort=()",
  "magnetometer=()",
  "microphone=()",
  "midi=()",
  "payment=()",
  "picture-in-picture=()",
  "publickey-credentials-get=()",
  "screen-wake-lock=()",
  "serial=()",
  "usb=()",
  "web-share=()",
  "xr-spatial-tracking=()",
].join(", ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: permissionsPolicy },
];

const nextConfig: NextConfig = {
  async redirects() {
    // www.quickpdfkit.com is attached to the Vercel project with no redirect
    // target. This host rule sends it to the apex. The apex domain has no
    // redirect back to www, so the rule cannot loop.
    const locale = `/:locale(${localePattern})`;
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.quickpdfkit.com" }],
        destination: "https://quickpdfkit.com/:path*",
        permanent: true,
      },
      ...toolRedirectRules(),
      { source: `${locale}/tools/:path*`, destination: "/tools/:path*", permanent: true },
      { source: `${locale}/tools`, destination: "/tools", permanent: true },
      { source: `${locale}/blog/:path*`, destination: "/blog/:path*", permanent: true },
      { source: `${locale}/blog`, destination: "/blog", permanent: true },
      { source: `${locale}/about/:path*`, destination: "/about/:path*", permanent: true },
      { source: `${locale}/about`, destination: "/about", permanent: true },
      { source: `${locale}/contact`, destination: "/contact", permanent: true },
      { source: `${locale}/privacy-policy`, destination: "/privacy-policy", permanent: true },
      { source: `${locale}/cookies`, destination: "/cookies", permanent: true },
      { source: `${locale}/terms-conditions`, destination: "/terms-conditions", permanent: true },
      { source: `${locale}/faq`, destination: "/faq", permanent: true },
      { source: `${locale}/feature`, destination: "/feature", permanent: true },
      { source: `${locale}/how-we-test`, destination: "/how-we-test", permanent: true },
      { source: `${locale}/:toolId`, destination: "/tools/:toolId", permanent: true },
      { source: locale, destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;

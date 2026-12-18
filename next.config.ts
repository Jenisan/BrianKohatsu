import type { NextConfig } from "next";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://app.gigtools.net${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "frame-src https://app.gigtools.net",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // Addresses from the old Weebly site, so existing links and search results keep working
  async redirects() {
    return [
      ["/index.html", "/"],
      ["/calendar.html", "/#shows"],
      ["/store.html", "/#store"],
      ["/media.html", "/#watch"],
      ["/contact.html", "/#book"],
      ["/corporate.html", "/#rooms"],
      ["/secret-asian-man.html", "/#album"],
      ["/clients.html", "/clients"],
      ["/epk--event-planners.html", "/press"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;

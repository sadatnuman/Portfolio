import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Hide the Next.js "N" dev badge in `npm run dev` (it never shows on the live site).
  devIndicators: false,
  images: { formats: ["image/avif", "image/webp"] },
  // Short, shareable CV link: /cv opens the PDF on Google Drive.
  async redirects() {
    return [
      {
        source: "/cv",
        destination: "https://drive.google.com/file/d/1b19kNNy8b4txH8GtFEFNpIq__-BmNWRd/view?usp=sharing",
        permanent: false,
      },
      { source: "/resume", destination: "/cv", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;

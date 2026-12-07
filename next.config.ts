import type { NextConfig } from "next";

/** Host of the Cloudflare R2 bucket's public (custom-domain) URL. */
const r2Host = (() => {
  try {
    return process.env.NEXT_PUBLIC_R2_PUBLIC_URL
      ? new URL(process.env.NEXT_PUBLIC_R2_PUBLIC_URL).hostname
      : "";
  } catch {
    return "";
  }
})();

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["192.168.31.9"],
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.lnatexamindia.com" }],
        destination: "https://lnatexamindia.com/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    // Next 16 only serves qualities on this allowlist (default [75]); anything
    // else passed to <Image quality> is snapped to the nearest entry.
    qualities: [45, 60, 70, 75],
    // AVIF is typically 30-50% smaller than WebP at the same visual quality.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // Cloudflare R2 (site images)
      ...(r2Host ? [{ protocol: "https" as const, hostname: r2Host }] : []),
      { protocol: "https", hostname: "**.r2.dev" },
      {
        protocol: "https",
        hostname: "**.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      // Cloudinary stays allowed until every old URL has been migrated.
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        // Site images rarely change: let browsers and the CDN keep them for 30 days.
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
  async redirects() {
    return [
      // Old pages that depended on the removed Laravel backend.
      { source: "/coming-soon", destination: "/category/jewellery", permanent: true },
      { source: "/products", destination: "/category/jewellery", permanent: true },
      { source: "/products/:path*", destination: "/category/jewellery", permanent: true },
    ];
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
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

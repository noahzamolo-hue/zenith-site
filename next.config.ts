import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Send www to the bare domain so Google sees one copy of each page.
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.zenithfacilitymanagement.com.au' }],
        destination: 'https://zenithfacilitymanagement.com.au/:path*',
        permanent: true,
      },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;

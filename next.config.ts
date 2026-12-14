import type { NextConfig } from "next";

const PRIVATE_SECURITY_HEADERS = [
  {
    key: "X-Robots-Tag",
    value: "noindex, nofollow",
  },
  {
    key: "Cache-Control",
    value: "private, no-store",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/workspace/:path*",
        headers: PRIVATE_SECURITY_HEADERS,
      },
      {
        source: "/interview/:path*",
        headers: PRIVATE_SECURITY_HEADERS,
      },
      {
        source: "/sign-in",
        headers: PRIVATE_SECURITY_HEADERS,
      },
      {
        source: "/api/private/:path*",
        headers: PRIVATE_SECURITY_HEADERS,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/published/:path*",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/interview",
        destination: "/workspace/interview",
        permanent: false,
      },
      {
        source: "/interview/:path+",
        destination: "/workspace/interview/:path+",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;

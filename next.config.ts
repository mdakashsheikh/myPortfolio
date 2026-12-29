import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Send the old address to the current one so Google ranks a single URL.
  redirects: async () => [
    {
      source: "/:path*",
      has: [{ type: "host", value: "my-portfolio-iota-two-84.vercel.app" }],
      destination: "https://akash-sheikh.vercel.app/:path*",
      permanent: true,
    },
  ],
};

export default nextConfig;

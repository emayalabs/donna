import type { NextConfig } from "next";

const backendUrl = process.env.BACKEND_URL ?? "http://localhost:8000";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      // Dev convenience: the frontend talks to the backend at /api/* (FastAPI
      // routes live at the root). In production Caddy handles /api before
      // requests ever reach Next.js, so this rewrite is a no-op there.
      {
        source: "/api/:path*",
        destination: `${backendUrl}/:path*`,
      },
    ];
  },
};

export default nextConfig;

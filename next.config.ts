import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "gwqfkiqsguhsjvbnfcjj.supabase.co",
      },
    ],
  },
}

export default nextConfig

import type { NextConfig } from "next";
import { securityHeaders } from "./lib/security-headers.mjs";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    // The Worker computes script hashes from the final HTML. Local Next development
    // allows its own inline bootstrap; the Worker always replaces this policy.
    return [{ source: "/:path*", headers: Object.entries(securityHeaders(true)).map(([key, value]) => ({ key, value: key === "Content-Security-Policy" && process.env.NODE_ENV === "production" ? value.replace(" 'unsafe-eval'", "") : value })) }];
  },
};

export default nextConfig;

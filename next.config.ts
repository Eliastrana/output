import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            { protocol: "https", hostname: "cdn.sanity.io" },

            // If you need these too:
            { protocol: "https", hostname: "www.sneii.no", pathname: "/**" },

            // This one is suspicious: Sanity CDN is normally cdn.sanity.io, not cdn.sanity.no
            // Keep it only if you actually serve images from there:
            { protocol: "https", hostname: "www.cdn.sanity.no", pathname: "/**" },
        ],
    },
};

export default nextConfig;
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        // Enable image optimization
        unoptimized: false,
        // Allow placeholder images from picsum for development
        remotePatterns: [
            {
                protocol: "https",
                hostname: "picsum.photos",
            },
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
        ],
    },
};

export default nextConfig;

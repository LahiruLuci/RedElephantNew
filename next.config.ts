import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
    /* Phase 5: cap the largest srcset candidate at 1920w. The default list
       goes up to 3840w, so a retina desktop downloaded a 2.34 MB hero
       derivative. No image on this site displays wider than 1920 CSS px,
       so 2048w/3840w candidates were pure waste. */
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
};

export default nextConfig;

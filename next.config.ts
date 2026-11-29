import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents intentionally off: KAYO pages are interactive
  // (auth/library/cart state via a client StoreProvider in the layout) and
  // several routes are dynamic (params/searchParams). Static prerendering
  // of those shells under Cache Components fails the build.
  images: { remotePatterns: [{ protocol: "https", hostname: "covers.openlibrary.org" }] },
};

export default nextConfig;

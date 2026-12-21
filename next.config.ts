import type { NextConfig } from "next"

/** Old static-site URLs mapped to their new homes, so existing links and rankings carry over. */
const legacyRedirects: [string, string][] = [
  ["/index.html", "/"],
  ["/About.html", "/about"],
  ["/Our-Products.html", "/products"],
  ["/PP-Compounds.html", "/products/pp-compounds"],
  ["/ABS-Compounds.html", "/products/abs-compounds"],
  ["/Nylon-PA6-PA66.html", "/products/nylon-pa6-pa66"],
  ["/Glass-Filled-Polypropylene.html", "/products/glass-filled-polypropylene"],
  ["/PBT.html", "/products/pbt"],
  ["/PC-ABS.html", "/products/pc-abs"],
  ["/Testing-Facility.html", "/quality"],
  ["/Estimated-Client.html", "/industries"],
  ["/Gallery.html", "/media"],
  ["/video-gallery.html", "/media"],
  ["/Contact.html", "/contact"],
]

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({ source, destination, permanent: true }))
  },
}

export default nextConfig

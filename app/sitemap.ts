import type { MetadataRoute } from "next"

import { industries } from "@/lib/data/industries"
import { products } from "@/lib/data/products"
import { siteConfig } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/products", "/industries", "/manufacturing", "/quality", "/about", "/media", "/contact"]

  return [
    ...pages.map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...products.map((product) => ({
      url: `${siteConfig.url}/products/${product.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...industries.map((industry) => ({
      url: `${siteConfig.url}/industries/${industry.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}

import { industries } from "@/lib/data/industries"
import { products } from "@/lib/data/products"

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug)
}

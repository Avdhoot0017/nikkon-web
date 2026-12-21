import type { Metadata } from "next"
import { Suspense } from "react"

import { ProductDetail } from "@/components/products/product-detail"
import { DetailSkeleton } from "@/components/shared/detail-skeleton"
import { getProduct } from "@/lib/data/lookup"
import { products } from "@/lib/data/products"

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}

  return {
    title: `${product.name} (${product.chemicalName}) Manufacturer in India`,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { images: [{ url: product.image.src }] },
  }
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <ProductDetail params={params} />
    </Suspense>
  )
}

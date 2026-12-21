import { SectionHeading } from "@/components/shared/section-heading"
import { products } from "@/lib/data/products"

import { ProductExplorerTabs, type ExplorerProduct } from "./product-explorer-tabs"

export function ProductExplorer() {
  const items: ExplorerProduct[] = products.map((product) => ({
    slug: product.slug,
    name: product.name,
    chemicalName: product.chemicalName,
    code: product.code,
    tagline: product.tagline,
    summary: product.summary,
    image: product.image,
    properties: product.properties.slice(0, 4),
    applications: product.applications.slice(0, 6),
    processes: product.processes,
  }))

  return (
    <section className="relative overflow-hidden bg-brand-950 py-20 text-white sm:py-28">
      <div className="bg-grid absolute inset-0 opacity-50" aria-hidden />
      <div className="absolute -top-40 -right-40 size-[520px] rounded-full bg-brand-600/30 blur-3xl" aria-hidden />
      <div className="container-site relative flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            tone="dark"
            eyebrow="Core products"
            title="Six polymer families. Hundreds of possible formulations."
            description="Pick a family to see where it performs, its typical property window and the parts our customers mould with it."
          />
        </div>
        <ProductExplorerTabs products={items} />
      </div>
    </section>
  )
}

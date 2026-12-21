import type { Metadata } from "next"

import { CapabilitiesSection } from "@/components/products/capabilities-section"
import { ComparisonTable } from "@/components/products/comparison-table"
import { MaterialSelector } from "@/components/products/material-selector"
import { ProductCard } from "@/components/products/product-card"
import { ProductsHero } from "@/components/products/products-hero"
import { CtaBand } from "@/components/shared/cta-band"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { products } from "@/lib/data/products"

export const metadata: Metadata = {
  title: "Polymer Compounds & Engineering Plastics",
  description:
    "PP compounds, glass-filled polypropylene, ABS, Nylon PA6/PA66, PBT and PC/ABS compounds from Nikkon Polymers — custom formulated, colour matched and tested in-house in Chakan, Pune.",
  alternates: { canonical: "/products" },
}

export default function ProductsPage() {
  return (
    <>
      <ProductsHero />

      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.slug} delay={(index % 3) * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="selector" className="scroll-mt-24 bg-brand-50/50 py-20 sm:py-24">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading
            eyebrow="Material selector"
            title="Not sure which polymer fits? Start here."
            description="Tick the properties your part needs and see how each polymer family stacks up. Then talk to our team to narrow it down to a grade."
          />
          <MaterialSelector
            products={products.map(({ slug, name, code, tagline }) => ({ slug, name, code, tagline }))}
          />
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading
            eyebrow="Compare"
            title="The six families side by side"
            description="A quick qualitative comparison of typical behaviour. Grade-level data is available on request."
          />
          <div className="overflow-x-auto">
            <ComparisonTable />
          </div>
        </div>
      </section>

      <CapabilitiesSection />
      <CtaBand />
    </>
  )
}

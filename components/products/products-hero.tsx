import Link from "next/link"
import { ArrowRight, ChevronRight } from "lucide-react"

import { BlurText } from "@/components/shared/blur-text"
import { JsonLd } from "@/components/shared/json-ld"
import { Button } from "@/components/ui/button"
import { products } from "@/lib/data/products"
import { breadcrumbJsonLd } from "@/lib/seo"

import { ProductShowcaseStage, type ShowcaseProduct } from "./product-showcase-stage"

const trail = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
]

/** Products page hero: copy on the left, an interactive scrolling wall of compound families on the right. */
export function ProductsHero() {
  const items: ShowcaseProduct[] = products.map((product) => ({
    slug: product.slug,
    name: product.name,
    code: product.code,
    chemicalName: product.chemicalName,
    tagline: product.tagline,
    applications: product.applications.slice(0, 5),
    image: product.image,
  }))

  return (
    <section className="bg-white px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="grid overflow-hidden rounded-[24px] bg-zinc-950 text-white sm:rounded-[32px] lg:h-[calc(100svh-84px)] lg:max-h-[860px] lg:min-h-[620px] lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative z-10 flex flex-col justify-between gap-10 p-6 sm:p-10 lg:p-12">
          <nav aria-label="Breadcrumb">
            <ol className="flex w-fit flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/70">
              {trail.map((crumb, index) => (
                <li key={crumb.href} className="flex items-center gap-1.5">
                  {index > 0 && <ChevronRight className="size-3" aria-hidden />}
                  {index === trail.length - 1 ? (
                    <span aria-current="page" className="font-medium text-white">
                      {crumb.name}
                    </span>
                  ) : (
                    <Link href={crumb.href} className="transition-colors hover:text-white">
                      {crumb.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex flex-col gap-6">
            <span className="font-mono text-[0.68rem] tracking-[0.2em] text-white/60 uppercase">Products · Compound families</span>
            <h1 className="text-4xl leading-[1.04] font-semibold tracking-tight sm:text-5xl xl:text-6xl">
              <BlurText text="Six families. One partner for every part." />
            </h1>
            <p className="max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
              Polymer compounds and engineering plastics — from talc-filled PP to glass-reinforced PA66 and flame-retardant
              PC/ABS — formulated, colour-matched and tested for the way your part is moulded and used.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full bg-white px-6 text-zinc-900 hover:bg-white/90">
                <Link href="#selector">
                  Find the right material <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-white/25 bg-white/5 px-6 text-white hover:bg-white/15 hover:text-white"
              >
                <Link href="/contact?type=sample">Request a sample</Link>
              </Button>
            </div>
          </div>

          <ul className="flex flex-wrap gap-2" aria-label="Compound families">
            {products.map((product) => (
              <li key={product.slug}>
                <Link
                  href={`/products/${product.slug}`}
                  title={product.name}
                  className="inline-flex h-8 items-center rounded-lg border border-white/15 px-2.5 font-mono text-xs font-medium text-white/80 transition-colors hover:border-white hover:bg-white hover:text-zinc-900"
                >
                  {product.code}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <ProductShowcaseStage products={items} />
      </div>
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </section>
  )
}

"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight } from "lucide-react"

import { PropertyBars } from "@/components/products/property-bars"
import { Button } from "@/components/ui/button"
import type { Product } from "@/lib/types"
import { cn } from "@/lib/utils"

export type ExplorerProduct = Pick<
  Product,
  "slug" | "name" | "chemicalName" | "code" | "tagline" | "summary" | "image" | "properties" | "applications" | "processes"
>

export function ProductExplorerTabs({ products }: { products: ExplorerProduct[] }) {
  const [activeSlug, setActiveSlug] = useState(products[0].slug)
  const active = products.find((product) => product.slug === activeSlug) ?? products[0]

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div
        role="tablist"
        aria-label="Polymer families"
        aria-orientation="vertical"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
      >
        {products.map((product) => {
          const selected = product.slug === activeSlug
          return (
            <button
              key={product.slug}
              type="button"
              role="tab"
              id={`tab-${product.slug}`}
              aria-selected={selected}
              aria-controls="product-panel"
              onClick={() => setActiveSlug(product.slug)}
              onMouseEnter={() => setActiveSlug(product.slug)}
              className={cn(
                "group relative flex shrink-0 items-center gap-4 rounded-xl border px-4 py-3 text-left transition-colors lg:py-4",
                selected
                  ? "border-white/20 bg-white text-brand-950"
                  : "border-white/10 bg-white/5 text-white hover:border-white/25 hover:bg-white/10"
              )}
            >
              <span
                className={cn(
                  "flex h-10 min-w-14 items-center justify-center rounded-lg px-2 font-mono text-xs font-semibold",
                  selected ? "bg-brand-700 text-white" : "bg-white/10 text-brand-100"
                )}
              >
                {product.code}
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-semibold whitespace-nowrap">{product.name}</span>
                <span className={cn("hidden text-xs lg:block", selected ? "text-muted-foreground" : "text-brand-200/70")}>
                  {product.chemicalName}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <div
        id="product-panel"
        role="tabpanel"
        aria-labelledby={`tab-${active.slug}`}
        className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid md:grid-cols-2"
          >
            <div className="relative min-h-64 md:min-h-full">
              <Image src={active.image.src} alt={active.image.alt} fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/30 to-transparent" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6">
                <span className="font-mono text-5xl font-semibold text-white/90">{active.code}</span>
                <div className="flex flex-wrap gap-1.5">
                  {active.processes.map((process) => (
                    <span key={process} className="rounded-full bg-white/15 px-2.5 py-1 text-[0.7rem] font-medium backdrop-blur">
                      {process}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 p-6 sm:p-8">
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-bold">{active.name}</h3>
                <p className="text-sm leading-relaxed text-brand-100/80">{active.summary}</p>
              </div>

              <div className="flex flex-col gap-3">
                <p className="font-mono text-[0.65rem] tracking-[0.2em] text-brand-200/70 uppercase">Indicative property window</p>
                <PropertyBars properties={active.properties} tone="dark" />
              </div>

              <div className="flex flex-col gap-3">
                <p className="font-mono text-[0.65rem] tracking-[0.2em] text-brand-200/70 uppercase">Typical applications</p>
                <ul className="flex flex-wrap gap-1.5">
                  {active.applications.map((application) => (
                    <li key={application} className="rounded-md border border-white/10 px-2.5 py-1 text-xs text-brand-100">
                      {application}
                    </li>
                  ))}
                </ul>
              </div>

              <Button asChild className="mt-auto h-11 w-fit rounded-full bg-white px-5 text-brand-800 hover:bg-brand-50">
                <Link href={`/products/${active.slug}`}>
                  Explore {active.name} <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

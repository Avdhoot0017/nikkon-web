import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import type { Product } from "@/lib/types"

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-700/10"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-brand-50">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-lg bg-white/95 px-2.5 py-1 font-mono text-xs font-semibold text-brand-700 shadow-sm">
          {product.code}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-bold text-brand-950">{product.name}</h3>
          <ArrowUpRight className="size-5 shrink-0 text-brand-300 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-700" />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{product.tagline}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {product.gradeFamilies.slice(0, 3).map((family) => (
            <li key={family.name} className="rounded-md bg-brand-50 px-2 py-1 text-[0.7rem] font-medium text-brand-700">
              {family.tag}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  )
}

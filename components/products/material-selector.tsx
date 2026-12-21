"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { LayoutGroup, motion } from "motion/react"
import { ArrowRight, RotateCcw, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { requirements, suitability, type RequirementId } from "@/lib/data/selector"
import { cn } from "@/lib/utils"

type SelectorProduct = { slug: string; name: string; code: string; tagline: string }

const MAX_SCORE = 3

/** Ranks polymer families by how well they cover the requirements the visitor ticks. */
export function MaterialSelector({ products }: { products: SelectorProduct[] }) {
  const [selected, setSelected] = useState<RequirementId[]>(["stiffness", "heat"])

  const ranked = useMemo(() => {
    return products
      .map((product) => {
        const scores = suitability[product.slug]
        const total = selected.reduce((sum, id) => sum + scores[id], 0)
        const match = selected.length ? Math.round((total / (selected.length * MAX_SCORE)) * 100) : 0
        return { ...product, match }
      })
      .sort((a, b) => b.match - a.match)
  }, [products, selected])

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-brand-950">What does your part need?</p>
          <Button variant="ghost" size="sm" onClick={() => setSelected([])} disabled={!selected.length}>
            <RotateCcw data-icon="inline-start" /> Reset
          </Button>
        </div>
        <ToggleGroup
          type="multiple"
          value={selected}
          onValueChange={(value) => setSelected(value as RequirementId[])}
          className="flex w-full flex-wrap justify-start gap-2"
          aria-label="Part requirements"
        >
          {requirements.map((requirement) => (
            <ToggleGroupItem
              key={requirement.id}
              value={requirement.id}
              variant="outline"
              className="h-10 rounded-full! border-brand-100 bg-white px-4 text-sm data-[state=on]:border-brand-700 data-[state=on]:bg-brand-700 data-[state=on]:text-white"
            >
              {requirement.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p className="text-xs leading-relaxed text-muted-foreground">
          First-pass guidance based on typical behaviour of each polymer family. Specific grades — reinforcement, impact
          modification, FR packages — can change the picture, so talk to us before you finalise a material.
        </p>
      </div>

      <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm sm:p-6" aria-live="polite">
        <p className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-brand-600 uppercase">
          <Sparkles className="size-4" /> {selected.length ? "Best matches" : "Select at least one requirement"}
        </p>
        <LayoutGroup>
          <ol className="flex flex-col gap-2">
            {ranked.map((product, index) => {
              const top = index === 0 && selected.length > 0
              return (
                <motion.li
                  layout
                  key={product.slug}
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  className={cn(
                    "rounded-xl border p-3 transition-colors",
                    top ? "border-brand-700 bg-brand-50" : "border-transparent hover:bg-muted/60"
                  )}
                >
                  <Link href={`/products/${product.slug}`} className="flex items-center gap-4">
                    <span
                      className={cn(
                        "flex h-10 min-w-16 items-center justify-center rounded-lg font-mono text-xs font-semibold",
                        top ? "bg-brand-700 text-white" : "bg-brand-50 text-brand-700"
                      )}
                    >
                      {product.code}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <span className="flex items-center justify-between gap-3">
                        <span className="truncate text-sm font-semibold text-brand-950">{product.name}</span>
                        <span className="font-mono text-sm font-semibold text-brand-700 tabular-nums">{product.match}%</span>
                      </span>
                      <span className="h-1.5 overflow-hidden rounded-full bg-brand-50">
                        <motion.span
                          className="block h-full rounded-full bg-gradient-to-r from-brand-700 to-signal"
                          animate={{ width: `${product.match}%` }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </span>
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-brand-300" />
                  </Link>
                </motion.li>
              )
            })}
          </ol>
        </LayoutGroup>
      </div>
    </div>
  )
}

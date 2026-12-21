"use client"

import { motion, useReducedMotion } from "motion/react"

import type { PropertyRange } from "@/lib/types"
import { cn } from "@/lib/utils"

function formatValue(value: number) {
  return Number.isInteger(value) ? value.toString() : value.toFixed(2).replace(/0$/, "")
}

/** Visualises each property's typical min–max window on its own scale. */
export function PropertyBars({
  properties,
  tone = "light",
  className,
}: {
  properties: PropertyRange[]
  tone?: "light" | "dark"
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const dark = tone === "dark"

  return (
    <ul className={cn("flex flex-col gap-4", className)}>
      {properties.map((property, index) => {
        const left = (property.min / property.scaleMax) * 100
        const width = Math.max(((property.max - property.min) / property.scaleMax) * 100, 2)

        return (
          <li key={property.label} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span className={cn("font-medium", dark ? "text-white" : "text-brand-950")}>
                {property.label}
                <span className={cn("ml-2 font-mono text-[0.65rem]", dark ? "text-brand-200/70" : "text-muted-foreground")}>
                  {property.standard}
                </span>
              </span>
              <span className={cn("shrink-0 font-mono text-xs", dark ? "text-signal" : "text-brand-700")}>
                {property.min === property.max
                  ? formatValue(property.min)
                  : `${formatValue(property.min)}–${formatValue(property.max)}`}{" "}
                {property.unit}
              </span>
            </div>
            <div className={cn("relative h-2 overflow-hidden rounded-full", dark ? "bg-white/10" : "bg-brand-50")}>
              <motion.span
                className={cn(
                  "absolute inset-y-0 rounded-full",
                  dark ? "bg-gradient-to-r from-brand-400 to-signal" : "bg-gradient-to-r from-brand-600 to-brand-400"
                )}
                style={{ left: `${left}%` }}
                initial={reduceMotion ? false : { width: 0 }}
                whileInView={{ width: `${width}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

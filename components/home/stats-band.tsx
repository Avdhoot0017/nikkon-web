"use client"

import { useEffect, useRef, useState } from "react"
import { animate, useInView, useReducedMotion } from "motion/react"

import { stats } from "@/lib/data/company"

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const reduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(reduceMotion ? value : 0)

  useEffect(() => {
    if (!inView || reduceMotion) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, reduceMotion, value])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  )
}

/** Key figures card that overlaps the bottom edge of the hero. */
export function StatsBand() {
  return (
    <section aria-label="Nikkon at a glance" className="relative z-10 pt-6 sm:pt-10">
      <div className="container-site">
        <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-2xl shadow-brand-950/10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-1 border-brand-100 p-6 sm:p-8 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0 [&:not(:last-child)]:border-r max-lg:[&:nth-child(2)]:border-r-0"
            >
              <dt className="order-2 text-sm font-semibold text-brand-950 sm:text-base">{stat.label}</dt>
              <dd className="order-1 font-heading text-4xl font-extrabold text-brand-700 sm:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
              <dd className="order-3 text-xs text-muted-foreground sm:text-sm">{stat.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { processSteps } from "@/lib/data/company"
import { cn } from "@/lib/utils"

const STEP_MS = 3500

/** Ten-step compounding flow: a clickable rail plus a detail card that auto-advances while in view. */
export function ProcessTimeline() {
  const [active, setActive] = useState(0)
  const [interacted, setInteracted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: "-120px" })
  const reduceMotion = useReducedMotion()
  const step = processSteps[active]
  const progress = (active / (processSteps.length - 1)) * 100

  useEffect(() => {
    if (!inView || interacted || reduceMotion) return
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % processSteps.length), STEP_MS)
    return () => window.clearTimeout(timer)
  }, [active, inView, interacted, reduceMotion])

  const select = (index: number) => {
    setInteracted(true)
    setActive((index + processSteps.length) % processSteps.length)
  }

  return (
    <div ref={ref} className="flex flex-col gap-10">
      <div className="relative">
        <div className="absolute top-6 right-6 left-6 hidden h-0.5 bg-brand-100 md:block" aria-hidden>
          <motion.div
            className="h-full bg-gradient-to-r from-brand-700 to-signal"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <ol className="relative grid grid-cols-5 gap-y-6 md:grid-cols-10" aria-label="Manufacturing process steps">
          {processSteps.map((item, index) => {
            const done = index < active
            const current = index === active
            return (
              <li key={item.title} className="flex flex-col items-center gap-3 text-center">
                <button
                  type="button"
                  onClick={() => select(index)}
                  aria-current={current ? "step" : undefined}
                  aria-label={`Step ${index + 1}: ${item.title}`}
                  className={cn(
                    "relative flex size-12 items-center justify-center rounded-full border-2 transition-all duration-300 focus-visible:ring-4 focus-visible:ring-brand-200 focus-visible:outline-none",
                    current && "scale-110 border-brand-700 bg-brand-700 text-white shadow-lg shadow-brand-700/30",
                    done && "border-brand-700 bg-white text-brand-700",
                    !current && !done && "border-brand-100 bg-white text-brand-300 hover:border-brand-300"
                  )}
                >
                  {current && <span className="absolute inset-0 animate-ping rounded-full bg-brand-700/20" aria-hidden />}
                  <item.icon className="relative size-5" />
                </button>
                <span
                  className={cn(
                    "hidden text-xs leading-tight font-medium md:block",
                    current ? "text-brand-950" : "text-muted-foreground"
                  )}
                >
                  {item.title}
                </span>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-brand-100 bg-white p-6 shadow-sm sm:p-10">
        <div className="pointer-events-none absolute -right-6 -bottom-16 font-heading text-[12rem] leading-none font-extrabold text-brand-50 select-none" aria-hidden>
          {String(active + 1).padStart(2, "0")}
        </div>
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3 }}
              className="flex max-w-2xl gap-5"
            >
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-700 text-white">
                <step.icon className="size-7" />
              </span>
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs tracking-[0.2em] text-brand-600 uppercase">
                  Step {active + 1} of {processSteps.length}
                </span>
                <h3 className="text-2xl font-bold text-brand-950">{step.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex gap-2">
            <Button variant="outline" size="icon-lg" className="rounded-full" onClick={() => select(active - 1)} aria-label="Previous step">
              <ChevronLeft />
            </Button>
            <Button size="icon-lg" className="rounded-full" onClick={() => select(active + 1)} aria-label="Next step">
              <ChevronRight />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

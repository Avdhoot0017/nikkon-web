"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowRight, BadgeCheck, Pause, Play } from "lucide-react"

import { BlurText } from "@/components/shared/blur-text"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const SLIDE_MS = 7000

const slides = [
  {
    image: "/images/hero/compounding-plant.webp",
    label: "Compounding",
    title: "Engineering polymers, compounded for performance.",
    description:
      "PP, glass-filled PP, ABS, PA6/PA66, PBT and PC/ABS compounds — formulated to your part, colour-matched and tested in-house.",
  },
  {
    image: "/images/hero/polymer-pellets.webp",
    label: "Custom grades",
    title: "Every compound starts with your application.",
    description:
      "Reinforcement, impact, heat and flow tuned to how your part is moulded and the conditions it has to survive.",
  },
  {
    image: "/images/hero/testing-lab.webp",
    label: "Quality",
    title: "Tested in our lab before it reaches your press.",
    description:
      "MFI, density, ash, mechanical, thermal and colour checks on every lot — so batch fifty moulds like batch one.",
  },
  {
    image: "/images/facility/aerial-chakan.webp",
    label: "Location",
    title: "Minutes from the OEMs and Tier-1s we supply.",
    description:
      "Our Nighoje plant sits opposite Volkswagen in the Chakan auto cluster — close to the moulders who rely on fast supply.",
  },
]

/**
 * Cinematic hero: an inset, rounded photo frame with a slow dolly-in on each
 * slide, and a headline that sharpens word by word from a blur.
 */
export function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const slide = slides[index]

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), [])

  useEffect(() => {
    if (paused || reduceMotion) return
    const timer = window.setTimeout(next, SLIDE_MS)
    return () => window.clearTimeout(timer)
  }, [index, paused, reduceMotion, next])

  return (
    <section className="bg-white px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="relative isolate flex min-h-[640px] flex-col overflow-hidden rounded-[24px] bg-zinc-900 text-white sm:rounded-[32px] lg:h-[calc(100svh-84px)] lg:max-h-[880px] lg:min-h-[600px]">
        {/* Background photo with dolly-in */}
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.image}
            className="absolute inset-0 -z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <motion.div
              className="absolute inset-0"
              initial={reduceMotion ? false : { scale: 1.02 }}
              animate={{ scale: reduceMotion ? 1 : 1.16 }}
              transition={{ duration: SLIDE_MS / 1000 + 1.5, ease: "linear" }}
            >
              <Image
                src={slide.image}
                alt=""
                fill
                preload={index === 0}
                fetchPriority={index === 0 ? "high" : "auto"}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/25 to-black/30" aria-hidden />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/40 via-transparent to-transparent" aria-hidden />

        {/* Top row: credentials */}
        <div className="flex flex-wrap items-start justify-between gap-4 p-5 sm:p-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium backdrop-blur-md">
            <BadgeCheck className="size-4" /> ISO 9001:2015 certified · Chakan, Pune
          </span>
        </div>

        {/* Bottom: headline left, supporting copy right */}
        <div className="mt-auto grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16 lg:p-12">
          <h1 key={index} className="text-[2.5rem] leading-[1.02] font-semibold tracking-tight sm:text-6xl xl:text-[5.25rem]">
            <BlurText text={slide.title} />
          </h1>

          <div className="flex flex-col gap-6 lg:pb-2">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={reduceMotion ? false : { opacity: 0, filter: "blur(8px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(8px)" }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="max-w-md text-base leading-relaxed text-white/80 sm:text-lg"
              >
                {slide.description}
              </motion.p>
            </AnimatePresence>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full bg-white px-6 text-base text-zinc-900 hover:bg-white/90">
                <Link href="/products">
                  Explore compounds <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-white/30 bg-white/10 px-6 text-base text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
              >
                <Link href="/contact?type=sample">Request a sample</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Slide rail */}
        <div className="flex items-center gap-4 border-t border-white/10 px-5 py-4 sm:px-8 lg:px-12">
          <div className="grid flex-1 grid-cols-4 gap-3 sm:gap-6" role="tablist" aria-label="Hero slides">
            {slides.map((item, i) => (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show slide: ${item.label}`}
                onClick={() => setIndex(i)}
                className="group flex flex-col gap-2 text-left"
              >
                <span className="relative h-0.5 w-full overflow-hidden rounded-full bg-white/20">
                  {i < index && <span className="absolute inset-0 bg-white/60" />}
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      className="absolute inset-y-0 left-0 bg-white"
                      initial={{ width: paused || reduceMotion ? "100%" : "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: paused || reduceMotion ? 0 : SLIDE_MS / 1000, ease: "linear" }}
                    />
                  )}
                </span>
                <span
                  className={cn(
                    "hidden font-mono text-[0.68rem] tracking-[0.15em] uppercase transition-colors sm:block",
                    i === index ? "text-white" : "text-white/45 group-hover:text-white/75"
                  )}
                >
                  0{i + 1} · {item.label}
                </span>
              </button>
            ))}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="rounded-full text-white hover:bg-white/10 hover:text-white"
          >
            {paused ? <Play /> : <Pause />}
          </Button>
        </div>
      </div>
    </section>
  )
}

"use client"

import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react"
import { ArrowRight, MousePointerClick, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { Photo } from "@/lib/types"
import { cn } from "@/lib/utils"

export type ShowcaseProduct = {
  slug: string
  name: string
  code: string
  chemicalName: string
  tagline: string
  applications: string[]
  image: Photo
}

/** Per-column scroll direction and loop duration — the middle column runs against the outer two. */
const columns = [
  { animation: "scroll-down", seconds: 40 },
  { animation: "scroll-up", seconds: 35 },
  { animation: "scroll-down", seconds: 28 },
] as const

/** Each column starts on a different product so neighbouring cards never repeat side by side. */
function columnItems(products: ShowcaseProduct[], column: number) {
  const start = column * 2
  return Array.from({ length: 4 }, (_, i) => products[(start + i) % products.length])
}

/**
 * A tilted 3D wall of product cards scrolling in three columns. Hovering pauses a
 * column and spotlights a card; clicking zooms that product to fill the stage.
 */
export function ProductShowcaseStage({ products }: { products: ShowcaseProduct[] }) {
  const reduceMotion = useReducedMotion()
  const [hovered, setHovered] = useState<{ column: number; key: string } | null>(null)
  const [selected, setSelected] = useState<ShowcaseProduct | null>(null)

  // Close button trails the pointer while a product is open.
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const closeX = useSpring(pointerX, { stiffness: 500, damping: 40 })
  const closeY = useSpring(pointerY, { stiffness: 500, damping: 40 })

  const close = useCallback(() => setSelected(null), [])

  useEffect(() => {
    if (!selected) return
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close()
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [selected, close])

  const open = (product: ShowcaseProduct, event: React.MouseEvent) => {
    const bounds = event.currentTarget.closest("[data-stage]")?.getBoundingClientRect()
    if (bounds) {
      pointerX.jump(event.clientX - bounds.left)
      pointerY.jump(event.clientY - bounds.top)
    }
    setHovered(null)
    setSelected(product)
  }

  return (
    <div
      data-stage
      className="relative h-[520px] overflow-hidden sm:h-[600px] lg:h-full"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        pointerX.set(event.clientX - bounds.left)
        pointerY.set(event.clientY - bounds.top)
      }}
    >
      {/* Tilted wall of scrolling columns */}
      <div className="absolute inset-0 [perspective:900px]">
        <div
          className={cn(
            "absolute inset-y-[-20%] left-1/2 grid w-[560px] grid-cols-3 gap-4 transition-opacity duration-500 [transform:translateX(-50%)] sm:w-[640px]",
            "lg:[transform:translateX(-50%)_rotateX(14deg)_rotateY(-15deg)_rotateZ(10deg)]",
            selected && "opacity-0"
          )}
        >
          {columns.map((column, columnIndex) => {
            const items = columnItems(products, columnIndex)
            const paused = Boolean(selected) || hovered?.column === columnIndex || reduceMotion
            return (
              <div key={columnIndex} className="relative overflow-visible">
                <ul
                  className="flex flex-col gap-4"
                  style={{
                    animation: `${column.animation} ${column.seconds}s linear infinite`,
                    animationPlayState: paused ? "paused" : "running",
                  }}
                >
                  {[...items, ...items].map((product, index) => {
                    const key = `${columnIndex}-${index}`
                    const duplicate = index >= items.length
                    const spotlit = hovered?.key === key
                    const dimmed = hovered !== null && !spotlit
                    return (
                      <li key={key} aria-hidden={duplicate}>
                        <button
                          type="button"
                          tabIndex={duplicate ? -1 : 0}
                          onMouseEnter={() => setHovered({ column: columnIndex, key })}
                          onMouseLeave={() => setHovered(null)}
                          onFocus={() => setHovered({ column: columnIndex, key })}
                          onBlur={() => setHovered(null)}
                          onClick={(event) => open(product, event)}
                          aria-label={`Open ${product.name}`}
                          className={cn(
                            "group relative block aspect-[5/8] w-full overflow-hidden rounded-2xl bg-zinc-800 text-left ring-1 ring-white/10 transition-[transform,opacity] duration-300 ease-out focus-visible:outline-none",
                            spotlit && "z-10 scale-[1.08] ring-white/40",
                            dimmed && "opacity-35"
                          )}
                        >
                          <Image src={product.image.src} alt="" fill sizes="280px" className="object-cover" />
                          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" aria-hidden />
                          <span className="absolute top-3 left-3 rounded-md bg-white/90 px-2 py-0.5 font-mono text-[0.68rem] font-semibold text-zinc-900">
                            {product.code}
                          </span>
                          <span className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-4 text-white">
                            <span className="text-base font-semibold">{product.name}</span>
                            <span className="text-xs text-white/65">{product.chemicalName}</span>
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </div>
      </div>

      {/* Expanded product */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key={selected.slug}
            role="dialog"
            aria-modal="false"
            aria-label={selected.name}
            onClick={close}
            className="absolute inset-0 z-20 cursor-none overflow-hidden rounded-[inherit] text-white"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.12 }}
              animate={{ scale: reduceMotion ? 1.12 : 1.2 }}
              transition={{ duration: 6, ease: "linear" }}
            >
              <Image src={selected.image.src} alt={selected.image.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" aria-hidden />

            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 sm:p-10">
              <span className="w-fit rounded-md bg-white px-2.5 py-1 font-mono text-xs font-semibold text-zinc-900">{selected.code}</span>
              <h3 className="text-3xl font-semibold sm:text-4xl">{selected.name}</h3>
              <p className="max-w-lg text-white/80">{selected.tagline}</p>
              <ul className="flex flex-wrap gap-1.5">
                {selected.applications.map((application) => (
                  <li key={application} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs backdrop-blur">
                    {application}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                size="lg"
                className="mt-2 h-11 w-fit cursor-pointer rounded-full bg-white px-5 text-zinc-900 hover:bg-white/90"
                onClick={(event) => event.stopPropagation()}
              >
                <Link href={`/products/${selected.slug}`}>
                  Explore {selected.name} <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
            </div>

            {/* Pointer-following close control; also reachable by keyboard. */}
            <motion.button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                close()
              }}
              aria-label="Close product preview"
              style={{ x: closeX, y: closeY }}
              className="absolute top-0 left-0 -mt-7 -ml-7 flex size-14 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-md"
            >
              <X className="size-6" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {!selected && (
        <p className="pointer-events-none absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-xs text-white/80 backdrop-blur">
          <MousePointerClick className="size-4" /> Hover to pause · click to open
        </p>
      )}
    </div>
  )
}

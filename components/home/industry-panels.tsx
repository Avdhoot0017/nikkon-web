"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, type ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"

import type { Photo } from "@/lib/types"
import { cn } from "@/lib/utils"

type PanelIndustry = {
  slug: string
  name: string
  tagline: string
  image: Photo
  icon: ReactNode
}

/** Horizontal accordion: the hovered or focused panel widens to reveal its details. */
export function IndustryPanels({ industries }: { industries: PanelIndustry[] }) {
  const [active, setActive] = useState(0)

  return (
    <ul className="flex flex-col gap-3 lg:h-[520px] lg:flex-row">
      {industries.map((industry, index) => {
        const open = index === active
        return (
          <li
            key={industry.slug}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            className={cn(
              "group/panel relative min-h-72 overflow-hidden rounded-2xl transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:min-h-0",
              open ? "lg:flex-[3]" : "lg:flex-1"
            )}
          >
            <Link href={`/industries/${industry.slug}`} className="absolute inset-0 flex flex-col justify-end p-6 text-white">
              <Image
                src={industry.image.src}
                alt={industry.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="-z-20 object-cover transition-transform duration-700 group-hover/panel:scale-105"
              />
              {/* Neutral shade keeps text legible; the blue tint fades away on hover to reveal the photo's true colours. */}
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-black/5" aria-hidden />
              <span
                className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950/90 via-brand-900/55 to-brand-800/25 transition-opacity duration-500 group-hover/panel:opacity-0 group-focus-within/panel:opacity-0"
                aria-hidden
              />
              <span className="absolute top-6 left-6 font-mono text-xs text-white/70">0{index + 1}</span>
              <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur">{industry.icon}</span>
              <span
                className={cn(
                  "text-xl font-bold lg:whitespace-nowrap",
                  !open && "lg:rotate-180 lg:text-lg lg:[writing-mode:vertical-rl]"
                )}
              >
                {industry.name}
              </span>
              <span
                className={cn(
                  "grid transition-all duration-500",
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[1fr] lg:grid-rows-[0fr] lg:opacity-0"
                )}
              >
                <span className="overflow-hidden">
                  <span className="mt-2 block max-w-md text-sm leading-relaxed text-white/85">{industry.tagline}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-signal">
                    Explore applications <ArrowUpRight className="size-4" />
                  </span>
                </span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

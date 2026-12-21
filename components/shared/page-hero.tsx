import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { BlurText } from "@/components/shared/blur-text"
import { JsonLd } from "@/components/shared/json-ld"
import { breadcrumbJsonLd } from "@/lib/seo"

type Crumb = { name: string; href: string }

type PageHeroProps = {
  eyebrow: string
  title: string
  description: string
  image: string
  imageAlt?: string
  breadcrumbs: Crumb[]
  children?: React.ReactNode
}

/**
 * Inner-page banner in the same language as the home hero: an inset, rounded
 * photo frame with a slow dolly-in, neutral grading and a blur-reveal title.
 */
export function PageHero({ eyebrow, title, description, image, imageAlt = "", breadcrumbs, children }: PageHeroProps) {
  const trail = [{ name: "Home", href: "/" }, ...breadcrumbs]

  return (
    <section className="bg-white px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="relative isolate flex min-h-[460px] flex-col overflow-hidden rounded-[24px] bg-zinc-900 text-white sm:min-h-[520px] sm:rounded-[32px]">
        <div className="absolute inset-0 -z-20 animate-dolly">
          <Image src={image} alt={imageAlt} fill preload sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/30" aria-hidden />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/45 via-transparent to-transparent" aria-hidden />

        <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-black/20 px-3 py-1.5 text-xs text-white/70 backdrop-blur-md">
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
          <span className="font-mono text-[0.68rem] tracking-[0.2em] text-white/70 uppercase">{eyebrow}</span>
        </div>

        <div className="mt-auto grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-14 lg:p-12">
          <h1 className="max-w-4xl text-4xl leading-[1.04] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            <BlurText text={title} />
          </h1>
          <div className="flex flex-col gap-5 lg:pb-1.5">
            <p className="max-w-md text-base leading-relaxed text-white/80 sm:text-lg">{description}</p>
            {children}
          </div>
        </div>
      </div>
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </section>
  )
}

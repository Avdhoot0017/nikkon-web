import Link from "next/link"
import { ArrowUpRight, CalendarDays } from "lucide-react"

import { ShimmerImage } from "@/components/shared/shimmer-image"
import { Button } from "@/components/ui/button"
import { expoEvent, expoPhotos } from "@/lib/data/media"

/** Endless marquee of exhibition photos. The list is duplicated so the loop is seamless. */
export function MediaStrip() {
  const photos = expoPhotos.filter((photo) => photo.width > photo.height).slice(0, 10)

  return (
    <section className="overflow-hidden bg-brand-950 py-20 text-white sm:py-24">
      <div className="container-site mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="flex max-w-2xl flex-col gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-signal uppercase">
            <CalendarDays className="size-4" /> Events & media
          </span>
          <h2 className="text-3xl font-bold sm:text-4xl">{expoEvent.title}</h2>
          <p className="text-brand-100/80">
            {expoEvent.venue} — {expoEvent.description}
          </p>
        </div>
        <Button asChild className="h-11 w-fit shrink-0 rounded-full bg-white px-5 text-brand-800 hover:bg-brand-50">
          <Link href="/media">
            Photos & videos <ArrowUpRight data-icon="inline-end" />
          </Link>
        </Button>
      </div>

      <div className="group relative flex [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
          {[...photos, ...photos].map((photo, index) => (
            <li
              key={`${photo.src}-${index}`}
              aria-hidden={index >= photos.length}
              className="relative h-56 w-80 shrink-0 overflow-hidden rounded-xl sm:h-64 sm:w-96"
            >
              <ShimmerImage src={photo.src} alt={index >= photos.length ? "" : photo.alt} fill sizes="384px" tone="dark" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

import type { Metadata } from "next"
import { CalendarDays, MapPin, SquarePlay } from "lucide-react"

import { MediaLibrary } from "@/components/media/media-library"
import { CtaBand } from "@/components/shared/cta-band"
import { PageHero } from "@/components/shared/page-hero"
import { Button } from "@/components/ui/button"
import { expoEvent, expoPhotos, videos } from "@/lib/data/media"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Media & Events",
  description:
    "Photos and videos of Nikkon Polymers at the International Plastics Exhibition 2025, Bharat Mandapam, New Delhi.",
  alternates: { canonical: "/media" },
}

export default function MediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Media & events"
        title="Nikkon Polymers in the spotlight"
        description="Moments from the exhibitions and events where we meet the moulders, OEM buyers and partners we work with."
        image="/images/events/expo-2025/08.webp"
        breadcrumbs={[{ name: "Media", href: "/media" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-site flex flex-col gap-10">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-brand-100 bg-brand-50/50 p-6 md:flex-row md:items-center">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold text-brand-950">{expoEvent.title}</h2>
              <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><MapPin className="size-4 text-brand-700" /> {expoEvent.venue}</span>
                <span className="flex items-center gap-1.5"><CalendarDays className="size-4 text-brand-700" /> 2025</span>
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{expoEvent.description}</p>
            </div>
            <Button asChild variant="outline" className="h-11 w-fit shrink-0 rounded-full bg-white px-5">
              <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer">
                <SquarePlay data-icon="inline-start" /> Our YouTube channel
              </a>
            </Button>
          </div>

          <MediaLibrary photos={expoPhotos} videos={videos} />
        </div>
      </section>

      <CtaBand />
    </>
  )
}

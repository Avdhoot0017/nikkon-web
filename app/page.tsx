import { Hero } from "@/components/home/hero"
import { IndustriesShowcase } from "@/components/home/industries-showcase"
import { Intro } from "@/components/home/intro"
import { LocationSpotlight } from "@/components/home/location-spotlight"
import { MediaStrip } from "@/components/home/media-strip"
import { ProductExplorer } from "@/components/home/product-explorer"
import { QualityHighlight } from "@/components/home/quality-highlight"
import { StatsBand } from "@/components/home/stats-band"
import { EnquiryRouter } from "@/components/shared/enquiry-router"
import { ProcessTimeline } from "@/components/shared/process-timeline"
import { SectionHeading } from "@/components/shared/section-heading"

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />
      <Intro />
      <ProductExplorer />
      <IndustriesShowcase />
      <section className="bg-brand-50/40 py-20 sm:py-28">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading
            align="center"
            eyebrow="How we manufacture"
            title="A controlled, ten-step compounding process."
            description="From raw-material inspection to dispatch, every stage is defined, measured and recorded — the foundation of batch-to-batch consistency."
          />
          <ProcessTimeline />
        </div>
      </section>
      <QualityHighlight />
      <LocationSpotlight />
      <MediaStrip />
      <EnquiryRouter />
    </>
  )
}

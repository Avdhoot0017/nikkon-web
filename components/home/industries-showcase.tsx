import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { SectionHeading } from "@/components/shared/section-heading"
import { Button } from "@/components/ui/button"
import { industries } from "@/lib/data/industries"

import { IndustryPanels } from "./industry-panels"

export function IndustriesShowcase() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Industries we serve"
            title="Materials engineered for the parts India builds."
            description="From under-bonnet brackets to washing-machine drums and switchgear housings — our compounds are developed around each sector's real operating conditions."
          />
          <Button asChild variant="outline" className="h-11 w-fit shrink-0 rounded-full px-5">
            <Link href="/industries">
              All industries <ArrowUpRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>

        <IndustryPanels
          industries={industries.map((industry) => ({
            slug: industry.slug,
            name: industry.name,
            tagline: industry.tagline,
            image: industry.image,
            icon: <industry.icon className="size-5" />,
          }))}
        />
      </div>
    </section>
  )
}

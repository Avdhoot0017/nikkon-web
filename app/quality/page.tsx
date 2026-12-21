import type { Metadata } from "next"
import Image from "next/image"
import { ClipboardCheck, FileCheck2, PackageSearch, Settings2 } from "lucide-react"

import { Certifications } from "@/components/about/certifications"
import { CtaBand } from "@/components/shared/cta-band"
import { PageHero } from "@/components/shared/page-hero"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { additionalTests, labInstruments } from "@/lib/data/company"

export const metadata: Metadata = {
  title: "Quality & Laboratory",
  description:
    "Nikkon Polymers' in-house polymer testing laboratory — MFI, UTM, HDT/VSP, impact, density, ash and colour testing to ISO/ASTM methods, under an ISO 9001:2015 certified quality system.",
  alternates: { canonical: "/quality" },
}

const checkpoints = [
  {
    icon: PackageSearch,
    stage: "Incoming",
    title: "Raw-material verification",
    description: "Polymers, fibres, fillers and pigments are checked against specification before release.",
  },
  {
    icon: Settings2,
    stage: "In-process",
    title: "Process monitoring",
    description: "Dosing, temperature profiles and output are monitored and recorded through every run.",
  },
  {
    icon: ClipboardCheck,
    stage: "Final",
    title: "Lot testing",
    description: "Each lot is sampled and tested for the agreed properties and colour before approval.",
  },
  {
    icon: FileCheck2,
    stage: "Dispatch",
    title: "Test report & traceability",
    description: "Approved lots ship with batch identification and a test report linked to production records.",
  },
]

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality & laboratory"
        title="Measured, recorded and proven — every lot."
        description="Our dedicated laboratory supports quality control, product development, colour matching and application-specific evaluation, under an ISO 9001:2015 certified quality management system."
        image="/images/hero/testing-lab.webp"
        breadcrumbs={[{ name: "Quality & Lab", href: "/quality" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading
            eyebrow="Quality checkpoints"
            title="Four gates between raw material and your press"
            description="Quality and customer satisfaction are central to how we operate. Every stage has its own checks and records."
          />
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {checkpoints.map((checkpoint, index) => (
              <li key={checkpoint.title}>
                <Reveal delay={index * 0.06} className="relative flex h-full flex-col gap-4 rounded-2xl border border-brand-100 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-brand-700 text-white">
                      <checkpoint.icon className="size-6" />
                    </span>
                    <span className="font-mono text-xs tracking-[0.2em] text-brand-600 uppercase">{checkpoint.stage}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-brand-950">{checkpoint.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{checkpoint.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-brand-950 py-20 text-white sm:py-24">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading
            tone="dark"
            eyebrow="Our laboratory"
            title="In-house testing equipment"
            description="Real instruments in our Chakan lab, with the test methods they support."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {labInstruments.map((instrument, index) => (
              <li key={instrument.name}>
                <Reveal delay={(index % 4) * 0.05} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-white">
                    <Image
                      src={instrument.image}
                      alt={instrument.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <span className="font-mono text-[0.7rem] text-signal">{instrument.standard}</span>
                    <h3 className="font-semibold">{instrument.name}</h3>
                    <p className="text-sm leading-relaxed text-brand-100/70">{instrument.measures}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 rounded-2xl border border-white/10 p-6 sm:flex-row sm:items-center sm:gap-8">
            <p className="font-mono text-xs tracking-[0.2em] text-brand-200 uppercase">Also in our lab</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {additionalTests.map((test) => (
                <li key={test.name} className="text-sm">
                  <span className="font-semibold">{test.name}</span>
                  <span className="text-brand-100/60"> · {test.standard}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading eyebrow="Certifications" title="Independently certified" />
          <Certifications />
        </div>
      </section>

      <CtaBand
        title="Need test data for your approval?"
        description="Ask for a sample with its test report, or tell us which properties your customer needs to see."
      />
    </>
  )
}

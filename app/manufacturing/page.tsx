import type { Metadata } from "next"
import Image from "next/image"
import { Blend, Cylinder, Factory, PackageCheck, Repeat, Wind } from "lucide-react"

import { LocationSpotlight } from "@/components/home/location-spotlight"
import { CapabilitiesSection } from "@/components/products/capabilities-section"
import { CtaBand } from "@/components/shared/cta-band"
import { PageHero } from "@/components/shared/page-hero"
import { ProcessTimeline } from "@/components/shared/process-timeline"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"

export const metadata: Metadata = {
  title: "Manufacturing & Compounding Process",
  description:
    "How Nikkon Polymers manufactures polymer compounds in Chakan, Pune — controlled raw-material inspection, gravimetric dosing, twin-screw compounding, pelletising, testing and traceable dispatch.",
  alternates: { canonical: "/manufacturing" },
}

const moulding = [
  {
    icon: Factory,
    title: "Injection moulding",
    description: "Compounds tuned for flow length, cycle time, shrinkage and surface finish — from thin-wall housings to thick structural brackets.",
    image: "/images/manufacturing/injection-moulding.webp",
  },
  {
    icon: Cylinder,
    title: "Extrusion",
    description: "Melt strength and output stability for profiles, sheets and pipes, with consistent colour along the run.",
    image: "/images/manufacturing/raw-material-store.webp",
  },
  {
    icon: Wind,
    title: "Blow moulding",
    description: "Polyolefin grades balanced for parison stability, wall distribution and drop impact in containers and ducts.",
    image: "/images/industries/consumer-household.webp",
  },
]

const controls = [
  { icon: Blend, title: "Formulation control", description: "Approved recipes with gravimetric dosing keep every component at its specified ratio." },
  { icon: Repeat, title: "Batch-to-batch consistency", description: "Defined temperature profiles and in-process checks hold the compound within specification, lot after lot." },
  { icon: PackageCheck, title: "Traceable packing", description: "Every bag carries batch identification, linked to its test results and raw-material lots." },
]

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing"
        title="Controlled compounding, from raw material to dispatch."
        description="Twin-screw compounding, precise dosing and in-line quality checks — a disciplined process built for repeatable performance in your moulds."
        image="/images/hero/compounding-plant.webp"
        breadcrumbs={[{ name: "Manufacturing", href: "/manufacturing" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading
            eyebrow="Our process"
            title="Ten defined steps. One consistent compound."
            description="Click through each stage to see how a compound is made at our plant."
          />
          <ProcessTimeline />
        </div>
      </section>

      <section className="bg-brand-50/50 py-20 sm:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src="/images/quality/part-inspection.webp" alt="Inspection of moulded plastic components" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <div className="flex flex-col gap-8">
            <SectionHeading
              eyebrow="Process control"
              title="Consistency is engineered, not inspected in."
              description="Quality starts before the extruder runs — with approved formulations, verified raw materials and documented process settings."
            />
            <ul className="flex flex-col gap-6">
              {controls.map((control) => (
                <li key={control.title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white">
                    <control.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-brand-950">{control.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{control.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading
            eyebrow="Processes we serve"
            title="Developed for the way you mould"
            description="Our formulations are commercialised for the three main thermoplastic processing routes."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {moulding.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="group overflow-hidden rounded-2xl border border-brand-100 bg-white">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={item.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-col gap-3 p-6">
                  <item.icon className="size-7 text-brand-700" />
                  <h3 className="text-xl font-bold text-brand-950">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CapabilitiesSection />
      <LocationSpotlight />
      <CtaBand />
    </>
  )
}

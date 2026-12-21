import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { Button } from "@/components/ui/button"
import { pillars } from "@/lib/data/company"
import { siteConfig } from "@/lib/site"

const processes = ["Injection moulding", "Extrusion", "Blow moulding"]

export function Intro() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[5/5]">
            <Image
              src="/images/manufacturing/production-team.webp"
              alt="Technician at work on an Indian manufacturing shop floor"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-4 -bottom-10 w-1/2 overflow-hidden rounded-2xl border-8 border-white shadow-xl sm:-right-8">
            <Image
              src="/images/lab/compound-pellets.webp"
              alt="Black and natural polymer pellets produced at Nikkon"
              width={787}
              height={505}
              className="h-auto w-full"
            />
          </div>
          <div className="absolute top-6 -left-4 flex flex-col gap-1 rounded-2xl bg-brand-700 p-5 text-white shadow-xl sm:-left-8">
            <span className="font-mono text-[0.65rem] tracking-[0.2em] text-brand-200 uppercase">Processes served</span>
            {processes.map((process) => (
              <span key={process} className="flex items-center gap-2 text-sm font-medium">
                <Check className="size-4 text-signal" /> {process}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="order-1 flex flex-col gap-8 lg:order-2">
          <SectionHeading
            eyebrow="Welcome to Nikkon Polymers"
            title="A polymer partner built around your application."
            description="We are a polymer compounding company in Chakan, Pune, developing high-quality, consistent and application-focused plastic materials for automotive, electrical & electronics, appliance, household and agricultural products."
          />
          <p className="leading-relaxed text-muted-foreground">
            Our technical team works with your design and process engineers to understand moulding conditions, specifications
            and end-use demands — then recommends an existing compound or develops a new one, complete with colour.
          </p>

          <ul className="flex flex-wrap gap-2" aria-label="Our values">
            {siteConfig.values.map((value) => (
              <li
                key={value}
                className="rounded-full border border-brand-100 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-brand-700"
              >
                {value}
              </li>
            ))}
          </ul>

          <div className="grid gap-5 sm:grid-cols-2">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.06} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white">
                  <pillar.icon className="size-5" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-brand-950">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Button asChild variant="link" className="w-fit px-0 text-base">
            <Link href="/about">
              More about Nikkon <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

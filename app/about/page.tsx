import type { Metadata } from "next"
import Image from "next/image"
import { Eye, Target } from "lucide-react"

import { Certifications } from "@/components/about/certifications"
import { CtaBand } from "@/components/shared/cta-band"
import { PageHero } from "@/components/shared/page-hero"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { milestones, pillars } from "@/lib/data/company"
import { siteConfig } from "@/lib/site"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Nikkon Polymers India Pvt. Ltd. is an ISO 9001:2015 certified polymer compounding company in Chakan, Pune — developing customised, consistent, application-focused compounds and colour solutions.",
  alternates: { canonical: "/about" },
}

const expertise = [
  "Polymer compounding",
  "Engineering polymer solutions",
  "Polyolefin & TPO compounds",
  "Glass-filled compounds",
  "Engineering nylon compounds",
  "Colour masterbatch solutions",
  "Customised formulations",
  "Application-specific development",
  "Technical support",
  "Quality testing & evaluation",
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Nikkon"
        title="Innovation in plastics, rooted in consistency."
        description="We are a polymer compounding company in Chakan, Pune, focused on delivering high-quality, consistent and application-oriented plastic materials for demanding industrial requirements."
        image="/images/manufacturing/production-team.webp"
        imageAlt="Technician at work on an Indian manufacturing shop floor"
        breadcrumbs={[{ name: "About", href: "/about" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-6">
            <SectionHeading eyebrow="Who we are" title="A compounding partner that starts with your part." />
            <p className="leading-relaxed text-muted-foreground">
              Nikkon Polymers India Pvt. Ltd. (NPIPL) brings together experience in polymer manufacturing, material
              formulation, colour development and technical support to deliver customised polymer solutions for automotive,
              electrical &amp; electronics, white goods, household and agricultural applications.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Our approach combines material expertise, modern twin-screw processing, disciplined quality management and
              hands-on technical support. We study your processing conditions, specification and end-use before we recommend
              — or develop — the compound that fits.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              We keep investing in technology and R&amp;D so that we can respond to changing material requirements, new
              applications and our customers&apos; push for lighter, safer and more cost-effective parts.
            </p>
          </div>
          <Reveal className="flex flex-col gap-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
              <Image src="/images/manufacturing/engineer-shop-floor.webp" alt="Engineer reviewing production data on the shop floor" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-6">
              <p className="mb-4 font-mono text-xs tracking-[0.2em] text-brand-600 uppercase">Our expertise</p>
              <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {expertise.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-brand-950">
                    <span className="size-1.5 rounded-full bg-brand-700" aria-hidden /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-950 py-20 text-white sm:py-24">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10">
            <Eye className="size-10 text-signal" />
            <h2 className="text-3xl font-bold">Our vision</h2>
            <p className="text-lg leading-relaxed text-brand-100/85">
              To become a trusted, technology-driven and innovative polymer solutions partner, delivering high-quality and
              application-focused materials that create long-term value for customers and contribute to the advancement of
              the plastics industry.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10">
            <Target className="size-10 text-signal" />
            <h2 className="text-3xl font-bold">Our mission</h2>
            <p className="text-lg leading-relaxed text-brand-100/85">
              To develop and deliver high-quality, consistent and cost-effective polymer compounds and colour solutions that
              meet or exceed customer requirements — supported by technology, R&amp;D, strong quality management and dedicated
              technical service.
            </p>
          </Reveal>
        </div>
        <div className="container-site mt-12">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-5">
            {siteConfig.values.map((value, index) => (
              <li key={value} className="flex flex-col gap-1 bg-brand-950 p-5 text-center">
                <span className="font-mono text-xs text-signal">0{index + 1}</span>
                <span className="font-heading text-lg font-bold">{value}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading align="center" eyebrow="Our journey" title="Milestones so far" />
          <ol className="relative mx-auto flex max-w-3xl flex-col gap-10 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-px before:bg-brand-100 sm:before:left-1/2">
            {milestones.map((milestone, index) => {
              const right = index % 2 === 1
              return (
                <li key={milestone.title}>
                  <Reveal delay={index * 0.05} className="relative grid grid-cols-[40px_1fr] gap-4 sm:grid-cols-2 sm:gap-12">
                    <span
                      className={cn(
                        "relative z-10 flex size-10 items-center justify-center rounded-full border-4 border-white bg-brand-700 shadow-md sm:absolute sm:left-1/2 sm:-translate-x-1/2",
                        milestone.year === "Next" && "bg-amber"
                      )}
                      aria-hidden
                    />
                    <div className={cn("flex flex-col gap-1.5", right ? "sm:col-start-2" : "sm:text-right")}>
                      <span className="font-heading text-2xl font-extrabold text-brand-700">{milestone.year}</span>
                      <h3 className="text-lg font-semibold text-brand-950">{milestone.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{milestone.description}</p>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="bg-brand-50/50 py-20 sm:py-24">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading eyebrow="Certifications" title="Quality you can verify" />
          <Certifications />
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading eyebrow="Why Nikkon" title="What customers rely on us for" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.06} className="flex flex-col gap-4 rounded-2xl border border-brand-100 p-6">
                <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <pillar.icon className="size-6" />
                </span>
                <h3 className="text-lg font-semibold text-brand-950">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

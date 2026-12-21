import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, BadgeCheck, Hourglass } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { Button } from "@/components/ui/button"
import { labInstruments } from "@/lib/data/company"
import { siteConfig } from "@/lib/site"

/** Bento grid of real lab photos with certification cards. */
export function QualityHighlight() {
  const featured = labInstruments.slice(0, 6)
  const iso = siteConfig.certifications.iso9001

  return (
    <section className="py-20 sm:py-28">
      <div className="container-site flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Quality & laboratory"
            title="Every lot proven in our own lab."
            description="Our in-house laboratory tests flow, density, filler content, mechanical, thermal and colour properties — so you receive material that moulds the same way every time."
          />
          <Button asChild variant="outline" className="h-11 w-fit shrink-0 rounded-full px-5">
            <Link href="/quality">
              Inside our lab <ArrowUpRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>

        <div className="grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-brand-700 p-6 text-white sm:col-span-2 lg:row-span-2">
            <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
            <div className="relative flex items-center gap-3">
              <BadgeCheck className="size-10 text-signal" />
              <div>
                <p className="text-2xl font-bold">{iso.standard}</p>
                <p className="text-sm text-brand-100">Certified quality management system</p>
              </div>
            </div>
            <div className="relative grid grid-cols-[1fr_auto] items-end gap-6">
              <dl className="grid gap-3 text-sm">
                <div>
                  <dt className="font-mono text-[0.65rem] tracking-[0.2em] text-brand-200 uppercase">Certificate no.</dt>
                  <dd className="font-medium">{iso.certificateNo}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.65rem] tracking-[0.2em] text-brand-200 uppercase">Scope</dt>
                  <dd className="text-brand-100">{iso.scope}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.65rem] tracking-[0.2em] text-brand-200 uppercase">Valid until</dt>
                  <dd className="font-medium">{iso.validUntil}</dd>
                </div>
              </dl>
              <div className="relative hidden w-36 rotate-3 overflow-hidden rounded-lg border-4 border-white shadow-2xl sm:block">
                <Image
                  src="/images/certificates/iso-9001-2015.webp"
                  alt="Nikkon Polymers ISO 9001:2015 certificate"
                  width={1020}
                  height={1300}
                  className="h-auto w-full"
                />
              </div>
            </div>
          </Reveal>

          {featured.map((instrument, index) => (
            <Reveal
              key={instrument.name}
              delay={index * 0.06}
              className="group relative overflow-hidden rounded-2xl bg-brand-950"
            >
              <Image
                src={instrument.image}
                alt={instrument.name}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/40 to-transparent" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 text-white">
                <span className="font-mono text-[0.65rem] text-signal">{instrument.standard}</span>
                <span className="font-semibold">{instrument.name}</span>
              </div>
            </Reveal>
          ))}

          <Reveal className="flex flex-col justify-between rounded-2xl border border-dashed border-brand-300 bg-brand-50/60 p-6 sm:col-span-2">
            <div className="flex items-center gap-3">
              <Hourglass className="size-8 text-brand-600" />
              <div>
                <p className="text-lg font-bold text-brand-950">IATF 16949 — in progress</p>
                <p className="text-sm text-muted-foreground">Building towards the automotive quality standard.</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              We are strengthening our systems for automotive OEM and Tier-1 programmes, from process control to traceability.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

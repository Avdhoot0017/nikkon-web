import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { CtaBand } from "@/components/shared/cta-band"
import { PageHero } from "@/components/shared/page-hero"
import { Reveal } from "@/components/shared/reveal"
import { getProduct } from "@/lib/data/lookup"
import { industries } from "@/lib/data/industries"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Polymer compounds for automotive, electrical & electronics, home appliances, consumer and agricultural applications — developed in Chakan, Pune by Nikkon Polymers.",
  alternates: { canonical: "/industries" },
}

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Compounds developed for the way each industry works"
        description="Every sector puts plastics under different stresses — heat, load, fluids, flame, sunlight or simply the demand for a flawless finish. We formulate for those conditions."
        image="/images/manufacturing/injection-moulding.webp"
        breadcrumbs={[{ name: "Industries", href: "/industries" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-site flex flex-col gap-20">
          {industries.map((industry, index) => {
            const reversed = index % 2 === 1
            return (
              <Reveal key={industry.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={cn("relative aspect-[4/3] overflow-hidden rounded-3xl", reversed && "lg:order-2")}>
                  <Image
                    src={industry.image.src}
                    alt={industry.image.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute top-5 left-5 flex size-12 items-center justify-center rounded-xl bg-white text-brand-700 shadow-lg">
                    <industry.icon className="size-6" />
                  </span>
                </div>
                <div className="flex flex-col gap-5">
                  <span className="font-mono text-xs tracking-[0.2em] text-brand-600 uppercase">
                    {String(index + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}
                  </span>
                  <h2 className="text-3xl font-bold text-brand-950 sm:text-4xl">{industry.name}</h2>
                  <p className="text-lg leading-relaxed text-muted-foreground">{industry.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {industry.products.map((slug) => {
                      const product = getProduct(slug)
                      return product ? (
                        <Link
                          key={slug}
                          href={`/products/${slug}`}
                          className="rounded-md bg-brand-50 px-2.5 py-1 font-mono text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-700 hover:text-white"
                        >
                          {product.code}
                        </Link>
                      ) : null
                    })}
                  </div>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="group mt-2 inline-flex w-fit items-center gap-2 font-semibold text-brand-700"
                  >
                    Explore {industry.name.toLowerCase()} applications
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <CtaBand />
    </>
  )
}

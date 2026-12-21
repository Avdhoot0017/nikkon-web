import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"

import { ProductCard } from "@/components/products/product-card"
import { CtaBand } from "@/components/shared/cta-band"
import { PageHero } from "@/components/shared/page-hero"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { industries } from "@/lib/data/industries"
import { getIndustry, getProduct } from "@/lib/data/lookup"
import { cn } from "@/lib/utils"

export async function IndustryDetail({ params }: Pick<PageProps<"/industries/[slug]">, "params">) {
  const { slug } = await params
  const industry = getIndustry(slug)
  if (!industry) notFound()

  const recommended = industry.products.map(getProduct).filter((product) => product !== undefined)
  const others = industries.filter((item) => item.slug !== industry.slug)

  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={industry.name}
        description={industry.summary}
        image={industry.image.src}
        imageAlt={industry.image.alt}
        breadcrumbs={[
          { name: "Industries", href: "/industries" },
          { name: industry.name, href: `/industries/${industry.slug}` },
        ]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-6">
            <SectionHeading eyebrow="Overview" title={industry.tagline} />
            {industry.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
          <aside className="flex h-fit flex-col gap-4 rounded-2xl bg-brand-950 p-6 text-white sm:p-8 lg:sticky lg:top-28">
            <industry.icon className="size-10 text-signal" />
            <h3 className="text-xl font-bold">Developing a part for {industry.name.toLowerCase()}?</h3>
            <p className="text-sm leading-relaxed text-brand-100/80">
              Send us the drawing, the material specification or the grade you use today. We&apos;ll suggest a compound and a trial plan.
            </p>
            <Button asChild className="h-11 rounded-full bg-white text-brand-800 hover:bg-brand-50">
              <Link href={`/contact?type=technical&industry=${industry.slug}`}>
                Talk to our team <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </aside>
        </div>
      </section>

      <section className="bg-brand-50/50 py-20 sm:py-24">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading eyebrow="Challenges we solve" title="What the materials have to withstand" />
          <div className="grid gap-4 sm:grid-cols-2">
            {industry.challenges.map((challenge, index) => (
              <Reveal
                key={challenge.title}
                delay={index * 0.05}
                className="flex gap-5 rounded-2xl border border-brand-100 bg-white p-6 sm:p-8"
              >
                <span className="font-heading text-3xl font-extrabold text-brand-200">{String(index + 1).padStart(2, "0")}</span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold text-brand-950">{challenge.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{challenge.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="Applications" title="Parts moulded with our compounds" />
          <Tabs defaultValue={industry.applications[0]?.area} className="gap-6">
            <TabsList className="h-auto flex-wrap justify-start gap-1 bg-brand-50 p-1">
              {industry.applications.map((group) => (
                <TabsTrigger
                  key={group.area}
                  value={group.area}
                  className="h-9 px-4 data-[state=active]:bg-brand-700 data-[state=active]:text-white"
                >
                  {group.area}
                </TabsTrigger>
              ))}
            </TabsList>
            {industry.applications.map((group) => (
              <TabsContent key={group.area} value={group.area}>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.parts.map((part, index) => (
                    <li
                      key={part}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border border-brand-100 bg-white px-5 py-4 font-medium text-brand-950",
                        "animate-in fade-in slide-in-from-bottom-2 fill-mode-both"
                      )}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <span className="size-2 rounded-full bg-signal" aria-hidden /> {part}
                    </li>
                  ))}
                </ul>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <section className="border-t border-brand-100 bg-brand-50/30 py-20 sm:py-24">
        <div className="container-site flex flex-col gap-10">
          <SectionHeading eyebrow="Recommended materials" title={`Compounds for ${industry.name.toLowerCase()}`} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site flex flex-col gap-4">
          <p className="font-mono text-xs tracking-[0.2em] text-brand-600 uppercase">Other industries</p>
          <div className="flex flex-wrap gap-2">
            {others.map((item) => (
              <Button key={item.slug} asChild variant="outline" className="h-10 rounded-full">
                <Link href={`/industries/${item.slug}`}>
                  <item.icon data-icon="inline-start" /> {item.name}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

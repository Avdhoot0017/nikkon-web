import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CheckCircle2, FileText, Info, Package } from "lucide-react"

import { ProductCard } from "@/components/products/product-card"
import { PropertyBars } from "@/components/products/property-bars"
import { CtaBand } from "@/components/shared/cta-band"
import { FaqList } from "@/components/shared/faq-list"
import { JsonLd } from "@/components/shared/json-ld"
import { PageHero } from "@/components/shared/page-hero"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { SectionNav } from "@/components/shared/section-nav"
import { Button } from "@/components/ui/button"
import { getIndustry, getProduct } from "@/lib/data/lookup"
import { products } from "@/lib/data/products"
import { faqJsonLd } from "@/lib/seo"

const sections = [
  { id: "overview", label: "Overview" },
  { id: "grades", label: "Grade families" },
  { id: "properties", label: "Properties & processing" },
  { id: "applications", label: "Applications" },
  { id: "faq", label: "FAQs" },
]

export async function ProductDetail({ params }: Pick<PageProps<"/products/[slug]">, "params">) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const related = products.filter((item) => item.slug !== product.slug).slice(0, 3)
  const industries = product.industries.map(getIndustry).filter((industry) => industry !== undefined)

  return (
    <>
      <PageHero
        eyebrow={`${product.code} · ${product.chemicalName}`}
        title={product.name}
        description={product.summary}
        image={product.image.src}
        imageAlt={product.image.alt}
        breadcrumbs={[
          { name: "Products", href: "/products" },
          { name: product.name, href: `/products/${product.slug}` },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="h-12 rounded-full bg-white px-6 text-zinc-900 hover:bg-white/90">
            <Link href={`/contact?type=sample&product=${product.slug}`}>
              <Package data-icon="inline-start" /> Request a sample
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 rounded-full border-white/30 bg-white/10 px-6 text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
          >
            <Link href={`/contact?type=technical&product=${product.slug}`}>
              <FileText data-icon="inline-start" /> Request TDS / SDS
            </Link>
          </Button>
        </div>
      </PageHero>

      <SectionNav sections={sections} />

      <section id="overview" className="scroll-mt-32 py-20 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col gap-6">
            <SectionHeading eyebrow="Overview" title={product.tagline} />
            {product.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
            <ul className="flex flex-wrap gap-2 pt-2">
              {product.processes.map((process) => (
                <li key={process} className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700">
                  {process}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl border border-brand-100 bg-brand-50/50 p-6 sm:p-8">
            <h3 className="text-lg font-bold text-brand-950">Why engineers choose it</h3>
            <ul className="flex flex-col gap-5">
              {product.keyBenefits.map((benefit) => (
                <li key={benefit.title} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-700" />
                  <div>
                    <p className="font-semibold text-brand-950">{benefit.title}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="grades" className="scroll-mt-32 bg-brand-950 py-20 text-white sm:py-24">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading
            tone="dark"
            eyebrow="Grade families"
            title={`${product.code} compounds we develop`}
            description="Each family covers a range of formulations. We fine-tune the exact grade to your specification."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {product.gradeFamilies.map((family, index) => (
              <Reveal
                key={family.name}
                delay={index * 0.05}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-white/25"
              >
                <span className="w-fit rounded-md bg-signal/15 px-2 py-1 font-mono text-xs font-medium text-signal">
                  {family.tag}
                </span>
                <h3 className="text-lg font-semibold">{family.name}</h3>
                <p className="text-sm leading-relaxed text-brand-100/75">{family.description}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {family.typicalUses.map((use) => (
                    <li key={use} className="rounded border border-white/10 px-2 py-0.5 text-[0.7rem] text-brand-100/80">
                      {use}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="properties" className="scroll-mt-32 py-20 sm:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-8 rounded-2xl border border-brand-100 p-6 sm:p-8">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold text-brand-950">Indicative property window</h2>
              <p className="flex gap-2 text-sm text-muted-foreground">
                <Info className="mt-0.5 size-4 shrink-0 text-brand-600" />
                Typical range across this family&apos;s grades. Always confirm values against the grade TDS.
              </p>
            </div>
            <PropertyBars properties={product.properties} />
          </div>
          <div className="flex flex-col gap-8 rounded-2xl border border-brand-100 p-6 sm:p-8">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold text-brand-950">Processing guidelines</h2>
              <p className="text-sm text-muted-foreground">Starting points for injection moulding — refine on your machine and tool.</p>
            </div>
            <dl className="divide-y divide-brand-100">
              {product.processing.map((row) => (
                <div key={row.label} className="grid gap-1 py-3.5 sm:grid-cols-[180px_1fr] sm:gap-6">
                  <dt className="text-sm font-semibold text-brand-950">{row.label}</dt>
                  <dd className="font-mono text-sm text-muted-foreground">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="applications" className="scroll-mt-32 bg-brand-50/50 py-20 sm:py-24">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading
            eyebrow="Applications"
            title={`Where ${product.name.replace(/ compounds| blends/i, "")} performs`}
            description="Typical parts our customers mould with this family."
          />
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
            <div className="flex flex-col gap-8">
              <ul className="grid gap-2 sm:grid-cols-2">
                {product.applications.map((application) => (
                  <li key={application} className="flex items-center gap-2.5 rounded-lg bg-white px-4 py-3 text-sm font-medium text-brand-950 shadow-sm ring-1 ring-brand-100">
                    <span className="size-1.5 shrink-0 rounded-full bg-brand-700" aria-hidden />
                    {application}
                  </li>
                ))}
              </ul>
              {industries.length > 0 && (
                <div className="flex flex-col gap-3">
                  <p className="font-mono text-xs tracking-[0.2em] text-brand-600 uppercase">Industries served</p>
                  <div className="flex flex-wrap gap-2">
                    {industries.map((industry) => (
                      <Button key={industry.slug} asChild variant="outline" className="h-10 rounded-full bg-white">
                        <Link href={`/industries/${industry.slug}`}>
                          <industry.icon data-icon="inline-start" /> {industry.name}
                        </Link>
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {product.infographic && (
              <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-sm ring-1 ring-brand-100">
                <Image
                  src={product.infographic.src}
                  alt={product.infographic.alt}
                  width={1671}
                  height={941}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="h-auto w-full rounded-xl"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-32 py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading
            eyebrow="FAQs"
            title={`Questions about ${product.code} compounds`}
            description="Can't find your answer? Our technical team is a call or message away."
          />
          <FaqList faqs={product.faqs} />
        </div>
        <JsonLd data={faqJsonLd(product.faqs)} />
      </section>

      <section className="border-t border-brand-100 py-20 sm:py-24">
        <div className="container-site flex flex-col gap-10">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading eyebrow="Explore more" title="Related compounds" />
            <Button asChild variant="link" className="hidden px-0 sm:inline-flex">
              <Link href="/products">
                All products <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Need a ${product.code} compound for your next part?`}
        description="Share your drawing, specification or a reference grade. We'll recommend a compound and arrange a trial lot."
      />
    </>
  )
}

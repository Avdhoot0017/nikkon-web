import type { Metadata } from "next"
import { Suspense } from "react"

import { IndustryDetail } from "@/components/industries/industry-detail"
import { DetailSkeleton } from "@/components/shared/detail-skeleton"
import { industries } from "@/lib/data/industries"
import { getIndustry } from "@/lib/data/lookup"

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }))
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const industry = getIndustry(slug)
  if (!industry) return {}

  return {
    title: `Polymer Compounds for ${industry.name}`,
    description: industry.summary,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: { images: [{ url: industry.image.src }] },
  }
}

export default function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <IndustryDetail params={params} />
    </Suspense>
  )
}

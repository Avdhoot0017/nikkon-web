import { Skeleton } from "@/components/ui/skeleton"

/** Placeholder shown while a product or industry page streams in after navigation. */
export function DetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <div className="bg-brand-950">
        <div className="container-site flex flex-col gap-6 py-24">
          <Skeleton className="h-3 w-40 bg-white/10" />
          <Skeleton className="h-14 w-3/4 max-w-2xl bg-white/10" />
          <Skeleton className="h-5 w-full max-w-xl bg-white/10" />
        </div>
      </div>
      <div className="container-site grid gap-6 py-20 lg:grid-cols-3">
        <Skeleton className="h-48 lg:col-span-2" />
        <Skeleton className="h-48" />
      </div>
    </div>
  )
}

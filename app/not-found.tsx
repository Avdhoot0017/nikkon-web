import Link from "next/link"
import { ArrowLeft, Search } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-brand-950 py-32 text-white">
      <div className="bg-grid absolute inset-0 opacity-50" aria-hidden />
      <div className="container-site relative flex flex-col items-center gap-6 text-center">
        <span className="font-mono text-sm tracking-[0.3em] text-signal">ERROR 404</span>
        <h1 className="text-4xl font-bold sm:text-6xl">This page didn&apos;t make it through QC.</h1>
        <p className="max-w-xl text-brand-100/80">
          The page you&apos;re looking for has moved or no longer exists. Our new site has a fresh structure — try one of these.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="h-12 rounded-full bg-white px-6 text-brand-800 hover:bg-brand-50">
            <Link href="/">
              <ArrowLeft data-icon="inline-start" /> Back to home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-white/30 bg-transparent px-6 text-white hover:bg-white/10 hover:text-white">
            <Link href="/products">
              <Search data-icon="inline-start" /> Browse products
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

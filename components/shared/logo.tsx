import Image from "next/image"
import Link from "next/link"

import { siteConfig } from "@/lib/site"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center", className)} aria-label={`${siteConfig.shortName} — home`}>
      <Image
        src="/images/brand/logo.webp"
        alt={siteConfig.name}
        width={270}
        height={103}
        className="h-11 w-auto sm:h-12"
        preload
      />
    </Link>
  )
}

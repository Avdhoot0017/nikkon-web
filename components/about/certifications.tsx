import Image from "next/image"
import { BadgeCheck, Expand, Hourglass } from "lucide-react"

import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { siteConfig } from "@/lib/site"

/** ISO certificate (click to enlarge) beside the IATF 16949 in-progress status. */
export function Certifications() {
  const iso = siteConfig.certifications.iso9001

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="grid gap-6 rounded-3xl border border-brand-100 bg-white p-6 sm:grid-cols-[200px_1fr] sm:p-8">
        <Dialog>
          <DialogTrigger asChild>
            <button
              type="button"
              className="group relative overflow-hidden rounded-xl border border-brand-100 shadow-sm"
              aria-label="Enlarge ISO 9001:2015 certificate"
            >
              <Image
                src="/images/certificates/iso-9001-2015.webp"
                alt="ISO 9001:2015 certificate issued to Nikkon Polymers India Pvt. Ltd."
                width={1020}
                height={1300}
                sizes="200px"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-brand-950/0 transition-colors group-hover:bg-brand-950/40">
                <Expand className="size-8 text-white opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
            </button>
          </DialogTrigger>
          <DialogContent className="max-h-[92svh] overflow-y-auto sm:max-w-2xl">
            <DialogTitle>ISO 9001:2015 certificate</DialogTitle>
            <DialogDescription>Certificate no. {iso.certificateNo} · {iso.body}</DialogDescription>
            <Image
              src="/images/certificates/iso-9001-2015.webp"
              alt="ISO 9001:2015 certificate issued to Nikkon Polymers India Pvt. Ltd."
              width={1020}
              height={1300}
              className="h-auto w-full rounded-lg"
            />
          </DialogContent>
        </Dialog>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <BadgeCheck className="size-9 text-brand-700" />
            <div>
              <h3 className="text-2xl font-bold text-brand-950">{iso.standard}</h3>
              <p className="text-sm text-muted-foreground">Quality Management System</p>
            </div>
          </div>
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[0.65rem] tracking-[0.2em] text-brand-600 uppercase">Certificate no.</dt>
              <dd className="font-semibold text-brand-950">{iso.certificateNo}</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.65rem] tracking-[0.2em] text-brand-600 uppercase">Valid until</dt>
              <dd className="font-semibold text-brand-950">{iso.validUntil}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-[0.65rem] tracking-[0.2em] text-brand-600 uppercase">Certification body</dt>
              <dd className="text-brand-950">{iso.body}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-[0.65rem] tracking-[0.2em] text-brand-600 uppercase">Scope</dt>
              <dd className="text-muted-foreground">{iso.scope}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 rounded-3xl border border-dashed border-brand-300 bg-brand-50/60 p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <Hourglass className="size-9 text-brand-600" />
          <div>
            <h3 className="text-2xl font-bold text-brand-950">IATF 16949</h3>
            <p className="text-sm text-muted-foreground">Automotive quality management</p>
          </div>
        </div>
        <p className="leading-relaxed text-muted-foreground">
          Certification is in progress. We are aligning our process controls, traceability and documentation with the
          automotive standard to serve OEM and Tier-1 programmes.
        </p>
        <span className="w-fit rounded-full bg-amber/15 px-3 py-1 text-xs font-semibold text-[#9a6200]">In progress</span>
      </div>
    </div>
  )
}

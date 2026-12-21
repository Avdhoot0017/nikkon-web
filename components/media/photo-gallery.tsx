"use client"

import { useCallback, useState } from "react"
import { Expand } from "lucide-react"

import { Lightbox, ThumbnailStrip } from "@/components/media/lightbox"
import { ShimmerImage } from "@/components/shared/shimmer-image"

type GalleryPhoto = { src: string; alt: string; width: number; height: number }

/** Masonry-style photo grid that opens into a full-screen lightbox. */
export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const current = openIndex === null ? null : photos[openIndex]

  const step = useCallback(
    (delta: number) => setOpenIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length]
  )

  return (
    <>
      <ul className="columns-2 gap-3 sm:columns-3 lg:columns-4 [&>li]:mb-3">
        {photos.map((photo, index) => (
          <li key={photo.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group relative block w-full overflow-hidden rounded-xl focus-visible:ring-4 focus-visible:ring-brand-300 focus-visible:outline-none"
              aria-label={`Open photo ${index + 1}`}
            >
              <ShimmerImage
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="h-auto w-full transition-[opacity,transform] duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/25" aria-hidden />
              <span className="absolute right-3 bottom-3 flex size-9 translate-y-2 items-center justify-center rounded-full bg-white text-zinc-900 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                <Expand className="size-4" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        open={current !== null}
        onClose={() => setOpenIndex(null)}
        index={openIndex ?? 0}
        total={photos.length}
        onStep={step}
        title="International Plastics Exhibition 2025"
        description={current?.alt}
        footer={
          <ThumbnailStrip
            items={photos.map((photo, i) => ({ key: photo.src, src: photo.src, label: `Show photo ${i + 1}` }))}
            activeIndex={openIndex ?? 0}
            onSelect={setOpenIndex}
          />
        }
      >
        {current && (
          <ShimmerImage
            key={current.src}
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="90vw"
            tone="dark"
            wrapperClassName="rounded-xl"
            className="h-auto max-h-[calc(100svh-200px)] w-auto object-contain"
          />
        )}
      </Lightbox>
    </>
  )
}

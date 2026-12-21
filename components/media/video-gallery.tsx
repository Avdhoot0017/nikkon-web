"use client"

import { useCallback, useState } from "react"
import { Play } from "lucide-react"

import { Lightbox, ThumbnailStrip } from "@/components/media/lightbox"
import { ShimmerImage } from "@/components/shared/shimmer-image"

type Video = { id: string; title: string }

const thumbnail = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

/**
 * Featured video beside a playlist. Any video opens a full-screen cinema view;
 * the YouTube player is only loaded once a visitor chooses to watch.
 */
export function VideoGallery({ videos }: { videos: Video[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const current = openIndex === null ? null : videos[openIndex]
  const [featured, ...rest] = videos

  const step = useCallback(
    (delta: number) => setOpenIndex((i) => (i === null ? i : (i + delta + videos.length) % videos.length)),
    [videos.length]
  )

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[1.75fr_1fr] lg:items-start">
        <VideoTile video={featured} onOpen={() => setOpenIndex(0)} />

        <div className="flex flex-col gap-3">
          <p className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">Up next · {rest.length} videos</p>
          <ol className="flex flex-col divide-y divide-zinc-200 border-y border-zinc-200">
            {rest.map((video, i) => (
              <li key={video.id}>
                <PlaylistRow video={video} position={i + 2} onOpen={() => setOpenIndex(i + 1)} />
              </li>
            ))}
          </ol>
        </div>
      </div>

      <Lightbox
        open={current !== null}
        onClose={() => setOpenIndex(null)}
        index={openIndex ?? 0}
        total={videos.length}
        onStep={step}
        title={current?.title ?? "Video"}
        description="Nikkon Polymers on YouTube"
        footer={
          <ThumbnailStrip
            items={videos.map((video) => ({ key: video.id, src: thumbnail(video.id), label: `Play ${video.title}` }))}
            activeIndex={openIndex ?? 0}
            onSelect={setOpenIndex}
            aspect="aspect-video"
          />
        }
      >
        {current && (
          <div className="shimmer-dark relative aspect-video w-full max-w-[min(1280px,calc((100svh-200px)*16/9))] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10">
            <iframe
              key={current.id}
              src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&rel=0&modestbranding=1`}
              title={current.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          </div>
        )}
      </Lightbox>
    </>
  )
}

/** The large featured video with a 16:9 thumbnail (cropping YouTube's letterbox bars). */
function VideoTile({ video, onOpen }: { video: Video; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Play video: ${video.title}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-2xl bg-zinc-900 text-left text-white focus-visible:ring-4 focus-visible:ring-brand-300 focus-visible:outline-none"
    >
      <ShimmerImage
        src={thumbnail(video.id)}
        alt=""
        fill
        tone="dark"
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="object-cover transition-[opacity,transform] duration-700 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" aria-hidden />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="relative flex size-16 items-center justify-center rounded-full bg-white text-zinc-900 shadow-xl transition-transform duration-300 group-hover:scale-110 sm:size-20">
          <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.2s] motion-reduce:hidden" aria-hidden />
          <Play className="relative ml-1 size-7 fill-current" />
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 sm:p-7">
        <span className="font-mono text-[0.68rem] tracking-[0.15em] text-white/60 uppercase">Featured video</span>
        <span className="text-lg font-semibold sm:text-2xl">{video.title}</span>
      </span>
    </button>
  )
}

/** A compact playlist entry: small thumbnail, part number and title. */
function PlaylistRow({ video, position, onOpen }: { video: Video; position: number; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Play video: ${video.title}`}
      className="group flex w-full items-center gap-4 py-3 text-left focus-visible:outline-none"
    >
      <span className="relative aspect-video w-36 shrink-0 overflow-hidden rounded-lg bg-zinc-900 ring-offset-2 group-focus-visible:ring-4 group-focus-visible:ring-brand-300">
        <ShimmerImage
          src={thumbnail(video.id)}
          alt=""
          fill
          tone="dark"
          sizes="144px"
          className="object-cover transition-[opacity,transform] duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/45">
          <span className="flex size-8 items-center justify-center rounded-full bg-white/95 text-zinc-900 shadow transition-transform group-hover:scale-110">
            <Play className="ml-0.5 size-3.5 fill-current" />
          </span>
        </span>
      </span>
      <span className="flex min-w-0 flex-col gap-1">
        <span className="font-mono text-[0.68rem] tracking-[0.15em] text-muted-foreground uppercase">
          Video {String(position).padStart(2, "0")}
        </span>
        <span className="line-clamp-2 text-sm font-medium text-zinc-900 transition-colors group-hover:text-brand-700">{video.title}</span>
      </span>
    </button>
  )
}

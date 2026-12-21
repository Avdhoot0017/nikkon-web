"use client"

import Image, { type ImageProps } from "next/image"
import { useState } from "react"

import { cn } from "@/lib/utils"

type ShimmerImageProps = ImageProps & {
  /** Classes for the wrapper that carries the shimmer while the image loads. */
  wrapperClassName?: string
  tone?: "light" | "dark"
}

/**
 * next/image with a shimmer placeholder that fades out once the image has loaded.
 * Fill images need a positioned parent; the wrapper fills it. Sized images keep
 * their intrinsic aspect ratio, so the shimmer reserves the right space.
 */
export function ShimmerImage({ wrapperClassName, tone = "light", className, onLoad, fill, alt, ...props }: ShimmerImageProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <span
      className={cn(
        "block overflow-hidden",
        fill ? "absolute inset-0" : "relative",
        !loaded && (tone === "dark" ? "shimmer-dark" : "shimmer"),
        wrapperClassName
      )}
    >
      <Image
        {...props}
        fill={fill}
        alt={alt}
        onLoad={(event) => {
          setLoaded(true)
          onLoad?.(event)
        }}
        className={cn("transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0", className)}
      />
    </span>
  )
}

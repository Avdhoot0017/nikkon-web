"use client"

import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

type BlurTextProps = {
  text: string
  className?: string
  /** Seconds before the first word starts. */
  delay?: number
  /** Seconds between words. */
  stagger?: number
}

/** Reveals text word by word, each word sharpening from a blur as it rises into place. */
export function BlurText({ text, className, delay = 0, stagger = 0.07 }: BlurTextProps) {
  const reduceMotion = useReducedMotion()
  const words = text.split(" ")

  return (
    <span className={cn("inline", className)} aria-label={text}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          aria-hidden
          className="inline-block will-change-[filter,transform,opacity]"
          initial={reduceMotion ? false : { opacity: 0, filter: "blur(14px)", y: "0.35em" }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.8, delay: delay + index * stagger, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
          {index < words.length - 1 && " "}
        </motion.span>
      ))}
    </span>
  )
}

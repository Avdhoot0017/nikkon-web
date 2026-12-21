export const expoEvent = {
  title: "International Plastics Exhibition 2025",
  venue: "Bharat Mandapam, New Delhi",
  description:
    "We met moulders, OEM buyers and partners from across India at our stand, showcasing our compound portfolio and colour capabilities.",
}

/** Photos from the 2025 exhibition, in display order. Portrait shots are flagged for layout. */
export const expoPhotos = Array.from({ length: 28 }, (_, i) => {
  const number = String(i + 1).padStart(2, "0")
  const portrait = i < 3
  return {
    src: `/images/events/expo-2025/${number}.webp`,
    alt: `Nikkon Polymers at the International Plastics Exhibition 2025, photo ${i + 1}`,
    width: portrait ? 1000 : i === 12 ? 1600 : 1392,
    height: portrait ? 1600 : i === 12 ? 720 : 928,
  }
})

export const videos = [
  { id: "bHJtUNhJjMQ", title: "Nikkon Polymers — company introduction" },
  { id: "2C2PYMsCJ2E", title: "International Plastics Exhibition 2025, Bharat Mandapam — part 1" },
  { id: "qzzH4kBGb-8", title: "International Plastics Exhibition 2025, Bharat Mandapam — part 2" },
  { id: "HJa2lllaNfM", title: "International Plastics Exhibition 2025, Bharat Mandapam — part 3" },
]

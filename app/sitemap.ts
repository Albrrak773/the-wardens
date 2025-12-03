import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://thewardens.online"
  const currentDate = new Date()

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/game-hub`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/game-hub/guides`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/knights`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
  ]

  // Game pages
  const gamePages = [
    "alea",
    "andrometa",
    "badmad-robots",
    "battlerise",
    "bloodloop",
    "calamity",
    "cambria",
    "castle-of-blackwater",
    "engines-of-fury",
    "fableborne",
    "faenoraverse",
    "golden-tides",
    "legends-of-elumia",
    "my-pet-hooligan",
    "off-the-grid",
    "parallel",
    "pudgy-party",
    "ravenquest",
    "sparkball",
    "the-beacon",
    "the-bornless",
    "treeverse",
    "variance",
    "wildcard",
    "xociety",
  ].map((slug) => ({
    url: `${baseUrl}/game-hub/${slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  // Game review pages (for games that have reviews)
  const reviewPages = ["off-the-grid", "wildcard", "legends-of-elumia"].map((slug) => ({
    url: `${baseUrl}/game-hub/${slug}/review`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  return [...staticPages, ...gamePages, ...reviewPages]
}

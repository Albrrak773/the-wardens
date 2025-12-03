import type { Metadata } from "next"
import GameHubClient from "./GameHubClient"

export const metadata: Metadata = {
  title: "The Wardens Game Hub | Discover the Best Web3 Games",
  description:
    "Explore the Wardens Game Hub to discover trusted reviews, gameplay info, and community insights on web3 games that are worth your time and attention.",
  alternates: { canonical: "https://thewardens.online/game-hub" },
  openGraph: {
    title: "The Wardens Game Hub | Discover the Best Web3 Games",
    description:
      "Explore the Wardens Game Hub to discover trusted reviews, gameplay info, and community insights on web3 games that are worth your time and attention.",
    url: "https://thewardens.online/game-hub",
    images: [
      {
        url: "https://thewardens.online/images/game-hub-seo-home.png",
        width: 1200,
        height: 630,
        alt: "The Wardens Game Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@thewardensgc",
    creator: "@thewardensgc",
    images: ["https://thewardens.online/images/game-hub-seo-home.png"],
  },
}

export default function GameHubPage() {
  return <GameHubClient />
}

"use client"

import Image from "next/image"
import Link from "next/link"
import { Palette, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import SectionDivider from "@/components/section-divider"
import { CreatorCard } from "@/components/creator-card"
import JoinCommunity from "@/components/join-community"

// Import the useScrollTop hook
import { useScrollTop } from "@/hooks/use-scroll-top"

// Extended creator type with additional information
export type Creator = {
  id: number
  name: string
  role: string
  image: string
  description: string
  followerCountRange: string
  favouriteTopics: string[]
  contentType: string[]
  twitter?: string
}

export default function CreatorsPage() {
  // Use our custom hook to scroll to top on mount
  useScrollTop()

  // Sample creators data - you can expand this with more creators
  const creators: Creator[] = [
    {
      id: 1,
      name: "R3d",
      role: "Content Creator",
      image: "/images/creators/creator-1.jpg",
      description: "Gaming content creator focused on community building and educational content.",
      twitter: "https://x.com/yoitsr3d",
      followerCountRange: "0-499",
      favouriteTopics: ["Community", "Gaming"],
      contentType: ["Shorts", "Educational Posts"],
    },
    {
      id: 2,
      name: "Khyatii",
      role: "Content Creator",
      image: "/images/creators/creator-2.jpg",
      description: "Multi-faceted creator covering gaming, community, and crypto topics.",
      twitter: "https://x.com/0xKhyati",
      followerCountRange: "500-999",
      favouriteTopics: ["Community", "Gaming", "Crypto"],
      contentType: ["Threads", "Educational Posts"],
    },
    {
      id: 3,
      name: "Fluffy",
      role: "Content Creator",
      image: "/images/creators/creator-3.jpg",
      description: "Gaming content creator specializing in short-form video content.",
      twitter: "https://x.com/fluffy0610",
      followerCountRange: "0-499",
      favouriteTopics: ["Community", "Gaming"],
      contentType: ["Video Clips", "Shorts"],
    },
    {
      id: 4,
      name: "Maazi",
      role: "Content Creator",
      image: "/images/creators/creator-4.jpg",
      description: "Gaming-focused content creator producing engaging video clips.",
      twitter: "https://x.com/una_jjc?s=21",
      followerCountRange: "500-999",
      favouriteTopics: ["Gaming"],
      contentType: ["Video Clips", "Shorts"],
    },
    {
      id: 5,
      name: "Lunarity",
      role: "Content Creator",
      image: "/images/creators/creator-5.jpg",
      description: "Gaming content creator with diverse video formats.",
      twitter: "https://x.com/LunarityLIVE",
      followerCountRange: "1,000-2,999",
      favouriteTopics: ["Gaming"],
      contentType: ["Livestreams", "Shorts", "Long-form Videos"],
    },
    {
      id: 6,
      name: "Mahi",
      role: "Content Creator",
      image: "/images/creators/creator-6.jpg",
      description: "Multi-topic creator covering community, gaming, and crypto content.",
      twitter: "https://x.com/hustlermahi",
      followerCountRange: "500-999",
      favouriteTopics: ["Community", "Gaming", "Crypto"],
      contentType: ["Threads", "Educational Posts"],
    },
    {
      id: 7,
      name: "Cyberdevil",
      role: "Content Creator",
      image: "/images/creators/creator-7.jpg",
      description:
        "Multi-faceted creator covering community, gaming, and crypto topics through engaging video content.",
      twitter: "https://x.com/0xCyberdevil",
      followerCountRange: "1,000-2,999",
      favouriteTopics: ["Community", "Gaming", "Crypto"],
      contentType: ["Video Clips", "Shorts"],
    },
    {
      id: 8,
      name: "Naheed",
      role: "Content Creator",
      image: "/images/creators/creator-8.jpg",
      description: "Community-focused gaming content creator producing video clips and live streaming content.",
      twitter: "https://x.com/NaheednAhsan",
      followerCountRange: "1,000-2,999",
      favouriteTopics: ["Community", "Gaming"],
      contentType: ["Video Clips", "Shorts", "Streams"],
    },
    {
      id: 10,
      name: "MistaGreat",
      role: "Content Creator",
      image: "/images/creators/creator-10.jpg",
      description:
        "Versatile creator covering community, gaming, and crypto through videos, threads, and engaging GIFs.",
      twitter: "https://x.com/MistaGreat_1",
      followerCountRange: "1,000-2,999",
      favouriteTopics: ["Community", "Gaming", "Crypto"],
      contentType: ["Videos", "Threads", "GIFs"],
    },
    {
      id: 11,
      name: "Pirata",
      role: "Content Creator",
      image: "/images/creators/creator-11.jpg",
      description: "Gaming-focused content creator specializing in educational threads and informative posts.",
      twitter: "https://x.com/PirataNFT",
      followerCountRange: "1,000-2,999",
      favouriteTopics: ["Gaming"],
      contentType: ["Threads", "Educational Posts"],
    },
    {
      id: 12,
      name: "Excelsorph",
      role: "Content Creator",
      image: "/images/creators/creator-12.jpg",
      description:
        "Community and gaming content creator producing diverse video content from clips to long-form streams.",
      twitter: "https://x.com/excelsorph",
      followerCountRange: "10,000-24,999",
      favouriteTopics: ["Community", "Gaming"],
      contentType: ["Video Clips", "Long-form", "Streams"],
    },
    {
      id: 13,
      name: "Raph",
      role: "Content Creator",
      image: "/images/creators/creator-13.jpg",
      description: "Gaming content creator focused on educational threads and informative posts for the community.",
      twitter: "https://x.com/raphdecreator",
      followerCountRange: "1,000-2,999",
      favouriteTopics: ["Gaming"],
      contentType: ["Threads", "Educational Posts"],
    },
    {
      id: 15,
      name: "Seagcz",
      role: "Content Creator",
      image: "/images/creators/creator-15.jpg",
      description: "Community and gaming content creator focused on educational threads and informative posts.",
      twitter: "https://x.com/Seagcz",
      followerCountRange: "0-499",
      favouriteTopics: ["Community", "Gaming"],
      contentType: ["Threads", "Educational Posts"],
    },
    {
      id: 16,
      name: "Baker",
      role: "Content Creator",
      image: "/images/creators/creator-16.jpg",
      description: "Multi-topic creator covering community, gaming, and crypto through reviews and visual content.",
      twitter: "https://x.com/baker4409449",
      followerCountRange: "0-499",
      favouriteTopics: ["Community", "Gaming", "Crypto"],
      contentType: ["Reviews", "Screenshots", "Short Videos"],
    },
    {
      id: 17,
      name: "Bumya",
      role: "Content Creator",
      image: "/images/creators/creator-17.jpg",
      description: "Community and gaming content creator producing diverse content from threads to gameplay videos.",
      twitter: "https://x.com/bumyaa",
      followerCountRange: "500-999",
      favouriteTopics: ["Community", "Gaming"],
      contentType: ["Threads", "Gameplay Videos", "Educational Posts", "Reviews"],
    },
    {
      id: 18,
      name: "ReverbMayo",
      role: "Content Creator",
      image: "/images/creators/creator-18.jpg",
      description:
        "Community and gaming content creator specializing in comprehensive content from threads to reviews.",
      twitter: "https://x.com/ReverbMayo",
      followerCountRange: "1,000-2,999",
      favouriteTopics: ["Community", "Gaming"],
      contentType: ["Threads", "Gameplay Videos", "Educational Posts", "Reviews"],
    },
    {
      id: 19,
      name: "Skymark",
      role: "Content Creator",
      image: "/images/creators/creator-19.jpg",
      description: "Gaming content creator focused on educational threads and informative posts for the community.",
      twitter: "https://x.com/SkyMarkNFT",
      followerCountRange: "1,000-2,999",
      favouriteTopics: ["Gaming"],
      contentType: ["Threads", "Educational Posts"],
    },
    {
      id: 20,
      name: "Juju",
      role: "Content Creator",
      image: "/images/creators/creator-20.jpg",
      description:
        "Multi-faceted creator covering community, gaming, and crypto through educational threads and posts.",
      twitter: "https://x.com/juju_writes",
      followerCountRange: "1,000-2,999",
      favouriteTopics: ["Community", "Gaming", "Crypto"],
      contentType: ["Threads", "Educational Posts"],
    },
    {
      id: 21,
      name: "Jack",
      role: "Content Creator",
      image: "/images/creators/creator-21.jpg",
      description: "Community and gaming content creator focused on educational threads and informative posts.",
      twitter: "https://x.com/Jackofnomercy",
      followerCountRange: "0-499",
      favouriteTopics: ["Community", "Gaming"],
      contentType: ["Threads", "Educational Posts"],
    },
    {
      id: 22,
      name: "S7uid",
      role: "Content Creator",
      image: "/images/creators/creator-22.jpg",
      description: "Gaming content creator specializing in short-form video content and clips.",
      twitter: "https://x.com/S7UID",
      followerCountRange: "0-499",
      favouriteTopics: ["Gaming"],
      contentType: ["Video Clips", "Shorts"],
    },
    {
      id: 23,
      name: "Coachdee",
      role: "Content Creator",
      image: "/images/creators/creator-23.jpg",
      description: "Gaming content creator focused on producing engaging video clips and short-form content.",
      twitter: "https://x.com/coachdeeng",
      followerCountRange: "1,000-2,999",
      favouriteTopics: ["Gaming"],
      contentType: ["Video Clips", "Shorts"],
    },
    {
      id: 24,
      name: "SixtyNine",
      role: "Content Creator",
      image: "/images/creators/creator-24.jpg",
      description: "Community and gaming content creator producing comprehensive content from threads to reviews.",
      twitter: "https://x.com/0xSixtyNine_eth",
      followerCountRange: "500-999",
      favouriteTopics: ["Community", "Gaming"],
      contentType: ["Threads", "Gameplay Videos", "Educational Posts", "Reviews"],
    },
    {
      id: 25,
      name: "PaulXP",
      role: "Content Creator",
      image: "/images/creators/creator-25.jpg",
      description:
        "Community and gaming content creator specializing in diverse content formats and educational material.",
      twitter: "https://x.com/PabloMetaXP",
      followerCountRange: "0-499",
      favouriteTopics: ["Community", "Gaming"],
      contentType: ["Threads", "Gameplay Videos", "Educational Posts", "Reviews"],
    },
    {
      id: 26,
      name: "Tofu",
      role: "Content Creator",
      image: "/images/creators/creator-26.jpg",
      description: "Gaming and airdrops content creator focused on threads and gameplay video content.",
      twitter: "https://x.com/tofuisacheese",
      followerCountRange: "500-999",
      favouriteTopics: ["Gaming", "Airdrops"],
      contentType: ["Threads", "Gameplay Videos"],
    },
    {
      id: 27,
      name: "ArkVoid",
      role: "Content Creator",
      image: "/images/creators/creator-27.jpg",
      description: "Community and gaming content creator focused on educational threads and informative posts.",
      twitter: "https://x.com/ArkVoidLord",
      followerCountRange: "500-999",
      favouriteTopics: ["Community", "Gaming"],
      contentType: ["Threads", "Educational Posts"],
    },
    {
      id: 29,
      name: "Shinzu",
      role: "Content Creator",
      image: "/images/creators/creator-29.jpg",
      description: "Gaming content creator specializing in short-form video content and clips.",
      twitter: "https://x.com/shinzuverse",
      followerCountRange: "0-499",
      favouriteTopics: ["Gaming"],
      contentType: ["Video Clips", "Shorts"],
    },
    {
      id: 30,
      name: "Phantom",
      role: "Content Creator",
      image: "/images/creators/creator-30.jpg",
      description: "Multi-faceted creator covering community, gaming, and crypto through gameplay clips and threads.",
      twitter: "https://x.com/Crypto_Phantom_",
      followerCountRange: "1,000-2,999",
      favouriteTopics: ["Community", "Gaming", "Crypto"],
      contentType: ["Gameplay Clips", "Shorts", "Threads"],
    },
    {
      id: 33,
      name: "Zhi",
      role: "Content Creator",
      image: "/images/creators/creator-33.jpg",
      description: "Crypto, gaming, and airdrops content creator focused on educational threads and informative posts.",
      twitter: "https://x.com/zhixp_eth",
      followerCountRange: "0-499",
      favouriteTopics: ["Crypto", "Gaming", "Airdrops"],
      contentType: ["Threads", "Educational Posts"],
    },
    {
      id: 34,
      name: "April Zoe",
      role: "Content Creator",
      image: "/images/creators/creator-34.jpg",
      description: "Community and gaming content creator specializing in comprehensive reviews and deep dive content.",
      twitter: "https://x.com/April_Zoe_AZ",
      followerCountRange: "1,000-2,999",
      favouriteTopics: ["Community", "Gaming"],
      contentType: ["Reviews", "Deep Dives"],
    },
    {
      id: 36,
      name: "Bunny",
      role: "Content Creator",
      image: "/images/creators/creator-36.png",
      description: "Crypto and gaming content creator producing diverse content from long-form to gameplay clips.",
      twitter: "https://x.com/BunnyWeb_3",
      followerCountRange: "1,000-2,999",
      favouriteTopics: ["Crypto", "Gaming"],
      contentType: ["Long-form", "Short-form", "Edits", "Gameplay Clips"],
    },
  ]

  return (
    <main className="page-transition">
      {/* Website Background - Applied to the entire page */}
      <div className="fixed inset-0 z-[-1]">
        <Image
          src="/images/website-background.png"
          alt="The Wardens Background"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      <section className="pt-28 pb-16 relative section-pattern">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-wardens-gold/5 to-black/20"></div>
          <div className="absolute inset-0 bg-[url('/images/medieval-pattern.png')] opacity-5"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 fade-in">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Creators of <span className="text-wardens-gold">The Wardens</span>
            </h1>
            <div className="w-24 h-1 bg-wardens-gold mx-auto mb-6"></div>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Meet our talented creators who bring The Wardens universe to life through their artistic vision and
              creative expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {creators
              .sort((a, b) => a.id - b.id)
              .map((creator, index) => (
                <CreatorCard key={creator.id} creator={creator} index={index} />
              ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-gray-300 mb-8 max-w-3xl mx-auto">
              The Wardens Creators are talented artists, designers, and visionaries who contribute to the visual
              identity and creative direction of The Wardens ecosystem. Their work shapes the aesthetic and storytelling
              elements that define our community.
            </p>
            <Link href="https://discord.gg/thewardensgc" target="_blank" rel="noopener noreferrer" scroll={true}>
              <Button className="bg-wardens-gold hover:bg-wardens-gold/90 text-black font-bold pulse">
                <Palette className="mr-2 h-4 w-4" />
                Join Our Creative Community
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <SectionDivider />
      <JoinCommunity />
    </main>
  )
}

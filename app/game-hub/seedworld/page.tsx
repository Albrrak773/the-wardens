"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Twitter, MessageSquare, Youtube } from "lucide-react"
import { useScrollTop } from "@/hooks/use-scroll-top"
import RelatedGames from "@/components/related-games"
import SectionDivider from "@/components/section-divider"
import JoinCommunity from "@/components/join-community"

export default function SeedworldPage() {
  useScrollTop()
  const [activeTab, setActiveTab] = useState("overview")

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

      <section className="py-32 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-wardens-gold/5 to-black/20"></div>
          <div className="absolute inset-0 bg-[url('/images/medieval-pattern.png')] opacity-5"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="w-full lg:w-2/3 fade-in">
              {/* Game Banner */}
              <div className="relative h-80 rounded-lg overflow-hidden mb-8 glow-effect">
                <Image src="/images/games/seedworld.png" alt="Seedworld Banner" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/seedworld-logo.png"
                        alt="Seedworld Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Seedworld</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Sandbox</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Action</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Shooter</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="bg-black/50 border border-wardens-gold/20 p-1 rounded-lg w-full justify-start mb-6">
                  <TabsTrigger
                    value="overview"
                    className="data-[state=active]:bg-wardens-gold data-[state=active]:text-black relative px-6 py-2 rounded-md transition-all duration-300"
                  >
                    Overview
                  </TabsTrigger>
                  <TabsTrigger
                    value="gameplay"
                    className="data-[state=active]:bg-wardens-gold data-[state=active]:text-black relative px-6 py-2 rounded-md transition-all duration-300"
                  >
                    Gameplay
                  </TabsTrigger>
                  <TabsTrigger
                    value="features"
                    className="data-[state=active]:bg-wardens-gold data-[state=active]:text-black relative px-6 py-2 rounded-md transition-all duration-300"
                  >
                    Features
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">
                      A UGC Gaming Platform with a Real World Economy
                    </h2>
                    <p className="text-gray-300 mb-6">
                      In this immersive third-person game, players will gather resources, build their base, engage in
                      fierce combat to protect their assets against the raids of other players. The game seamlessly
                      combines strategic planning, and competitive gameplay, while fostering intense social interactions
                      and alliances due to full loot PvP and raiding mechanics.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Players will strive to dominate real-time seasons, earning their place on a global leaderboard and
                      securing valuable rewards such as $SWORLD tokens, NFTs, and exclusive skins in this first game
                      mode.
                    </p>

                    <div className="aspect-video relative rounded-lg overflow-hidden glow-effect mb-6">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/iW1bs2cpnyE"
                        title="Seedworld Official Trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Gaming Platform</h2>
                    <p className="text-gray-300 mb-6">
                      The Seedworld platform is a comprehensive ecosystem designed to offer players a rich and dynamic
                      gaming experience, blending immersive gameplay, powerful creative tools, and a vast open world.
                      Central to this platform are its Game Modes, beginning with Beyond The Keep, a captivating
                      survival game that sets the foundation for future expansions.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Game Modes</h3>
                        <p className="text-gray-300">
                          As the platform grows, additional game modes will emerge, not just from the Seedworld team but
                          from the community itself, empowered by our robust SDK to create their own unique games and
                          experiences. Current modes include Domination, Creator Mode, and Open World.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Creator Mode</h3>
                        <p className="text-gray-300">
                          Seedworld enables players to become creators through the Creator Mode. This feature provides a
                          comprehensive set of tools for designing custom games, environments, and experiences within
                          Seedworld.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Open World</h3>
                        <p className="text-gray-300">
                          The expansive Open World offers a dynamic environment for exploration, resource gathering, and
                          adventure. Players have the freedom to craft their own stories and build within a living,
                          evolving world.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Community-Driven</h3>
                        <p className="text-gray-300">
                          With future game modes driven by both the Seedworld team and user-generated content, the
                          platform is set to continually expand, offering an ever-evolving world shaped by the
                          creativity and innovation of its community.
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Key Features</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Resource Gathering</h4>
                        <p className="text-gray-400 text-sm">
                          Explore the world to gather essential resources needed for crafting, building, and survival.
                          Strategic resource management is key to success.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Base Building</h4>
                        <p className="text-gray-400 text-sm">
                          Design and construct your own base with robust defenses to protect your hard-earned assets
                          from other players' raids.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">PvP Combat</h4>
                        <p className="text-gray-400 text-sm">
                          Engage in intense full-loot PvP combat where the stakes are high and the rewards are greater.
                          Form alliances or go solo in your quest for dominance.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Seasonal Leaderboards</h4>
                        <p className="text-gray-400 text-sm">
                          Compete in real-time seasons to earn your place on global leaderboards and secure valuable
                          rewards including $SWORLD tokens, NFTs, and exclusive skins.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">User-Generated Content</h4>
                        <p className="text-gray-400 text-sm">
                          Create your own games and experiences using Seedworld's robust SDK, allowing the community to
                          expand the platform with innovative content.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Real World Economy</h4>
                        <p className="text-gray-400 text-sm">
                          Participate in a player-driven economy where your in-game actions and creations have
                          real-world value through the integration of blockchain technology.
                        </p>
                      </div>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                      <h4 className="text-lg font-bold text-white mb-2">Platforms</h4>
                      <div className="flex flex-wrap gap-3">
                        <Badge className="bg-gray-700 hover:bg-gray-600">PC</Badge>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="w-full lg:w-1/3 fade-in-up">
              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Game Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-400 text-sm">Developer</p>
                    <p className="text-white font-semibold">Seedworld</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">PC</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">Sandbox, Action, Shooter</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Game Modes</p>
                    <p className="text-white font-semibold">Domination, Creator Mode, Open World</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Status</p>
                    <Badge className="bg-amber-600 hover:bg-amber-700">In Development</Badge>
                  </div>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Social Links</h3>
                <div className="space-y-3">
                  <Link
                    href="https://seedworld.io/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/SeedworldMeta"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.com/invite/seedworld"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord</span>
                  </Link>
                  <Link
                    href="https://www.youtube.com/watch?v=iW1bs2cpnyE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Youtube className="h-4 w-4" />
                    <span>YouTube</span>
                  </Link>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">PLAY NOW</h3>
                <Button
                  disabled
                  className="w-full bg-gray-600 text-gray-400 font-bold py-3 px-8 rounded-md text-lg cursor-not-allowed opacity-50"
                >
                  Not Available Yet
                </Button>
                <p className="text-gray-400 text-sm mt-2 text-center">Game is not yet available</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Seedworld with The Wardens? Join our community for gameplay tips, base building
                  strategies, and more!
                </p>
                <Button className="w-full bg-wardens-gold hover:bg-wardens-gold/90 text-black">
                  <Link
                    href="https://discord.gg/thewardensgc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full"
                  >
                    Join Discord
                  </Link>
                </Button>
              </div>

              <RelatedGames currentGameSlug="seedworld" currentGameGenres={["Sandbox", "Action", "Shooter"]} />
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/game-hub">
              <Button className="bg-wardens-gold hover:bg-wardens-gold/90 text-black">Back to Game Hub</Button>
            </Link>
          </div>
        </div>
      </section>
      <SectionDivider />
      <JoinCommunity />
    </main>
  )
}

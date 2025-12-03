"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Twitter, MessageSquare, Globe } from "lucide-react"
import { useScrollTop } from "@/hooks/use-scroll-top"
import RelatedGames from "@/components/related-games"
import SectionDivider from "@/components/section-divider"
import JoinCommunity from "@/components/join-community"
import GameCTA from "@/components/GameCTA"

export default function OffTheGridPage() {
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
                <Image
                  src="/images/games/off-the-grid-banner.png"
                  alt="Off The Grid Banner"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/off-the-grid-logo.png"
                        alt="Off The Grid Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Off The Grid</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Shooter</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Battle Royale</Badge>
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
                    className="data-[state=active]:bg-wardens-gold data-[state=active]:text-black tab-header relative px-6 py-2 rounded-md transition-all duration-300"
                  >
                    Overview
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-wardens-gold opacity-0 data-[state=active]:opacity-100 transition-opacity"></span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="gameplay"
                    className="data-[state=active]:bg-wardens-gold data-[state=active]:text-black tab-header relative px-6 py-2 rounded-md transition-all duration-300"
                  >
                    Gameplay
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-wardens-gold opacity-0 data-[state=active]:opacity-100 transition-opacity"></span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="features"
                    className="data-[state=active]:bg-wardens-gold data-[state=active]:text-black tab-header relative px-6 py-2 rounded-md transition-all duration-300"
                  >
                    Features
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-wardens-gold opacity-0 data-[state=active]:opacity-100 transition-opacity"></span>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">ABOUT THE GAME</h2>
                    <p className="text-gray-300 mb-6">
                      Welcome to the world&apos;s most unhinged battle royale! Slash, bash, and shoot your way through
                      an intense 150-player melee. Earn loot, trade items, and maybe, just maybe, you&apos;ll make it to
                      the top. Just don&apos;t look down once you do — what you left behind ain&apos;t pretty.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Off The Grid features an immersive 60-hour narrative campaign, which you&apos;ll take part in as
                      the battle royale rages on around you. Take on jobs for the video game companies, scour Teardrop
                      Island for its secrets, and help Cobra find the missing piece of his past.
                    </p>
                    <div className="aspect-video relative rounded-lg overflow-hidden glow-effect">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/sZ1iA9LgQPY"
                        title="Off The Grid Trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">GAME MODES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Battle Royale</h3>
                      <p className="text-gray-300">
                        Experience heart-pounding 150-player battles in a cyberpunk world where every decision matters.
                        Master the art of extraction, looting, and survival in this next-generation battle royale
                        experience.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Campaign Mode</h3>
                      <p className="text-gray-300">
                        Immerse yourself in a 60-hour narrative campaign that runs parallel to the battle royale action.
                        Uncover the mysteries of Teardrop Island while competing against other players.
                      </p>
                    </div>

                    <div className="bg-black/30 border border-wardens-gold/10 rounded p-4 mt-8">
                      <h4 className="text-lg font-medium text-wardens-gold mb-2">Extraction Mechanics</h4>
                      <p className="text-gray-400">
                        Strategic extraction points and risk-reward gameplay that keeps you on the edge of your seat.
                        Every decision could be your last.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">KEY FEATURES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">60-Hour Campaign</h3>
                      <p className="text-gray-300">
                        Immersive narrative experience woven into the battle royale gameplay. Take on jobs, explore
                        secrets, and uncover the truth behind Teardrop Island.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">150-Player Battles</h3>
                      <p className="text-gray-300">
                        Massive multiplayer battles with intense competition and strategy. Slash, bash, and shoot your
                        way through the chaos.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Free-to-Play</h3>
                      <p className="text-gray-300">
                        Accessible to all players with fair monetization and progression systems. No pay-to-win
                        mechanics.
                      </p>
                    </div>

                    <div className="bg-black/30 border border-wardens-gold/10 rounded p-4 mt-8">
                      <h4 className="text-lg font-medium text-wardens-gold mb-2">Cyberpunk Setting</h4>
                      <p className="text-gray-400">
                        Experience a unique cyberpunk world with cutting-edge graphics and immersive environments that
                        bring the future to life.
                      </p>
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
                    <p className="text-white font-semibold">Gunzilla Games</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">PC, Console</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">Battle Royale, Shooter</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Status</p>
                    <Badge className="bg-green-600 hover:bg-green-700">Available</Badge>
                  </div>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Social Links</h3>
                <div className="space-y-3">
                  <Link
                    href="https://gameoffthegrid.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/playoffthegrid"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.gg/offthegrid"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord</span>
                  </Link>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">PLAY NOW</h3>
                <div className="space-y-3">
                  <GameCTA
                    gameName="Off The Grid"
                    platform="Epic Games"
                    storeUrl="https://store.epicgames.com/en-US/p/off-the-grid-7e3cc5"
                    released={true}
                  />
                  <p className="text-gray-400 text-sm text-center">Available on Epic Games Store</p>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Off The Grid with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames currentGameSlug="off-the-grid" currentGameGenres={["Shooter", "Battle Royale"]} />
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

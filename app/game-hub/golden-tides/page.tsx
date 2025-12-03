"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Twitter, MessageSquare, Youtube, Globe } from "lucide-react"
import { useScrollTop } from "@/hooks/use-scroll-top"
import RelatedGames from "@/components/related-games"
import SectionDivider from "@/components/section-divider"
import JoinCommunity from "@/components/join-community"
import GameCTA from "@/components/GameCTA"

export default function GoldenTidesPage() {
  // Use our custom hook to scroll to top on mount
  useScrollTop()

  // State for active tab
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
                <Image src="/images/games/golden-tides.png" alt="Golden Tides Banner" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/golden-tides-logo.png"
                        alt="Golden Tides Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Golden Tides</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Adventure</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Strategy</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Action</Badge>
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
                    <h2 className="text-2xl font-bold text-white mb-4">About Golden Tides</h2>
                    <p className="text-gray-300 mb-6">
                      Golden Tides is a pirate-themed adventure MOBA where you and three friends fight intense PvP
                      battles — on land and sea — against other teams to hunt for buried treasure. Engage in skill-based
                      combat across dynamic terrains, thrilling ship battles, and experience a unique adventure every
                      time you set sail.
                    </p>
                    <p className="text-gray-300 mb-6">
                      A MOBA With More: The deep, evolving, skill-based gameplay found in the greatest MOBAs, paired
                      with mechanics that actually move the genre forward — like our open world gameplay, ship-to-ship
                      combat, and verticality.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Every Match Is Unique - Really: Rigid metas can walk the plank. Golden Tides' unique match
                      structure, open world gameplay, and multi-team PvPvE dynamic means your crew can win on your terms
                      — and every adventure brings new twists and turns.
                    </p>

                    <div className="aspect-video relative rounded-lg overflow-hidden glow-effect">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/QZavqSFk8QU"
                        title="Golden Tides Trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Gameplay</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">The Adventure MOBA</h3>
                        <p className="text-gray-300">
                          Team up with three of yer hearties, choose from a growing cast of pirates with unique
                          playstyles and personalities, and set sail in 20-25 minute matches in search of the ultimate
                          treasure. Raid and ransack a robust range of rapscallions, level up your heroes, and choose
                          your moment to do battle with enemy crews — on land or at sea.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Characters</h3>
                        <p className="text-gray-300">
                          From all across the Archipelago of Golden Tides come our diverse heroes, each with a distinct
                          style - from ferocious Shark Beasts to powerful Sea Monsters there is a play style for
                          everyone. Tailor your strategy by selecting a hero role that suits you best: Tank, Support, or
                          DPS.
                        </p>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-wardens-gold mb-4">Sail the High (Fantasy) Seas</h3>
                    <p className="text-gray-300 mb-6">
                      Golden Tides brings together the universal charm of pirates and the imaginative scope of fantasy
                      storytelling to imagine a world filled with drama, adventure and personality (and dragons, and
                      wizards, and magic, and plundering!). We're starting with a game — but we've got big dreams for a
                      big world.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Dynamic, Living World</h4>
                        <p className="text-gray-400 text-sm">
                          Each match takes place in a massive open world with dynamic events, taking the endless
                          replayability of MOBAs to a ludicrous level — plus, with constant updates, special events, and
                          more game modes in the works.
                        </p>
                      </div>
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Collectibles</h4>
                        <p className="text-gray-400 text-sm">
                          Purchase, sell, and trade all your cosmetics in-game using DOUBLOONS you've collected while
                          playing. All collectibles will have limited supply.
                        </p>
                      </div>
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Own Your Treasure</h4>
                        <p className="text-gray-400 text-sm">
                          Players who want the freedom to own and trade the content they unlock have the option to do so
                          — without the sketchy, greedy hijinks some web3 projects have been notorious for.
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
                        <h4 className="text-lg font-bold text-white mb-2">Vibrant Art Style</h4>
                        <p className="text-gray-400 text-sm">
                          Golden Tides features a vibrant, stylized art direction that captures the romanticized vision
                          of pirate adventures while blending fantasy elements. The ocean is rendered with beautiful
                          wave dynamics and reflects changing weather conditions.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Ship Combat</h4>
                        <p className="text-gray-400 text-sm">
                          Ship models are highly detailed, with visible damage as they take hits in combat and
                          customization options that display on the actual models. Islands feature distinct biomes and
                          architectural styles, from lush tropical paradises to fortified settlements.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Immersive Interface</h4>
                        <p className="text-gray-400 text-sm">
                          The user interface incorporates nautical elements like aged parchment, compasses, and
                          spyglasses, enhancing the immersive pirate theme. Battle animations are fluid and spectacular,
                          with cannon fire, splashing water, and splintering wood creating dynamic combat scenarios.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Character Customization</h4>
                        <p className="text-gray-400 text-sm">
                          Characters skins, ships, hats, pets, emotes, mounts, and more! Purchase, sell, and trade all
                          your cosmetics in-game using DOUBLOONS you've collected while playing.
                        </p>
                      </div>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                      <h4 className="text-lg font-bold text-white mb-2">Platforms</h4>
                      <div className="flex flex-wrap gap-3">
                        <Badge className="bg-gray-700 hover:bg-gray-600">PC (Epic Store)</Badge>
                        <Badge className="bg-gray-700 hover:bg-gray-600">PC (Steam)</Badge>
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
                    <p className="text-white font-semibold">Psychedelic Games</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Publisher</p>
                    <p className="text-white font-semibold">Psychedelic Games</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">PC (Epic Store), PC (Steam)</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">Adventure, Strategy, Action</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Release Date</p>
                    <p className="text-white font-semibold">Coming Soon</p>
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
                    href="https://goldentides.gg/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://twitter.com/GoldenTides_gg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.com/invite/goldentides"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord</span>
                  </Link>
                  <Link
                    href="https://www.youtube.com/watch?v=QZavqSFk8QU"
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
                <GameCTA
                  gameName="Golden Tides"
                  platform="Epic Games"
                  storeUrl="https://store.epicgames.com/en-US/p/golden-tides-a4be8c"
                  released={false}
                />
                <p className="text-gray-400 text-sm text-center mt-3">Coming soon to PC (Epic Store & Steam)</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Golden Tides with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames currentGameSlug="golden-tides" currentGameGenres={["Adventure MOBA", "PvP", "Action"]} />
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

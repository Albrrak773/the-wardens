"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Twitter, MessageSquare, Globe, Youtube } from "lucide-react"
import { useScrollTop } from "@/hooks/use-scroll-top"
import RelatedGames from "@/components/related-games"
import SectionDivider from "@/components/section-divider"
import JoinCommunity from "@/components/join-community"
import GameCTA from "@/components/GameCTA"

export default function LegendsOfElumiaPage() {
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
                <Image
                  src="/images/games/legends-of-elumia-banner.png"
                  alt="Legends of Elumia Banner"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/legends-of-elumia-logo.png"
                        alt="Legends of Elumia Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Legends of Elumia</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">MMORPG</Badge>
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
                    <h2 className="text-2xl font-bold text-white mb-4">A Next-Generation MMORPG</h2>
                    <p className="text-gray-300 mb-6">
                      Legends of Elumia is a next-generation Massively Multiplayer Online Role-Playing Game (MMORPG)
                      that combines stunning visuals with immersive gameplay, building a vibrant and expansive fantasy
                      world for players to explore.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Set in the magical world of Elumia, players embark on epic quests, battle fearsome monsters, and
                      form alliances with other adventurers. The game features fast-paced action combat, strategic team
                      battles, and a rich narrative that unfolds as you progress through the game.
                    </p>

                    <div className="aspect-video relative rounded-lg overflow-hidden glow-effect">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/FyKiAAESrFc"
                        title="Legends of Elumia Trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>

                    <p className="text-gray-300">
                      With its unique blend of traditional MMO elements and modern gameplay innovations, Legends of
                      Elumia aims to create a world where your character's journey is truly your own, with meaningful
                      choices that impact both your personal story and the larger world around you.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">GAMEPLAY SYSTEMS</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Action Combat</h3>
                      <p className="text-gray-300">
                        Experience fluid, responsive action combat that rewards skill and strategy. Dodge enemy attacks,
                        time your strikes perfectly, and unleash devastating combo attacks against your foes. Each
                        character class offers unique combat styles and abilities to master.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Character Classes</h3>
                      <p className="text-gray-300 mb-4">
                        Choose from a variety of distinct character classes, each with their own abilities, strengths,
                        and playstyles. Customize your character's appearance and build to suit your preferred approach
                        to combat and exploration.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="bg-black/50 p-3 rounded border border-wardens-gold/20">
                          <h4 className="font-semibold text-white">Warrior</h4>
                          <p className="text-sm text-gray-400">
                            Masters of close combat with high defense and strength
                          </p>
                        </div>
                        <div className="bg-black/50 p-3 rounded border border-wardens-gold/20">
                          <h4 className="font-semibold text-white">Ranger</h4>
                          <p className="text-sm text-gray-400">
                            Skilled with bows and traps, excelling at ranged combat
                          </p>
                        </div>
                        <div className="bg-black/50 p-3 rounded border border-wardens-gold/20">
                          <h4 className="font-semibold text-white">Mage</h4>
                          <p className="text-sm text-gray-400">Powerful spellcasters with devastating area attacks</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">PvE and PvP Content</h3>
                      <p className="text-gray-300 mb-4">
                        Tackle challenging PvE content through story missions, dungeons, and world bosses, or test your
                        skills against other players in various PvP modes including arenas, battlegrounds, and territory
                        wars.
                      </p>
                      <div className="bg-black/70 border border-wardens-gold/20 p-4 rounded-lg">
                        <h4 className="text-lg font-medium text-white mb-2">Guild System</h4>
                        <p className="text-gray-400">
                          Form or join guilds with other players to take on high-level content, participate in guild
                          wars, and build your own guild stronghold. Guild progression unlocks special perks and
                          abilities for all members.
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">KEY FEATURES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Vast Open World</h3>
                      <p className="text-gray-300">
                        Explore a massive, seamless world filled with diverse environments, from lush forests and
                        towering mountains to ancient ruins and bustling cities. Each region offers unique challenges,
                        quests, and discoveries for intrepid adventurers.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Deep Crafting System</h3>
                      <p className="text-gray-300">
                        Gather resources throughout your journey to craft powerful weapons, armor, potions, and more.
                        Master different crafting professions to create unique items with special properties and effects
                        that can give you an edge in battle.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Dynamic Events</h3>
                      <p className="text-gray-300">
                        The world of Elumia is constantly changing, with dynamic events that can occur anywhere at any
                        time. These events range from small encounters to massive world-altering occurrences that
                        require the cooperation of many players to overcome.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Housing System</h3>
                      <p className="text-gray-300">
                        Claim your own piece of Elumia with a customizable player housing system. Decorate your home
                        with trophies from your adventures, craft functional furniture, and even establish special
                        facilities like gardens or crafting stations.
                      </p>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/20 p-4 rounded-lg">
                      <h4 className="text-lg font-medium text-white mb-2">Player-Driven Economy</h4>
                      <p className="text-gray-400">
                        Participate in a robust player-driven economy with trading, auction houses, and player shops.
                        Supply and demand dynamics create opportunities for entrepreneurial players to find their niche
                        in the economic landscape of Elumia.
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
                    <p className="text-white font-semibold">Elumia Team</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">PC, Mobile</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">MMORPG, Action</p>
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
                    href="https://elumia.io/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://twitter.com/ElumiaRPG"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.gg/elumia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord</span>
                  </Link>
                  <Link
                    href="https://www.youtube.com/watch?v=FyKiAAESrFc"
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
                  gameName="Legends of Elumia"
                  platform="Epic Games"
                  storeUrl="https://store.epicgames.com/en-US/p/legends-of-elumia-0383a8"
                  released={false}
                />
                <p className="text-gray-400 text-sm text-center mt-3">Available for wishlist on Epic Games Store</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Legends of Elumia with The Wardens? Join our community for gameplay tips, events, and
                  more!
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

              <RelatedGames currentGameSlug="legends-of-elumia" currentGameGenres={["MMORPG", "Action", "RPG"]} />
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

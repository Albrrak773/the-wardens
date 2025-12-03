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

export default function TreeversePage() {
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
                <Image src="/images/games/treeverse-banner.jpg" alt="Treeverse Banner" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/treeverse-logo.jpg"
                        alt="Treeverse Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Treeverse</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">MMORPG</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Adventure</Badge>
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

                {/* Overview Tab Content */}
                <TabsContent value="overview" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Game Overview</h2>
                    <div className="prose prose-invert max-w-none">
                      <p className="text-gray-300 mb-4">
                        Treeverse is a top-down open-world classless MMORPG that offers a rich fantasy experience with
                        PvE and PvP gameplay, quest systems, guilds, crafting, and more.
                      </p>

                      <p className="text-gray-300 mb-4">
                        You start your journey in Lorwick town, where an adventure to discover the world tree awaits
                        you. Form a team, complete quests, and defeat monsters and dungeons to level up. Don't want to
                        fight? Then relax and fish!
                      </p>

                      <div className="aspect-video w-full rounded-lg overflow-hidden my-8 glow-effect">
                        <iframe
                          width="100%"
                          height="100%"
                          src="https://www.youtube.com/embed/pA31rxn3hYM"
                          title="Treeverse Trailer"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        ></iframe>
                      </div>

                      <p className="text-gray-300">
                        Treeverse offers a vibrant world filled with diverse landscapes to explore, fearsome monsters to
                        battle, and countless resources to gather. Whether you're a combat enthusiast, a dedicated
                        crafter, or an explorer at heart, there's something for everyone in this expansive fantasy
                        realm.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                {/* Gameplay Tab Content */}
                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Game Modes</h2>
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold text-wardens-gold mb-2">Open World</h3>
                        <p className="text-gray-300">
                          Explore the vast and diverse landscapes of Treeverse, from the starting town of Lorwick to the
                          mysterious depths of ancient forests and treacherous dungeons. The open world is filled with
                          NPCs, quests, hidden treasures, and secrets waiting to be discovered on your journey to the
                          World Tree.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold text-wardens-gold mb-2">PvE (Player vs Environment)</h3>
                        <p className="text-gray-300">
                          Battle against various monsters and bosses throughout the world, complete challenging quests,
                          and delve into dangerous dungeons with friends. Defeat powerful creatures to gain experience,
                          level up your character, and collect valuable resources for crafting legendary equipment.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold text-wardens-gold mb-2">PvP (Player vs Player)</h3>
                        <p className="text-gray-300">
                          Test your skills against other players in various PvP encounters. Form guilds, engage in
                          territory disputes, and participate in competitive events to prove your prowess and earn
                          exclusive rewards. Strategic combat and teamwork are essential for victory in Treeverse's PvP
                          content.
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Features Tab Content */}
                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Key Features</h2>
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold text-wardens-gold mb-2">Harvest Of The Vanquished</h3>
                        <p className="text-gray-300">
                          Vanquish fearsome beasts and harness their essence to craft unparalleled gear. Use blueprints
                          to transform your victories into equipment that legends are made of in Treeverse. The most
                          powerful items in the game require materials from the most dangerous creatures, encouraging
                          players to take on increasingly difficult challenges.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold text-wardens-gold mb-2">Path To The World Tree</h3>
                        <p className="text-gray-300">
                          Venture through the untamed worlds, traverse diverse landscapes and uncover ancient secrets on
                          your grand quest to the World Tree, the pinnacle of mysteries. This overarching journey serves
                          as the main storyline, guiding players through the rich lore and history of Treeverse while
                          presenting increasingly challenging content.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold text-wardens-gold mb-2">The Harvest Haven</h3>
                        <p className="text-gray-300">
                          From the deepest ore-laden caves to the most hidden forest enclaves, every resource you gather
                          is a step toward forging the legendary equipment that champions covet. The crafting system in
                          Treeverse is deep and rewarding, allowing players to specialize in various professions such as
                          blacksmithing, alchemy, cooking, and more to create valuable items for themselves and other
                          players.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold text-wardens-gold mb-2">Classless Progression System</h3>
                        <p className="text-gray-300">
                          Treeverse features a flexible, classless character progression system that allows players to
                          develop their characters according to their preferred playstyle. Mix and match different
                          abilities, skills, and equipment to create a unique build that suits your approach to the
                          game, whether you prefer direct combat, support roles, or specialized crafting.
                        </p>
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
                    <p className="text-white font-semibold">EndlessCloudsHQ</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">PC (Epic Games), Mobile</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">MMORPG, Adventure</p>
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
                    href="https://treeverse.net/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/TheTreeverse"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.com/invite/endlessclouds"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord</span>
                  </Link>
                  <Link
                    href="https://www.youtube.com/watch?v=pA31rxn3hYM"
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
                  gameName="Treeverse"
                  platform="Epic Games"
                  storeUrl="https://store.epicgames.com/en-US/p/treeverse-e5df22"
                  released={false}
                />
                <p className="text-gray-400 text-sm text-center mt-3">Available for wishlist on Epic Games Store</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Treeverse with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames currentGameSlug="treeverse" currentGameGenres={["MMORPG", "Adventure", "RPG", "Fantasy"]} />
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

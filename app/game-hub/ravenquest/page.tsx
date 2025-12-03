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

export default function RavenQuestPage() {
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
                <Image src="/images/games/ravenquest.jpg" alt="RavenQuest Banner" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/ravenquest-logo.png"
                        alt="RavenQuest Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">RavenQuest</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Sandbox</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">MMORPG</Badge>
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
                    <h2 className="text-2xl font-bold text-white mb-4">About RavenQuest</h2>
                    <p className="text-gray-300 mb-6">
                      RavenQuest is a true sandbox MMORPG where your legacy shapes a living, breathing world. Set in a
                      massive, pixel-art world, shaped by the players, RavenQuest delivers endless character
                      customization, thrilling PvE and PvP combat, a dynamic, player-driven economy, and so much more.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Through seamless blockchain integration, players can truly own their items, trade with players,
                      and sell Silver for $QUEST. Although participation in Web3 features is entirely optional, ensuring
                      a welcoming experience for all typed of gamers.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Designed with ultimate player freedom at its core, RavenQuest lets you choose your path, whether
                      forging alliances, battling for dominance, mastering the economy, or leaving your mark through
                      professions and crafting. Every decision you make drives the story forward and leaves a lasting
                      impact on this fantasy world where old-school nostalgia meets modern innovation.
                    </p>
                    <div className="aspect-video relative rounded-lg overflow-hidden glow-effect">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/OiKSf57y_8A"
                        title="RavenQuest Trailer"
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
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Open World MMORPG</h3>
                        <p className="text-gray-300">
                          Explore a vast, pixel-art world filled with diverse environments, hidden treasures, and
                          dangerous creatures. Interact with other players in real-time, form alliances, and leave your
                          mark on the world.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Character Customization</h3>
                        <p className="text-gray-300">
                          Create a unique character with endless customization options. Choose your appearance, skills,
                          and playstyle to craft a character that truly represents you in the world of RavenQuest.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">PvE Combat</h3>
                        <p className="text-gray-300">
                          Battle against various monsters and bosses throughout the world. Complete quests, earn
                          rewards, and level up your character to face increasingly challenging encounters.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">PvP Combat</h3>
                        <p className="text-gray-300">
                          Test your skills against other players in thrilling PvP combat. Engage in duels, participate
                          in faction warfare, or compete in organized PvP events for glory and rewards.
                        </p>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-wardens-gold mb-4">Player-Driven Economy</h3>
                    <p className="text-gray-300 mb-6">
                      RavenQuest features a robust, player-driven economy where you can gather resources, craft items,
                      and trade with other players. The value of goods is determined by supply and demand, creating a
                      dynamic marketplace where savvy traders can thrive.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Professions & Crafting</h4>
                        <p className="text-gray-400 text-sm">
                          Master various professions such as mining, herbalism, blacksmithing, and alchemy. Craft
                          powerful equipment, useful consumables, and valuable trade goods.
                        </p>
                      </div>
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Housing & Land Ownership</h4>
                        <p className="text-gray-400 text-sm">
                          Claim land, build and customize your own home, and establish businesses. Your property becomes
                          a permanent part of the world, visible to all players.
                        </p>
                      </div>
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Alliances & Factions</h4>
                        <p className="text-gray-400 text-sm">
                          Join existing factions or form your own alliance with other players. Compete for territory,
                          resources, and influence in the ever-changing political landscape.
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
                        <h4 className="text-lg font-bold text-white mb-2">True Sandbox Experience</h4>
                        <p className="text-gray-400 text-sm">
                          RavenQuest offers a genuine sandbox experience where player actions have lasting consequences
                          on the world. Build structures, alter the landscape, and leave your mark on the game world
                          permanently.
                        </p>
                      </div>
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Dynamic World Events</h4>
                        <p className="text-gray-400 text-sm">
                          Experience a living world with dynamic events that respond to player actions. Natural
                          disasters, invasions, and seasonal changes keep the gameplay fresh and unpredictable.
                        </p>
                      </div>
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Optional Web3 Integration</h4>
                        <p className="text-gray-400 text-sm">
                          For players interested in blockchain features, RavenQuest offers true ownership of in-game
                          assets and the ability to trade Silver for $QUEST. These features are entirely optional,
                          ensuring a welcoming experience for all gamers.
                        </p>
                      </div>
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Pixel-Art Aesthetic</h4>
                        <p className="text-gray-400 text-sm">
                          RavenQuest features a charming pixel-art style that combines nostalgic visuals with modern
                          rendering techniques, creating a unique and visually appealing world.
                        </p>
                      </div>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4 mb-6">
                      <h4 className="text-lg font-bold text-white mb-2">Game Modes</h4>
                      <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>Open World MMORPG - Explore a vast, persistent world with thousands of other players</li>
                        <li>PvE - Battle monsters, complete quests, and discover dungeons</li>
                        <li>PvP - Engage in player versus player combat, from duels to large-scale faction warfare</li>
                      </ul>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                      <h4 className="text-lg font-bold text-white mb-2">Platform</h4>
                      <div className="flex flex-wrap gap-3">
                        <Badge className="bg-gray-700 hover:bg-gray-600">RavenQuest Launcher</Badge>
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
                    <p className="text-white font-semibold">Tavernlight Games</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">RavenQuest Launcher</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">Sandbox MMORPG</p>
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
                    href="https://ravenquest.io/en/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://www.twitter.com/RavenQuestGame"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.gg/bHvAYTpeKV"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord</span>
                  </Link>
                  <Link
                    href="https://www.youtube.com/watch?v=OiKSf57y_8A"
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
                  gameName="RavenQuest"
                  platform="Epic Games"
                  storeUrl="https://store.epicgames.com/en-US/p/ravenquest-c3d234"
                  released={true}
                />
                <p className="text-gray-400 text-sm text-center mt-3">Available on Epic Games Store</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play RavenQuest with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames
                currentGameSlug="ravenquest"
                currentGameGenres={["MMORPG", "Sandbox", "RPG", "Adventure", "Fantasy"]}
              />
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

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

export default function CalamityPage() {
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
                <Image src="/images/games/calamity-banner.png" alt="Calamity Banner" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image src="/images/games/calamity-logo.png" alt="Calamity Logo" fill className="object-cover" />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Calamity</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Sandbox</Badge>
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

                <TabsContent value="overview" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">ABOUT THE GAME</h2>
                    <p className="text-gray-300 mb-6">
                      Welcome to Calamity, a free-to-play sandbox MMORPG set in a vibrant 2D top-down world.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Inspired by genre legends such as World of Warcraft, Lineage, Diablo, and Albion Online, Calamity
                      invites you to conquer challenging dungeons, team up with friends, and shape a true player-driven
                      economy.
                    </p>
                    <p className="text-gray-300 mb-6">
                      With flexible weapon-based classes, deep itemization, and three-player online co-op, every
                      adventurer will find a unique path in this captivating fantasy realm.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Every item you earn through skill and dedication can be traded on the in-game marketplace, keeping
                      loot circulation firmly in players' hands.
                    </p>

                    <div className="mb-6">
                      <p className="text-gray-300 mb-4">
                        It offers solo players and groups a variety of real-time gameplay experiences:
                      </p>
                      <ul className="text-gray-300 space-y-2 mb-6">
                        <li>• Classic dungeons featuring a variety of enemies</li>
                        <li>• Intense survival challenges</li>
                        <li>• Exciting boss fights</li>
                      </ul>
                    </div>

                    <div className="mb-6">
                      <p className="text-gray-300 mb-4">The game offers 3 unique classes to enjoy:</p>
                      <ul className="text-gray-300 space-y-2 mb-6">
                        <li>• 40+ skills to master</li>
                        <li>• 30 stats for deep character customization</li>
                        <li>• 150+ items to collect, trade, or equip</li>
                        <li>• Unlimited build possibilities to create a character that matches their playstyle</li>
                      </ul>
                    </div>

                    <div className="mb-6">
                      <p className="text-gray-300 mb-4">Calamity is evolving into a social MMORPG with:</p>
                      <ul className="text-gray-300 space-y-2 mb-6">
                        <li>• A vast open world to explore</li>
                        <li>• Talents for deeper character progression</li>
                        <li>• Professions for crafting and gathering</li>
                        <li>• Guild content for collaborative gameplay and competition</li>
                      </ul>
                    </div>

                    <div className="mb-6">
                      <p className="text-gray-300 mb-4">
                        The game bridges crypto and gaming with a player-driven economy:
                      </p>
                      <ul className="text-gray-300 space-y-2 mb-6">
                        <li>• Stake tokens, mint items, and loot boxes on-chain</li>
                        <li>• Loot valuable items in-game</li>
                        <li>• Trade and speculate both on-chain and on the in-game marketplace</li>
                      </ul>
                    </div>

                    <div className="aspect-video w-full relative rounded-lg overflow-hidden mb-6">
                      <iframe
                        src="https://www.youtube.com/embed/4JR1UEwWpc0"
                        title="Calamity Trailer"
                        className="w-full h-full"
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
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Sandbox MMORPG</h3>
                      <p className="text-gray-300 mb-4">
                        Experience a true sandbox MMORPG where your choices shape the world around you. Engage in
                        real-time combat, explore vast dungeons, and participate in a player-driven economy.
                      </p>
                      <p className="text-gray-300">
                        Whether you prefer solo adventures or group content, Calamity offers diverse gameplay
                        experiences that cater to all playstyles in a persistent online world.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">KEY FEATURES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">3-Player Online Co-op</h3>
                      <p className="text-gray-300">
                        Tackle dungeons, world bosses, and seasonal raids with friends. Experience the perfect balance
                        of teamwork and individual skill.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Sandbox Economy</h3>
                      <p className="text-gray-300">
                        Every loot drop is tradable; supply and demand—not cash—set prices. Shape the economy through
                        your actions and trading decisions.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Flexible Gear Presets</h3>
                      <p className="text-gray-300">
                        Instantly swap weapon sets and armor mixes for any encounter. Adapt your playstyle on the fly
                        with seamless gear transitions.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Seasonal Leaderboards</h3>
                      <p className="text-gray-300">
                        Compete for prestige titles and exclusive cosmetic skins. Prove your worth against other players
                        in competitive seasonal content.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Player-Friendly Monetization</h3>
                      <p className="text-gray-300">
                        Optional subscription, convenience boosts, and cosmetic items. Enjoy a fair monetization model
                        that respects your time and investment.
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
                    <p className="text-white font-semibold">Calamity</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">Epic Games, Steam</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">Sandbox, MMORPG, Adventure</p>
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
                    href="https://app.calamity.online/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/PlayCalamity"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.com/invite/n3uBgxpTmE"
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
                <GameCTA
                  gameName="Calamity"
                  platform="Epic Games"
                  storeUrl="https://store.epicgames.com/en-US/p/calamity-3cb31b"
                  released={false}
                />
                <p className="text-gray-400 text-sm text-center mt-3">Add to your Epic Games wishlist</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Calamity with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames currentGameSlug="calamity" currentGameGenres={["Sandbox", "MMORPG", "Adventure"]} />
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

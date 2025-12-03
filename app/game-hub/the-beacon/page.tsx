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
import GameCTA from "@/components/GameCTA"
import { trackExternalLink, trackSocialLink, trackNavigation } from "@/utils/analytics"
import SectionDivider from "@/components/section-divider"
import JoinCommunity from "@/components/join-community"

export default function TheBeaconPage() {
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
                  src="/images/games/the-beacon-banner.png"
                  alt="The Beacon Banner"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/the-beacon-logo.png"
                        alt="The Beacon Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">The Beacon</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Roguelite</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">RPG</Badge>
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
                    <h2 className="text-2xl font-bold text-white mb-4">About The Beacon</h2>
                    <p className="text-gray-300 mb-6">
                      The Beacon is a free-to-play fantasy action roguelite RPG featuring solo and multiplayer game
                      modes. Set in a vibrant fantasy world, players will battle through dungeons, collect rewards, and
                      customize their characters and homes.
                    </p>
                    <p className="text-gray-300 mb-6">
                      The game will have multiple modes of play, including single-player and co-op PvE experiences, as
                      well as social features that allow players to interact with each other, show off their loot, and
                      display their customized characters.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Developed by The Beacon studio, the game combines roguelite elements with RPG progression and
                      social features to create a unique gaming experience.
                    </p>
                    <div className="aspect-video relative rounded-lg overflow-hidden glow-effect">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/10BzSsMOZOw"
                        title="The Beacon Trailer"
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
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Roguelite Single Player PvE</h3>
                        <p className="text-gray-300">
                          Players will start a fresh run and enter the dungeon where they need to battle through enemies
                          and traps without dying. When completing a dungeon, they will receive in-game items and NFTs
                          to customize their character and homes.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Roguelite Co-op PvE</h3>
                        <p className="text-gray-300">
                          Form a party and start a run through a dungeon as a group. Work together to overcome
                          challenges and earn rewards.
                        </p>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-wardens-gold mb-4">Housing System</h3>
                    <p className="text-gray-300 mb-6">
                      Every Founding Character has its own house. You can customize your house with the rewards you've
                      gathered through your dungeon runs or get your favorite directly from the market.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Social Hangout</h4>
                        <p className="text-gray-400 text-sm">
                          Players will be able to interact with each other in real-time, show off their loot, and
                          blinged-out characters.
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Key Features</h2>

                    <h3 className="text-xl font-bold text-wardens-gold mb-4">How To Play</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Free-to-play (F2P)</h4>
                        <p className="text-gray-400 text-sm">
                          The F2P tier gives players access to the game's most fundamental gameplay — fight your way
                          through dungeons full of monsters and other challenges. Players will be able to find and take
                          home non-NFT character cosmetics and house decor. In addition, players will be eligible to win
                          a subset of the token rewards and incentives.
                        </p>
                      </div>
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Founding Character</h4>
                        <p className="text-gray-400 text-sm">
                          These were an early, limited version of paid characters you could mint during the Settlement
                          Launch. Having a Founding Character grants players several in-game benefits, such as being
                          able to acquire NFTs as rewards when opening chests, item recycling features, and customizing
                          their character with cosmetics. This is in contrast to a free-to-play player, who would not
                          have access to these benefits.
                        </p>
                      </div>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4 mb-6">
                      <h4 className="text-lg font-bold text-white mb-2">Game Modes</h4>
                      <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>Roguelite Single Player PvE</li>
                        <li>Roguelite Co-op PvE</li>
                        <li>MMO Social Environment</li>
                      </ul>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                      <h4 className="text-lg font-bold text-white mb-2">Platforms</h4>
                      <div className="flex flex-wrap gap-3">
                        <Badge className="bg-gray-700 hover:bg-gray-600">Epic Games</Badge>
                        <Badge className="bg-gray-700 hover:bg-gray-600">Steam</Badge>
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
                    <p className="text-white font-semibold">The Beacon</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">Epic Games, Steam</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">Roguelite, RPG</p>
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
                    href="https://thebeacon.gg/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                    onClick={() => {
                      trackExternalLink("The Beacon Official Website", "https://thebeacon.gg/")
                    }}
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/The_Beacon_GG"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                    onClick={() => {
                      trackSocialLink("Twitter", "https://x.com/The_Beacon_GG")
                    }}
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.com/invite/thebeacon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                    onClick={() => {
                      trackSocialLink("Discord", "https://discord.com/invite/thebeacon")
                    }}
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord</span>
                  </Link>
                  <Link
                    href="https://www.youtube.com/watch?v=10BzSsMOZOw"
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
                  gameName="The Beacon"
                  platform="Epic Games"
                  storeUrl="https://store.epicgames.com/en-US/p/the-beacon-866697"
                  released={false}
                />
                <p className="text-gray-400 text-sm mt-2 text-center">Add to your Epic Games wishlist</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play The Beacon with The Wardens? Join our community for dungeon runs, character builds, and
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

              <RelatedGames currentGameSlug="the-beacon" currentGameGenres={["Roguelite", "RPG"]} />
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/game-hub">
              <Button
                className="bg-wardens-gold hover:bg-wardens-gold/90 text-black"
                onClick={() => {
                  trackNavigation("/game-hub")
                }}
              >
                Back to Game Hub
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

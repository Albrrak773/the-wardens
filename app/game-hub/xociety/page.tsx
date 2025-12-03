"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Globe, Twitter, MessageSquare, Youtube } from "lucide-react"
import { useScrollTop } from "@/hooks/use-scroll-top"
import RelatedGames from "@/components/related-games"
import SectionDivider from "@/components/section-divider"
import JoinCommunity from "@/components/join-community"
import GameCTA from "@/components/GameCTA"

export default function XocietyPage() {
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
                <Image src="/images/games/xociety-banner.png" alt="XOCIETY Banner" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image src="/images/games/xociety-logo.png" alt="XOCIETY Logo" fill className="object-cover" />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">XOCIETY</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Shooter</Badge>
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
                    value="corporations"
                    className="data-[state=active]:bg-wardens-gold data-[state=active]:text-black tab-header relative px-6 py-2 rounded-md transition-all duration-300"
                  >
                    Corporations
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-wardens-gold opacity-0 data-[state=active]:opacity-100 transition-opacity"></span>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Game Overview</h2>
                    <p className="text-gray-300 mb-6">Shoot, Earn, Pioneer: Now We Live in XOCIETY</p>
                    <p className="text-gray-300 mb-6">
                      XOCIETY is a POP Shooter with RPG progression, backed by HASHED, Sui, Spartan and KRAFTON.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Set in a deep Sci-Fi world. XOCIETY aims to redefine gaming experiences offering players economic
                      control, and transforming them into key decision-makers. Unlike traditional 3rd-person shooter
                      games, where a single user's activity has little impact on the broader game environment, decisions
                      in XOCIETY create dynamic ripple effects throughout the gameplay and environment.
                    </p>

                    <div className="aspect-video relative rounded-lg overflow-hidden glow-effect">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/HWw3LQ8ja20"
                        title="XOCIETY Official Trailer"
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
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Game Mode</h3>
                        <p className="text-gray-300">
                          XOCIETY features an Extraction Mode gameplay experience where players must navigate the world,
                          complete objectives, and extract safely with their loot.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Player Impact</h3>
                        <p className="text-gray-300">
                          Set in a deep Sci-Fi world, XOCIETY aims to redefine gaming experiences by offering players
                          economic control and transforming them into key decision-makers. Unlike traditional 3rd-person
                          shooter games, where a single user's activity has little impact on the broader game
                          environment, decisions in XOCIETY create dynamic ripple effects throughout the gameplay and
                          environment.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Economic Control</h3>
                        <p className="text-gray-300">
                          Players have unprecedented economic control within the game world. Your decisions affect not
                          just your own gameplay experience but the entire ecosystem of XOCIETY. This creates a truly
                          dynamic and player-driven world where your actions matter.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">RPG Progression</h3>
                        <p className="text-gray-300">
                          As a POP Shooter with RPG progression, XOCIETY allows players to develop their characters over
                          time, unlocking new abilities, equipment, and opportunities within the game world.
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="corporations" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Corporations (Factions)</h2>
                    <p className="text-gray-300 mb-6">
                      XOCIETY's In-Game Corporations represent a game-changing way to participate, shape, and be
                      rewarded for your time in a game. Each is controlled by those who hold XOCIETY Corporate Shares -
                      XCS.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Currently, 5 corporate giants rule over XOCIETY.{" "}
                      <em>All XOCIETY NPCs have been employed by these companies.</em>
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">ARENA STAR</h4>
                        <p className="text-gray-400 text-sm">
                          Manages all entertainment and arena operations content within XOCIETY and generates profits.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">FusionEdge Finance</h4>
                        <p className="text-gray-400 text-sm">
                          In a world where MOTUS energy doubles as currency, this company will handle financial services
                          and energy supply.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">GLOBAL MERCH DISTRIBUTORS</h4>
                        <p className="text-gray-400 text-sm">
                          An in-game items and resource distribution company for essentials, general goods, and fashion
                          items.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">MEDI FUTURE HEALTH</h4>
                        <p className="text-gray-400 text-sm">
                          Medical services and body modifications company in a world of advanced future tech, offering
                          BIO HACKS, enhancements, and more.
                        </p>
                      </div>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                      <h4 className="text-lg font-bold text-white mb-2">SURGENCE</h4>
                      <p className="text-gray-400 text-sm">A electronics and machinery company.</p>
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
                    <p className="text-white font-semibold">NDUS Interactive</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">Epic Games PC</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">Shooter, RPG</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Game Mode</p>
                    <p className="text-white font-semibold">Extraction Mode</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Status</p>
                    <Badge className="bg-green-600 hover:bg-green-700">In Development</Badge>
                  </div>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Social Links</h3>
                <div className="space-y-3">
                  <Link
                    href="https://xociety.io/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/xocietyofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.gg/xocietyofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord</span>
                  </Link>
                  <Link
                    href="https://www.youtube.com/watch?v=HWw3LQ8ja20"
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
                  gameName="XOCIETY"
                  platform="Epic Games"
                  storeUrl="https://store.epicgames.com/en-US/p/xociety-a7d5fe"
                  released={false}
                />
                <p className="text-gray-400 text-sm mt-2 text-center">Available for wishlist on Epic Games Store</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play XOCIETY with The Wardens? Join our community for game sessions, guides, and more!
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

              <RelatedGames currentGameSlug="xociety" currentGameGenres={["Shooter", "RPG"]} />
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

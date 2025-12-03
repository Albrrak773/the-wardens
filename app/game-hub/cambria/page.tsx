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

export default function CambriaPage() {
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
                <Image src="/images/games/cambria-banner.png" alt="Cambria Banner" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image src="/images/games/cambria-logo.png" alt="Cambria Logo" fill className="object-cover" />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Cambria</h1>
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

                <TabsContent value="overview" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">ABOUT THE GAME</h2>
                    <p className="text-gray-300 mb-6">
                      Old School Runescape style gameplay enters web3 with Cambria: Gold Rush.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Cambria is an experimental MMO with real stakes and onchain significance. Risk crypto to earn your
                      share of the rewards from a complex player-driven economy where millions of $$ changes daily via
                      permissionlessly composable finance. Play your own specialized role in high-stakes struggles for
                      ingame sovereignty and limited resources, set in a medieval fantasy universe heavily inspired by
                      oldschool MMOs like Runescape and Ultima Online.
                    </p>
                    <p className="text-gray-300 mb-6">
                      In Gold Rush, you compete with thousands of other adventurers to extract a fortune from the
                      remnants of a land devastated by an unexplained disaster. Every step outside the safe zones of the
                      Capital City is a calculated risk to acquire Artifacts, Curios, and Gems - items that can be
                      cashed in to Ser Althus at the Royal Treasury for Royal Favor and Coins.
                    </p>
                    <div className="aspect-video w-full relative rounded-lg overflow-hidden mb-6 bg-black/30 flex items-center justify-center">
                      <div className="text-center p-6">
                        <p className="text-wardens-gold font-semibold mb-2">Trailer Currently Unavailable on YouTube</p>
                        <p className="text-gray-300 mb-3">
                          Cambria has shared preview content on their Twitter account.
                        </p>
                        <Button className="bg-wardens-gold hover:bg-wardens-gold/90 text-black">
                          <Link
                            href="https://x.com/playcambria/status/1915140195629904126"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2"
                          >
                            View on Twitter
                          </Link>
                        </Button>
                      </div>
                    </div>
                    <p className="text-gray-300">
                      Hunt for treasure, explore dungeons, construct traps, and risk it all in PvP in this high risk
                      high reward MMORPG.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">GAME MODES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Duel Arena</h3>
                      <p className="text-gray-300">
                        1v1 duels where you wager ETH on the outcome. Test your skills against other players in
                        high-stakes combat where your crypto is on the line.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Gold Rush</h3>
                      <p className="text-gray-300">
                        The full game mode, a competitive MMO where players compete to extract ETH and other rewards.
                        Venture beyond the safety of the Capital City to gather valuable resources, craft items, and
                        engage in PvP combat.
                      </p>
                    </div>

                    <div className="bg-black/30 border border-wardens-gold/10 rounded p-4 mt-8">
                      <h4 className="text-lg font-medium text-wardens-gold mb-2">Risk vs. Reward</h4>
                      <p className="text-gray-400">
                        Every expedition outside the safe zones is a calculated risk. The further you venture, the more
                        valuable the resources you can find, but the greater the danger from both monsters and other
                        players.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">KEY FEATURES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Risk-to-Earn</h3>
                      <p className="text-gray-300">
                        Players risk their onchain assets (high risk) for high reward. PvP is a fundamental part of
                        gameplay - hunting down and robbing other players, hoarding resources, manipulating markets, and
                        more.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Player-driven Economy</h3>
                      <p className="text-gray-300">
                        Almost all of the weapons, armor, etc. in game are crafted by players, powering a dynamic
                        in-game economy that includes a native in-game auction house, p2p trading, mailbox, shops, etc.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Real Specialization</h3>
                      <p className="text-gray-300">
                        Chart your own path to dominance in the in-game economy by choosing the skills and combat
                        specializations that you want to master. Carve out your niche as a famed smith, a power
                        gatherer, or crafty engineer, or any combination of the above.
                      </p>
                    </div>

                    <div className="bg-black/30 border border-wardens-gold/10 rounded p-4 mt-8">
                      <h4 className="text-lg font-medium text-wardens-gold mb-2">Oldschool Inspiration</h4>
                      <p className="text-gray-400">
                        Cambria draws heavy inspiration from classic MMORPGs like Runescape and Ultima Online, bringing
                        their beloved gameplay mechanics into the web3 era with real economic stakes.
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
                    <p className="text-white font-semibold">Cambria</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">Browser</p>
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
                    href="https://cambria.gg/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/playcambria"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.gg/playcambria"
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
                  <GameCTA gameName="Cambria" platform="Browser" storeUrl="https://lobby.cambria.gg/" released={true} />
                  <p className="text-gray-400 text-sm text-center">Play directly in your browser</p>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Cambria with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames currentGameSlug="cambria" currentGameGenres={["MMORPG", "Adventure", "RPG"]} />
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

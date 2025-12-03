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

export default function FaenoraVersePage() {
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
                  src="/images/games/faenoraverse-banner.png"
                  alt="FaenoraVerse Banner"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/faenoraverse-logo.png"
                        alt="FaenoraVerse Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">FaenoraVerse</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">RPG</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Strategy</Badge>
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
                      To The Grave: The Hunters of Faenora is a standalone, high-stakes tactical roguelite game built to
                      capture the nostalgia of classic tactics RPG games with modern replayability and innovative
                      features. Players form squads of hunters to face off against monstrous Netherbeasts in turn-based,
                      strategic battles.
                    </p>
                    <p className="text-gray-300 mb-6">
                      The game emphasizes high-risk, high-reward scenarios, offering players the chance to earn valuable
                      in-game tokens ($MCHY), engage with a player-driven economy and participate in community-governed
                      seasonal tournaments. While the game is free-to-play, it is not free-to-earn - anyone looking to
                      earn rewards from the economy will need to participate in it, such as by using an NFT character on
                      a hunt.
                    </p>

                    <h3 className="text-xl font-semibold text-wardens-gold mb-3">Game Vision & Background</h3>
                    <p className="text-gray-300 mb-4">
                      Rooted in the legacy of classic tactical RPGs like Final Fantasy Tactics and Ogre Battle, Hunters
                      of Faenora blends nostalgic strategy gameplay with modern blockchain capabilities. While the
                      original game, Wildlands of Faenora, offers a narrative-rich experience designed for traditional
                      players (wishlist it today on Steam!), Hunters of Faenora is a concentrated expression of
                      competitive tactics RPG gameplay.
                    </p>
                    <p className="text-gray-300 mb-6">
                      This separation allows players to choose their preferred level of immersion - narrative or
                      strategic - and offers Web3 users a deeper integration with NFT ownership and tokenized
                      progression. Hunters draws from the same FaenoraVerse universe and lore but centers entirely on
                      combat, character development and tournament play.
                    </p>

                    <div className="aspect-video w-full relative rounded-lg overflow-hidden mb-6">
                      <iframe
                        src="https://www.youtube.com/embed/PYmk_5qFgaI"
                        title="FaenoraVerse Trailer"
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
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Adventure Mode</h3>
                      <p className="text-gray-300 mb-4">
                        Experience turn-based, strategic battles as you form squads of hunters to face off against
                        monstrous Netherbeasts. Each battle requires careful planning and tactical positioning to
                        succeed in this high-stakes roguelite environment.
                      </p>
                      <p className="text-gray-300">
                        The game features classic turn-based tactical combat inspired by legendary strategy RPGs.
                        Players must carefully position their units, manage resources, and make strategic decisions that
                        can mean the difference between victory and defeat.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">KEY FEATURES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">DIGITAL COLLECTIBLES</h3>
                      <p className="text-gray-300 mb-4">
                        At the heart of the Hunters of Faenora are digital collectibles: NFT-based units known as
                        Mercenaries, Villagers and Heroes. Mercenaries are the primary combatants - each with a
                        randomized class, skillset, and rarity that define their combat potential.
                      </p>
                      <ul className="text-gray-300 space-y-2 mb-4 ml-4">
                        <li>
                          • <strong>Mercenaries:</strong> Elite combatants with full earning potential and customizable
                          abilities
                        </li>
                        <li>
                          • <strong>Villagers:</strong> Accessible alternative with 25% token rewards, perfect for new
                          players
                        </li>
                        <li>
                          • <strong>Heroes:</strong> Limited edition NFT characters with unique attributes and special
                          benefits
                        </li>
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">PLAYER-DRIVEN ECONOMY</h3>
                      <p className="text-gray-300 mb-4">
                        Engage with a dynamic economy powered by $MCHY tokens. Characters can be traded, rerolled, or
                        burned for tokens, creating a high-stakes, cyclical economy where every decision has real value.
                      </p>
                      <p className="text-gray-300">
                        The game is free-to-play but not free-to-earn - meaningful participation in the economy requires
                        investment and strategic thinking.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">SEASONAL TOURNAMENTS</h3>
                      <p className="text-gray-300">
                        Participate in community-governed seasonal tournaments where the best tacticians compete for
                        prestige and valuable rewards. These events showcase the highest level of strategic gameplay and
                        offer unique opportunities for recognition.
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
                    <p className="text-white font-semibold">2TG Entertainment</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">Steam</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">RPG, Strategy</p>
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
                    href="https://www.faenora.world/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/FaenoraVerse"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <div className="flex items-center gap-2 text-gray-500">
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord (Coming Soon)</span>
                  </div>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">PLAY NOW</h3>
                <Button className="w-full bg-wardens-gold hover:bg-wardens-gold/90 text-black font-bold py-3 px-8 rounded-md text-lg animate-slow-pulse hover:animate-none hover:scale-105 transition-all duration-500 mb-3">
                  <Link
                    href="https://store.steampowered.com/app/3053990/To_The_Grave_The_Wildlands_of_Faenora/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full"
                  >
                    Wishlist The Game!
                  </Link>
                </Button>
                <p className="text-gray-400 text-sm text-center">Available for wishlist on Steam</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play FaenoraVerse with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames currentGameSlug="faenoraverse" currentGameGenres={["RPG", "Strategy"]} />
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

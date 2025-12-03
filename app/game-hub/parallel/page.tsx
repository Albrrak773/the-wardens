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

export default function ParallelPage() {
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
                <Image src="/images/games/parallel-banner.png" alt="Parallel Banner" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image src="/images/games/parallel-logo.png" alt="Parallel Logo" fill className="object-cover" />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Parallel</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">TCG</Badge>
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
                      Parallel is a free to play sci-fi themed digital trading card game.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Parallel is a free to play digital trading card game built in a thrilling sci-fi universe. Collect
                      cards, build decks, and battle your peers in a strategic battle for control of Earth. Combine
                      cards from one of the five factions and the Universal pool to create a 40 card deck.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Explore unique mechanics like Shroud's Singularity and Earthen's Decay as you fight your way to
                      victory. Leverage units, effects, upgrades, and relics on your path to power.
                    </p>
                    <div className="aspect-video w-full relative rounded-lg overflow-hidden mb-6">
                      <iframe
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/fIw_kHqE2Rw"
                        title="Parallel Trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                    <h3 className="text-xl font-semibold text-wardens-gold mb-3">Story</h3>
                    <p className="text-gray-300 mb-6">
                      Earth, once bountiful, was nearly depleted of its ability to sustain life. Humankind grew
                      increasingly desperate to find an unlimited source of energy to rely upon. Brilliant minds around
                      the world assembled for the sake of Earth's salvation. At a loss for alternatives, they began
                      experimenting with fission augmented by anti-matter. In their haste, they unleashed catastrophe on
                      an unprecedented scale. Fleeing certain death, the mass exodus of Earth began. This course led to
                      the inception of five parallel streams.
                    </p>
                    <p className="text-gray-300">
                      For 10,000 years each Parallel would advance their way of life far beyond the constraints of
                      Earth. New homes that were once considered fiction, became reality. However, at last, the spark
                      that humankind had kindled on Earth those millennia ago has ignited into the unlimited power
                      source that was promised, calling each Parallel back home. This energy-rich invitation brings new
                      conflict, as each Parallel believes Earth is theirs to claim.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">GAME MODES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Rookie Mode</h3>
                      <p className="text-gray-300">
                        A beginner-friendly mode designed to help new players learn the game mechanics and build their
                        confidence before entering competitive play.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Ranked</h3>
                      <p className="text-gray-300">
                        Competitive play where players battle to climb the ladder and earn rewards based on their
                        performance and ranking.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Unranked</h3>
                      <p className="text-gray-300">
                        Casual matches where players can test new decks and strategies without affecting their
                        competitive ranking.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">vs AI</h3>
                      <p className="text-gray-300">
                        Practice against computer-controlled opponents of varying difficulty levels to hone your skills.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Private</h3>
                      <p className="text-gray-300">
                        Create custom matches with friends to play with specific rules or practice particular
                        strategies.
                      </p>
                    </div>

                    <h2 className="text-2xl font-bold text-white mt-8 mb-4">FACTIONS</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">EARTHEN</h3>
                      <p className="text-gray-300">
                        The Earthen, a civilization of those left behind, remained and cultivated a thriving society
                        through patience and perseverance. Protect the earth with unrivaled defensive capabilities.
                        Enforce peace, or use the strength gifted by the cataclysmic priming to dictate the flow of
                        battle.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">KATHARI</h3>
                      <p className="text-gray-300">
                        The Kathari developed groundbreaking enhancements to the human genome deep below the frigid
                        surface of Jupiter's moon, Europa. Copy and clone your way to victory with overwhelming numbers.
                        Field cutting edge genetic science to unleash a whole host of symbiotic units.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">MARCOLIAN</h3>
                      <p className="text-gray-300">
                        The Marcolians, in pursuit of absolute supremacy rose and promptly laid claim to the entire red
                        planet of Mars. Wield lightning fast aggression as well as a plethora of devastating fire
                        support and armored vehicles in your relentless assault.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">AUGENCORE</h3>
                      <p className="text-gray-300">
                        The Augencore found refuge on their foundry ship Caine-1, augmenting themselves for deep space
                        travel. Utilize the iconic war machines of the Augencore. Pilot mechs into combat or bionically
                        enhance your units through upgrades until none can withstand.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">SHROUD</h3>
                      <p className="text-gray-300">
                        The Shroud, a mysterious presence in the universe– whereabouts currently unknown. Devastate
                        those who oppose through manipulating the battlefield and unleashing powerful late game units.
                      </p>
                    </div>

                    <div className="bg-black/30 border border-wardens-gold/10 rounded p-4 mt-8">
                      <h4 className="text-lg font-medium text-wardens-gold mb-2">Strategic Depth</h4>
                      <p className="text-gray-400">
                        Each faction offers unique playstyles and mechanics, allowing players to find the strategy that
                        best suits their preferences. Combine cards from your chosen faction with Universal cards to
                        create powerful synergies and devastating combos.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">KEY FEATURES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Deck Building</h3>
                      <p className="text-gray-300">
                        Collect cards and build your deck. Each deck consists of 40 cards, requiring a balance between
                        units, relics, upgrades, and effects. Craft a strategy that leverages the unique strengths of
                        your chosen faction.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Paragon Customization</h3>
                      <p className="text-gray-300">
                        Collect and customize your Paragon, your in-game avatar that represents you in battles. Unlock
                        new cosmetic options as you progress through the game.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Competitive Play</h3>
                      <p className="text-gray-300">
                        Test your skills against other players in unranked or ranked matches. Climb the competitive
                        ladder and earn rewards based on your performance.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Battle Pass</h3>
                      <p className="text-gray-300">
                        Complete quests and level up your battle pass to earn rewards, including new cards, cosmetics,
                        and in-game currency. New battle passes are released regularly with fresh content.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Unique Card Types</h3>
                      <p className="text-gray-300">Master the strategic use of different card types:</p>
                      <ul className="list-disc pl-6 text-gray-300 mt-2 space-y-1">
                        <li>Units - Characters and creatures that battle on your behalf</li>
                        <li>Relics - Powerful artifacts that provide ongoing effects</li>
                        <li>Upgrades - Enhancements that strengthen your units</li>
                        <li>Effects - One-time abilities that can turn the tide of battle</li>
                      </ul>
                    </div>

                    <div className="bg-black/30 border border-wardens-gold/10 rounded p-4 mt-8">
                      <h4 className="text-lg font-medium text-wardens-gold mb-2">Free-to-Play</h4>
                      <p className="text-gray-400">
                        Parallel is completely free to play, with all cards and features accessible without spending
                        money. Players can enhance their experience through optional purchases for cosmetics and
                        accelerated progression.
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
                    <p className="text-white font-semibold">Parallel Studios</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">Epic Games, App Store, Google Play Store</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">TCG, Strategy</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Status</p>
                    <Badge className="bg-green-600 hover:bg-green-700">Released</Badge>
                  </div>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Social Links</h3>
                <div className="space-y-3">
                  <Link
                    href="https://parallel.life/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/ParallelTCG"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.com/invite/paralleltcg"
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
                  gameName="Parallel"
                  platform="Epic Games"
                  storeUrl="https://store.epicgames.com/en-US/p/parallel-tcg-724880"
                  released={true}
                />
                <p className="text-gray-400 text-sm text-center mt-3">Available on Epic Games Store</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Parallel with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames currentGameSlug="parallel" currentGameGenres={["TCG", "Strategy", "Card Game"]} />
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

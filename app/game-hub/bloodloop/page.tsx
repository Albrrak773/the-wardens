"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Twitter, Globe, MessageSquare } from "lucide-react"
import { useScrollTop } from "@/hooks/use-scroll-top"
import RelatedGames from "@/components/related-games"
import SectionDivider from "@/components/section-divider"
import JoinCommunity from "@/components/join-community"
import GameCTA from "@/components/GameCTA"

export default function BloodloopPage() {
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
                <Image src="/images/games/bloodloop-banner.png" alt="Bloodloop Banner" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/bloodloop-logo.png"
                        alt="Bloodloop Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Bloodloop</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Shooter</Badge>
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
                    <h2 className="text-2xl font-bold text-white mb-4">ABOUT THE GAME</h2>
                    <p className="text-gray-300 mb-6">A fast-paced 5v5 tactical hero-shooter in a dystopian setting</p>
                    <p className="text-gray-300 mb-6">
                      Fight for what remains! Only the strongest endure in the world of Bloodloop, a fast-paced 5v5
                      hero-shooter set after the fall of Earth. Set in a dystopian future where factions vie for
                      control, BloodLoop unleashes a relentless combat system where teams of skilled heroes clash in
                      epic showdowns. Across distant colonies, four powerful factions fight to control exotic matter, a
                      resource tied to other dimensions.
                    </p>

                    <div className="aspect-video w-full relative rounded-lg overflow-hidden mb-8 glow-effect bg-black/30 flex items-center justify-center">
                      <iframe
                        width="100%"
                        height="100%"
                        src="https://www.youtube.com/embed/yoFlYe3jcYs"
                        title="Bloodloop Trailer"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="rounded-lg"
                      ></iframe>
                    </div>

                    <p className="text-gray-300 mb-6">
                      You play the game as one of the many enhanced heroes, each packed with unique powers unlocked
                      through the Bloodloop procedure.
                    </p>
                    <p className="text-gray-300 mb-6">
                      With intense gunplay, strategic teamwork, and a universe on the brink, every battle is a chance to
                      survive, and shape the future of humanity.
                    </p>
                    <p className="text-gray-300">
                      Full game launch is coming soon to Epic Games on 23rd of June, bringing with it a seasonal
                      leaderboard and battle pass.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">GAME MODES</h2>

                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-wardens-gold mb-3">Energy War</h3>
                      <p className="text-gray-300 mb-4">
                        Energy War is the main game mode, where two teams of 5 clash to control exotic matter nodes
                        across the map. Teams must strategically capture and defend these nodes to accumulate energy and
                        secure victory.
                      </p>
                    </div>

                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-wardens-gold mb-3">Team Deathmatch</h3>
                      <p className="text-gray-300 mb-4">
                        The classic competitive mode where two teams battle to achieve the highest number of
                        eliminations within the time limit. Coordination and hero synergy are key to dominating the
                        battlefield.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-wardens-gold mb-3">Free For All</h3>
                      <p className="text-gray-300 mb-4">
                        Every player for themselves in this chaotic mode where individual skill and quick reflexes
                        determine the victor. Choose your hero wisely as you'll need to adapt to multiple threats from
                        all directions.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">KEY FEATURES</h2>

                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-wardens-gold mb-3">Hero-Based Combat</h3>
                      <p className="text-gray-300 mb-4">
                        Choose from a diverse roster of heroes, each with unique abilities and playstyles. Master your
                        favorite character's powers and contribute to your team's strategy in different ways.
                      </p>
                    </div>

                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-wardens-gold mb-3">Dystopian Setting</h3>
                      <p className="text-gray-300 mb-4">
                        Battle across beautifully crafted maps set in a post-apocalyptic world where humanity fights for
                        survival among the ruins of civilization and newly established colonies.
                      </p>
                    </div>

                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-wardens-gold mb-3">Faction Warfare</h3>
                      <p className="text-gray-300 mb-4">
                        Four distinct factions compete for control of exotic matter, each with their own motivations,
                        technologies, and aesthetic. Align yourself with the faction that matches your playstyle and
                        values.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-wardens-gold mb-3">Seasonal Content</h3>
                      <p className="text-gray-300 mb-4">
                        Enjoy regular updates with new heroes, maps, and game modes. Climb the seasonal leaderboard and
                        progress through the battle pass to earn exclusive rewards and cosmetics.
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
                    <p className="text-white font-semibold">Bloodloop Lab</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">PC</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">Shooter, Action</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Game Modes</p>
                    <p className="text-white font-semibold">Energy War, Team Deathmatch, Free For All</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Status</p>
                    <Badge className="bg-green-600 hover:bg-green-700">Available</Badge>
                  </div>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Social Links</h3>
                <div className="space-y-3">
                  <Link
                    href="https://x.com/BloodLoopGAME"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://www.bloodloop.com/home"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Website</span>
                  </Link>
                  <Link
                    href="https://discord.gg/3gYUNSFnma"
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
                  gameName="Bloodloop"
                  platform="Epic Games"
                  storeUrl="https://store.epicgames.com/en-US/p/bloodloop-2c05b9"
                  released={true}
                />
                <p className="text-gray-400 text-sm text-center mt-3">Available on Epic Games Store</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Bloodloop with The Wardens community? Join our Discord server to connect with fellow
                  gamers!
                </p>
                <Button
                  className="w-full bg-wardens-gold hover:bg-wardens-gold/90 text-black"
                  onClick={() => {
                    window.open("https://discord.gg/thewardensgc", "_blank")
                  }}
                >
                  Join Discord
                </Button>
              </div>

              <RelatedGames currentGameSlug="bloodloop" currentGameGenres={["Shooter", "Action"]} />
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

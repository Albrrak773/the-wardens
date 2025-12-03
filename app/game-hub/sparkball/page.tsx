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

export default function SparkballPage() {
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
                <Image src="/images/games/sparkball-banner.jpg" alt="Sparkball Banner" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/sparkball-logo.jpg"
                        alt="Sparkball Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Sparkball</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">MOBA</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Action</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Sports</Badge>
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
                      A 4v4 sports brawler where Rocket League meets League of Legends
                    </p>
                    <p className="text-gray-300 mb-6">
                      Sparkball is a 4v4 adrenaline-packed 'sports brawler' where players select from a cast of lovably
                      unique heroes and carefully balance both ballin' and brawlin' to score in the enemy team's goal!
                      Affectionately described as League of Legends meets Rocket League (or Kung Fu-tbol!), Sparkball
                      grips you immediately with its dopamine-inducing take on combat sports and keeps you coming back
                      for more as you strive to master its surprisingly complex strategies.
                    </p>
                    <div className="aspect-video w-full relative rounded-lg overflow-hidden mb-6">
                      <iframe
                        src="https://www.youtube.com/embed/Fvk0a0wvUzk"
                        title="Sparkball Official Trailer"
                        className="w-full h-full"
                        allowFullScreen
                      />
                    </div>
                    <p className="text-gray-300">
                      Experience fast-paced action where strategy meets sports in this unique multiplayer experience
                      that combines the best elements of MOBAs and sports games.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">GAME LOOP</h2>

                    <div className="mb-6">
                      <p className="text-gray-300 mb-4">
                        Sparkball matches are best of 3 rounds, with each round decided by goal score. Each round
                        typically lasts 5 minutes.
                      </p>
                      <p className="text-gray-300 mb-6">Rounds are made up of 2 phases:</p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Tower Phase</h3>
                      <ul className="text-gray-300 space-y-2 ml-4">
                        <li>• Throw the ball into the tower to disable it (a 'Score')</li>
                        <li>• You have 10 seconds to destroy as many crystals as possible</li>
                        <li>
                          • Upon reaching 0% (typically ~3 scores), the tower is destroyed and the goalie will spawn
                        </li>
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Goalie Phase</h3>
                      <ul className="text-gray-300 space-y-2 ml-4">
                        <li>• On goalie spawn, a barrier is placed in front of the goal</li>
                        <li>• Destroy the Goal Barrier by:</li>
                        <li className="ml-4">◦ Throwing the ball at the goal barrier</li>
                        <li className="ml-4">◦ Attacking the Goalie Crystal with your abilities</li>
                        <li>
                          • Once the barrier is down, you have 20 seconds to score a GOAL before the barrier respawns
                          (one time only)
                        </li>
                      </ul>
                    </div>

                    <div className="bg-black/30 border border-wardens-gold/10 rounded p-4 mt-8">
                      <h4 className="text-lg font-medium text-wardens-gold mb-2">Strategic Depth</h4>
                      <p className="text-gray-400">
                        Master the balance between offense and defense, timing your abilities perfectly to control the
                        ball while disrupting enemy plays in this fast-paced sports brawler.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">KEY FEATURES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">4v4 PvP</h3>
                      <p className="text-gray-300">
                        Engage in intense 4v4 multiplayer matches where teamwork and individual skill combine to create
                        thrilling competitive gameplay.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Custom Lobbies</h3>
                      <p className="text-gray-300">
                        Create private matches with friends and customize game settings to practice strategies or just
                        have fun with your squad.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Training Mode</h3>
                      <p className="text-gray-300">
                        Perfect your skills in dedicated training modes, learn hero abilities, and master the complex
                        mechanics that make Sparkball unique.
                      </p>
                    </div>

                    <div className="bg-black/30 border border-wardens-gold/10 rounded p-4 mt-8">
                      <h4 className="text-lg font-medium text-wardens-gold mb-2">Unique Hero Cast</h4>
                      <p className="text-gray-400">
                        Choose from a diverse roster of lovably unique heroes, each with their own abilities and
                        playstyles that contribute to the strategic depth of every match.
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
                    <p className="text-white font-semibold">Opti Games</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">PC (Steam)</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">MOBA, Action, Sports</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Status</p>
                    <Badge className="bg-gray-600 hover:bg-gray-700">Not Available Yet</Badge>
                  </div>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Social Links</h3>
                <div className="space-y-3">
                  <Link
                    href="http://sparkball.gg/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/playSparkball"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.gg/playSparkball"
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
                <Button
                  disabled
                  className="w-full bg-gray-600 hover:bg-gray-600 text-gray-400 font-bold py-3 px-8 rounded-md text-lg cursor-not-allowed mb-3"
                >
                  Not Available Yet
                </Button>
                <p className="text-gray-400 text-sm text-center">Game is not yet available for play</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Sparkball with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames currentGameSlug="sparkball" currentGameGenres={["MOBA", "Action", "Sports"]} />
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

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

export default function FablebornePage() {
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

      <section className="pt-28 pb-16 relative">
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
                  src="/images/games/fableborne-banner.png"
                  alt="Fableborne Banner"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/fableborne-logo.png"
                        alt="Fableborne Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Fableborne</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">ARPG</Badge>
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
                    <h2 className="text-2xl font-bold text-white mb-4">About Fableborne</h2>
                    <p className="text-gray-300 mb-6">
                      Fableborne brings you into a world where strategy meets adrenaline-pumping action. Sculpt your
                      Kingdom and fortify it with robust defenses. Engage in thrilling ARPG combat as you raid rival
                      players Kingdoms.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Customize your Hero builds with equipment and abilities to overcome each challenge effectively.
                      Compete fiercely to rank first and earn rewards and power, marking your dominance in the
                      Fableborne.
                    </p>
                    <p className="text-gray-300 mb-6">
                      The game is divided into two main gameplay loops: ARPG Raiding, and Kingdom Defense, offering a
                      unique blend of action and strategy.
                    </p>

                    <div className="aspect-video relative rounded-lg overflow-hidden glow-effect">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/H-3AT7YLtkQ"
                        title="Fableborne Official Trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Game World & Gameplay</h2>
                    <p className="text-gray-300 mb-6">
                      Fableborne offers two distinct gameplay experiences that complement each other:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">ARPG Raiding</h3>
                        <p className="text-gray-300">
                          Start with Heroes inspired by classic RPG classes for an easy introduction to raiding. As
                          Heroes become rarer, expect surprising twists on these familiar classes. Mastery comes from
                          learning each Hero's unique ability combos and knowing when to push forward or fall back.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Kingdom Defense</h3>
                        <p className="text-gray-300">
                          Build your Kingdom and strategically optimise it to defeat raiders - you own your defense
                          strategy. Each Kingdom management decision you make is strategically meaningful. You will need
                          to customise your Kingdom by placing rooms and adding or removing connections.
                        </p>
                      </div>
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-4 mt-8">Strategic Elements</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Hero Selection</h3>
                        <p className="text-gray-300">
                          Analyse your opponent's Kingdom and choose your Hero wisely, as Imperial bosses are designed
                          to counter specific Heroes. You'll need to study the Kingdoms elemental system of weaknesses
                          and resistances to have a chance at winning.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Resource Management</h3>
                        <p className="text-gray-300">
                          Your resource production directly influences your leaderboard ranking. Your Crafter units will
                          be damaged and produce slower if they are defeated. Decide which resources are most precious
                          for your needs, and decide which path to take in your opponent's Kingdom.
                        </p>
                      </div>
                    </div>

                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-wardens-gold mb-2">Kingdom Growth</h3>
                      <p className="text-gray-300">
                        Start your journey as a small Kingdom. Level up to grow your Kingdom's size and acquire new,
                        more powerful Defense Units. As you progress, you'll unlock more strategic options and face
                        greater challenges.
                      </p>
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-4">Game Modes</h2>
                    <p className="text-gray-300 mb-6">Fableborne offers two interconnected game modes:</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">ARPG Raiding</h3>
                        <p className="text-gray-300">
                          Take control of your Hero and raid other players' Kingdoms in real-time action combat. Use
                          your skills and abilities strategically to overcome defenses and collect valuable resources.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Kingdom Defense</h3>
                        <p className="text-gray-300">
                          Design and fortify your Kingdom to protect your resources from other raiders. Place defensive
                          structures, traps, and units strategically to create the ultimate defense.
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
                        <h4 className="text-lg font-bold text-white mb-2">Dual Gameplay Experience</h4>
                        <p className="text-gray-400 text-sm">
                          Fableborne uniquely combines fast-paced ARPG combat with strategic kingdom building and
                          defense, offering two complementary gameplay styles that enhance each other.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Hero Customization</h4>
                        <p className="text-gray-400 text-sm">
                          Customize your Hero with different equipment and abilities to create unique builds that suit
                          your playstyle and counter specific defensive strategies.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Strategic Kingdom Building</h4>
                        <p className="text-gray-400 text-sm">
                          Design your Kingdom layout, place defensive structures, and create a unique fortress that
                          reflects your strategic thinking and playstyle.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Competitive Leaderboards</h4>
                        <p className="text-gray-400 text-sm">
                          Compete against other players to climb the rankings, earn rewards, and establish your
                          dominance in the world of Fableborne.
                        </p>
                      </div>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                      <h4 className="text-lg font-bold text-white mb-2">Elemental System</h4>
                      <p className="text-gray-400 text-sm mb-4">
                        Master the game's elemental system of weaknesses and resistances to gain tactical advantages in
                        combat:
                      </p>
                      <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>Study your opponents' defenses to identify elemental vulnerabilities</li>
                        <li>Choose Heroes with elemental advantages against specific defensive structures</li>
                        <li>Customize your Kingdom's defenses to counter popular raiding strategies</li>
                        <li>Adapt your tactics based on the elemental composition of enemy Kingdoms</li>
                        <li>Collect and upgrade Heroes with diverse elemental affinities</li>
                      </ul>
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
                    <p className="text-white font-semibold">Pixion Games</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">App Store, Google Play</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">ARPG, Strategy</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Release Date</p>
                    <p className="text-white font-semibold">Coming Soon</p>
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
                    href="https://fableborne.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/fableborne"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.gg/fableborne"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord</span>
                  </Link>
                  <Link
                    href="https://www.youtube.com/watch?v=H-3AT7YLtkQ"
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
                <GameCTA gameName="Fableborne" platform="Mobile" storeUrl="https://fableborne.com/" released={false} />
                <p className="text-gray-400 text-sm text-center mt-3">Coming Soon to App Store & Google Play</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Fableborne with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames currentGameSlug="fableborne" currentGameGenres={["ARPG", "Strategy"]} />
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

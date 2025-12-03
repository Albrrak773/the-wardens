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

export default function TheBornlessPage() {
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
                  src="/images/games/the-bornless-banner.png"
                  alt="The Bornless Banner"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/the-bornless-logo.png"
                        alt="The Bornless Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">The Bornless</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Survival</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Horror</Badge>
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
                    <h2 className="text-2xl font-bold text-white mb-4">About The Bornless</h2>
                    <p className="text-gray-300 mb-6">
                      The Bornless is an action horror FPS with PvP and PvE features. Step into Ritual Mode, a
                      relentless PvPvE survival horror extraction that tests your resilience against demonic forces and
                      rival players.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Begin your harrowing journey in an isolated cabin and navigate through the dense, mist-shrouded
                      forests of Farmouth Island. Collect crucial resources, tackle mysterious objectives, and survive
                      the terror that lurks around every corner.
                    </p>
                    <p className="text-gray-300 mb-6">
                      The Bornless combines intense survival horror with extraction gameplay, creating a unique
                      experience where players must navigate through haunting landscapes, fight for Sigils, battle
                      cultists and demons to complete quests, and gather valuable items - all while facing the threat of
                      other players.
                    </p>

                    <div className="aspect-video relative rounded-lg overflow-hidden glow-effect">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/D2iszf_XJqk"
                        title="The Bornless Official Trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Gameplay Phases</h2>
                    <p className="text-gray-300 mb-6">
                      The Bornless offers a unique gameplay loop divided into three main phases:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Phase 1: Loot and Explore</h3>
                        <p className="text-gray-300">
                          Start in a secluded cabin with your duo partner, armed with your standard loadout or the
                          spoils from previous missions. Venture through haunting landscapes, fight for Sigils, battle
                          cultists and demons to complete quests, and gather valuable items.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Phase 2: The Ritual</h3>
                        <p className="text-gray-300">
                          Use Incense to activate ancient ritual sites known as Gates, summoning events yield rare
                          Sigils necessary for the final confrontation. Each completed ritual exposes you to danger,
                          highlighting your location to rival players.
                        </p>
                      </div>
                    </div>

                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-wardens-gold mb-2">Phase 3: Hunt or Be Hunted</h3>
                      <p className="text-gray-300">
                        Complete the ritual, invoke the demon, and hunt the remaining players, who must find an
                        extraction point before the time runs out to escape the island.
                      </p>
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-4">Game Modes</h2>
                    <p className="text-gray-300 mb-6">
                      The Bornless currently features one main game mode with more planned for the future:
                    </p>

                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-wardens-gold mb-2">Ritual Mode (PvPvE)</h3>
                      <p className="text-gray-300">
                        A relentless PvPvE survival horror extraction that tests your resilience against demonic forces
                        and rival players. Begin your harrowing journey in an isolated cabin and navigate through the
                        dense, mist-shrouded forests of Farmouth Island.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Key Features</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Ritual Mode</h4>
                        <p className="text-gray-400 text-sm">
                          Immerse yourself in the core PvPvE experience of The Bornless. Navigate through three intense
                          phases: Loot and Explore, The Ritual, and Hunt or Be Hunted—as you and your partner seek to
                          embody or outwit the demonic entities that stalk Farmouth Island.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Dynamic Environment</h4>
                        <p className="text-gray-400 text-sm">
                          Traverse a large open landscape filled with various challenges. Utilize vehicles for
                          transportation and strategic advantages while exploring various terrains, from dense forests
                          to mysterious abandoned towns.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Customization and Growth</h4>
                        <p className="text-gray-400 text-sm">
                          Develop from a simple cabin to a fortified base. Customize your loadout with powerful weapons
                          and Black Magick abilities, enhancing your strategic options and chances of survival.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Seasonal Player Progression</h4>
                        <p className="text-gray-400 text-sm">
                          Show off your experience by unlocking new skins, loadouts, and other customization options as
                          you level up.
                        </p>
                      </div>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                      <h4 className="text-lg font-bold text-white mb-2">Factions and Safehouses</h4>
                      <p className="text-gray-400 text-sm mb-4">
                        Join or create factions to engage in global campaigns and seasonal tournaments. Build and
                        customize your Safehouse, a pre-match hub that is a testament to your success in The Bornless.
                      </p>
                      <ul className="list-disc list-inside text-gray-300 space-y-2">
                        <li>Create and customize your own faction</li>
                        <li>Engage in global faction campaigns</li>
                        <li>Build and upgrade your Safehouse</li>
                        <li>Showcase your achievements and trophies</li>
                        <li>Participate in seasonal faction tournaments</li>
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
                    <p className="text-white font-semibold">Cathedral Studios</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">PC (Steam)</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">Survival, Horror, Action</p>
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
                    href="https://www.thebornless.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/theBornlessGame/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.com/invite/thebornless"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord</span>
                  </Link>
                  <Link
                    href="https://www.youtube.com/watch?v=D2iszf_XJqk"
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
                  gameName="The Bornless"
                  platform="Epic Games"
                  storeUrl="https://store.epicgames.com/en-US/p/the-bornless-6671a5"
                  released={false}
                />
                <p className="text-gray-400 text-sm mt-2 text-center">Available for wishlist on Epic Games Store</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play The Bornless with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames currentGameSlug="the-bornless" currentGameGenres={["Survival", "Horror", "Action"]} />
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

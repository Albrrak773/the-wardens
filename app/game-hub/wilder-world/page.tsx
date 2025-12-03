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

export default function WilderWorldPage() {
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
                  src="/images/games/wilder-world-banner.jpg"
                  alt="Wilder World Banner"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/wilder-world-logo.jpg"
                        alt="Wilder World Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Wilder World</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Action</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Shooter</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Racing</Badge>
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
                      A massive open-world metaverse where you can race, fight, explore and build.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Wilder World is a massive open-world metaverse where you can race, fight, explore and build.
                      Engage in high-speed street races, intense FPS battles, RPG-driven missions and own everything
                      from land to vehicles—all within Wilder World.
                    </p>
                    <h3 className="text-xl font-semibold text-wardens-gold mb-3">Story</h3>
                    <p className="text-gray-300 mb-6">
                      Wiami has been invaded by The FORUM, a rogue Artificial Intelligence that has breached the city's
                      defenses in pursuit of the KERNEL — the device that powers Wilder World. Will you rise to defend
                      the simulation, or fall to the whims of The FORUM. Your objective is to defend the city of Wiami -
                      a vibrant neon-lit, cyberpunk metropolis spanning 10 districts and 100+ neighborhoods.
                    </p>
                    <div className="aspect-video w-full relative rounded-lg overflow-hidden mb-6">
                      <iframe
                        src="https://www.youtube.com/embed/7G8SwYp6gPo"
                        title="Wilder World Trailer"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      ></iframe>
                    </div>
                    <h3 className="text-xl font-semibold text-wardens-gold mb-3">Characters and Factions</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-lg font-medium text-white mb-2">The Wilders</h4>
                        <p className="text-gray-300">
                          The main characters that players will either control or interact with throughout the game.
                        </p>
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-white mb-2">The FORUM</h4>
                        <p className="text-gray-300">
                          The primary opposing forces, including The FORUM and their agents, who are controlled by the
                          ANUNNAKI and have a mission to overtake Wilder World to gain control of reality.
                        </p>
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-white mb-2">The KIN and the CHOSEN</h4>
                        <p className="text-gray-300">
                          A diverse cast of support characters who add depth and complexity to the story, each with
                          their own motivations and backstories.
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">GAMEPLAY</h2>
                    <p className="text-gray-300 mb-6">
                      Blending high-speed racing, tactical combat, and immersive exploration across a vast,
                      interconnected open world. Players customize avatars, earn resources and engage in quests,
                      challenges and social events. Progression is skill-based and economy-driven. It's a dynamic world
                      where play fuels creation.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Wilder World is built around four core gameplay pillars, each offering unique experiences and
                      opportunities:
                    </p>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Race</h3>
                      <p className="text-gray-300">
                        Engage in racing and multi-modal transportation across the cyberpunk metropolis of Wiami.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Explore</h3>
                      <p className="text-gray-300">
                        Enjoy classic exploration, leveling up, and completing quests throughout the vast open world
                        spanning 10 districts and 100+ neighborhoods.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Combat</h3>
                      <p className="text-gray-300">
                        Participate in first-person and group combat against The FORUM and other players in intense
                        tactical battles.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Earn</h3>
                      <p className="text-gray-300">
                        Have the ability to earn real money inside of Wilder World through the player-driven economy and
                        blockchain integration.
                      </p>
                    </div>

                    <div className="bg-black/30 border border-wardens-gold/10 rounded p-4 mt-8">
                      <h4 className="text-lg font-medium text-wardens-gold mb-2">Open World Metaverse</h4>
                      <p className="text-gray-400">
                        Experience a truly massive open-world metaverse where every action has consequences and every
                        choice shapes your journey through the cyberpunk city of Wiami.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">KEY FEATURES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Become the Main Character</h3>
                      <p className="text-gray-300">
                        The journey to Wilder World begins with you. In this world you are the main character and you
                        cast the vision for what becomes your journey. Wilder World is a player-owned, operated, and
                        governed realm, shaped by citizens united to mold this expansive frontier in their image.
                        Citizenship is secured through a ZERO ID (ZID)—a sovereign identity minted on the ZNS Protocol,
                        ensuring decentralized governance.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Leveling Up</h3>
                      <p className="text-gray-300">
                        Similar to the game of life, the purpose of Wilder World is to evolve. This means gaining
                        valuable in-world experiences, learning, adapting and growing, to level up your character.
                        Wilder World has a robust skill tree that evolves as you evolve, and will have new career paths
                        added over time.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Social Experiences</h3>
                      <p className="text-gray-300">
                        Social experiences form the cultural and creative heartbeat of Wilder World, blending
                        entertainment, commerce, and connectivity into a vibrant new type of human experience. While the
                        foundations of a thriving social ecosystem already pulse within Wilder World, this space is
                        poised to ignite as we unleash AI-powered tools that put creators at the forefront.
                      </p>
                    </div>

                    <div className="bg-black/30 border border-wardens-gold/10 rounded p-4 mt-8">
                      <h4 className="text-lg font-medium text-wardens-gold mb-2">Decentralized Governance</h4>
                      <p className="text-gray-400">
                        Experience true ownership and governance through blockchain technology, where your citizenship
                        and identity are secured through immutable code and decentralized protocols.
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
                    <p className="text-white font-semibold">Wilder World</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">PC (Epic Games)</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">Action, Shooter, Racing</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Status</p>
                    <Badge className="bg-green-600 hover:bg-green-700">Available Now</Badge>
                  </div>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Social Links</h3>
                <div className="space-y-3">
                  <Link
                    href="https://www.wilderworld.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/WilderWorld"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.com/invite/wilderworld"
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
                  <GameCTA
                    gameName="Wilder World"
                    platform="Epic Games"
                    storeUrl="https://store.epicgames.com/en-US/p/wilder-world-wilder-world-alpha-b4ccf8"
                    released={true}
                  />
                  <p className="text-gray-400 text-sm text-center">Available now on Epic Games</p>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to explore Wilder World with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames currentGameSlug="wilder-world" currentGameGenres={["Action", "Shooter", "Racing"]} />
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

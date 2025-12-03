"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Twitter, MessageSquare, Youtube } from "lucide-react"
import { useScrollTop } from "@/hooks/use-scroll-top"
import RelatedGames from "@/components/related-games"
import SectionDivider from "@/components/section-divider"
import JoinCommunity from "@/components/join-community"
import GameCTA from "@/components/GameCTA"

export default function EnginesOfFuryPage() {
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
                  src="/images/games/engines-of-fury.png"
                  alt="Engines of Fury Banner"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/engines-of-fury.png"
                        alt="Engines of Fury Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Engines of Fury</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Top-down</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">
                          Extraction Shooter
                        </Badge>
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
                    <h2 className="text-2xl font-bold text-white mb-4">Intense Top-down Extraction Shooter</h2>
                    <p className="text-gray-300 mb-6">
                      Engines of Fury is a high-stakes, ever-evolving PvPvE battleground where your unique gear
                      combinations and strategic enhancements define whether you'll outlast your foes—or become their
                      prey.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Battle dangerous alien mutants with your friends or solo in an unforgiving post-apocalyptic
                      wasteland. Craft countless builds by combining hundreds of gear types with unique abilities.
                    </p>
                    <div className="aspect-video relative rounded-lg overflow-hidden glow-effect">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/zHR2S8dFHI0"
                        title="Engines of Fury Trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Face the Fury</h2>
                    <p className="text-gray-300 mb-6">
                      The world has collapsed. The last remaining survivors are left to battle deadly alien creatures.
                      And each other.
                    </p>

                    <h3 className="text-xl font-bold text-wardens-gold mb-4">Your Ultimate Loadout</h3>
                    <p className="text-gray-300 mb-6">
                      Choose between a never-ending roster of different weapon and armor combinations for a build that
                      fits your play style. Outfit your raider with an arsenal of rapid-firing assault rifles,
                      flame-spewing shotguns, or toxic rocket launchers. Upgrade your armor with force field shields or
                      raw metal plating ready to withstand the most gruesome explosions.
                    </p>

                    <p className="text-gray-300 mb-6">
                      Inject Medussal cells to level up your abilities - or gain new ones. Increase your intelligence,
                      strength and agility for your own unique character combination. Evolve mutant abilities and summon
                      lightning bolts, sprout chitinous blades or cloak yourself in shimmering invisibility. Tailor
                      every aspect of your character for the most lethal combination.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Intense Action</h4>
                        <p className="text-gray-400 text-sm">
                          The hunting grounds of Stoneport are a treacherous place. You will encounter numerous distinct
                          enemy types each with their own unique mechanics and synergies. Come poorly equipped and meet
                          a quick death. Come prepared you just might survive.
                        </p>
                      </div>
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">PvPvE Combat</h4>
                        <p className="text-gray-400 text-sm">
                          But beware of other raiders just like you lest you meet a swift end. The battlefield is filled
                          with both AI enemies and other players looking to take your hard-earned loot.
                        </p>
                      </div>
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Extraction Mode</h4>
                        <p className="text-gray-400 text-sm">
                          Enter the battlefield, gather resources, complete objectives, and extract safely with your
                          loot. Every decision matters in this high-stakes environment.
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Game Features</h2>

                    <h3 className="text-xl font-bold text-wardens-gold mb-4">Build to Survive</h3>
                    <p className="text-gray-300 mb-6">
                      Your hideout is your key base of operations, your last line of defense. Upgrade its modules to
                      research and craft new weapon, armor and consumable item types. Transform the scrap you find into
                      lethal tools of destruction or trade with others for more exotic materials.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Customize its appearance, upgrade its modules, increase its power. Your survival is at stake!
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Weapon Customization</h4>
                        <ul className="list-disc list-inside text-gray-300 space-y-2">
                          <li>
                            <span className="text-wardens-gold font-semibold">Diverse Arsenal:</span> From rapid-firing
                            assault rifles to flame-spewing shotguns
                          </li>
                          <li>
                            <span className="text-wardens-gold font-semibold">Unique Combinations:</span> Create your
                            perfect loadout with hundreds of possible combinations
                          </li>
                          <li>
                            <span className="text-wardens-gold font-semibold">Upgradable Systems:</span> Enhance your
                            weapons with scavenged materials and research
                          </li>
                        </ul>
                      </div>
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Character Abilities</h4>
                        <ul className="list-disc list-inside text-gray-300 space-y-2">
                          <li>Inject Medussal cells to gain and upgrade abilities</li>
                          <li>Customize strength, intelligence, and agility attributes</li>
                          <li>Develop mutant powers like lightning summoning and invisibility</li>
                          <li>Create unique character builds for different playstyles</li>
                        </ul>
                      </div>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                      <h4 className="text-lg font-bold text-white mb-2">Platforms</h4>
                      <div className="flex flex-wrap gap-3">
                        <Badge className="bg-gray-700 hover:bg-gray-600">Epic Games</Badge>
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
                    <p className="text-white font-semibold">Engines of Fury</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">Epic Games</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">Top-down Extraction Shooter</p>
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
                    href="http://bit.ly/EOFWebsite"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/EnginesOfFury"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="http://discord.gg/eof"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord</span>
                  </Link>
                  <Link
                    href="https://www.youtube.com/watch?v=zHR2S8dFHI0"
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
                  gameName="Engines of Fury"
                  platform="Epic Games"
                  storeUrl="https://store.epicgames.com/en-US/p/engines-of-fury-1489b6"
                  released={false}
                />
                <p className="text-gray-400 text-sm text-center mt-3">Game currently in development</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Engines of Fury with The Wardens? Join our community for extraction strategies, loadout
                  tips, and more!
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

              <RelatedGames currentGameSlug="engines-of-fury" currentGameGenres={["Top-down", "Extraction Shooter"]} />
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

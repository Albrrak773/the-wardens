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

export default function EterniumAscendedPage() {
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
                  src="/images/games/eternium-banner.jpg"
                  alt="Eternium Ascended Banner"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/eternium-logo.jpg"
                        alt="Eternium Ascended Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Eternium Ascended</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">ARPG</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Roguelite</Badge>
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
                    <p className="text-gray-300 mb-6">A classic ARPG with incredible itemisation and 200k Web2 MAU</p>
                    <p className="text-gray-300 mb-6">
                      Eternium is a beautifully crafted Action RPG, reminiscent of the great classics.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Play as a Mage, Warrior or Bounty Hunter, wielding a sword, axe, staff or gun. Level up to learn
                      new abilities and increase your attributes.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Open treasure chests to loot gold, gemstones and battle gear. Equip shiny breastplates, menacing
                      helmets and hoods, spiked shoulder pads, mysterious cloaks or capes. Protect yourself with a
                      shield, or choose to wield two weapons as a warrior.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Rescue your tank, healer and ranger companions who will join you in battle. Use their abilities
                      together with yours to create rewarding and powerful tactical combos.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Experience a refreshing storyline, filled with interplanetary intrigue and seasoned with funny
                      characters. Hunt your arch-enemy, Ragadam, across the worlds, while trying to uncover and undo his
                      twisted plans.
                    </p>

                    <div className="aspect-video w-full relative rounded-lg overflow-hidden mb-6">
                      <iframe
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/84ZyIwnMgN8"
                        title="Eternium Ascended Trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>

                    <h3 className="text-xl font-semibold text-wardens-gold mb-4 mt-8">Story</h3>
                    <p className="text-gray-300 mb-6">
                      Battle skeletons, zombies, automatons, aliens, demons, dragons and many other creatures, across
                      four beautifully hand-crafted worlds, or in endless generated levels. Venture into dark caves and
                      dungeons, explore forests, villages and graveyards, lay siege to demon controlled castles, brave
                      snowy mountain peaks, travel to the moon, slay strange creatures among craters and canyons, and
                      beyond, to the deserts, pyramids and jungles of the red planet.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">GAMEPLAY</h2>
                    <p className="text-gray-300 mb-6">
                      Eternium is a fast-paced action RPG with rogue-lite elements. The game combines fast-paced ranged
                      and melee combat mechanics with various rogue-lite elements such as procedurally generated levels,
                      progressively challenging gameplay, and limited resources, encouraging endless amounts of
                      play-throughs.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Embark on an epic journey through space, where you must assemble an elite team or join forces with
                      up to three players to take on the toughest challenges in the game. Shoot and slash colossal
                      bosses and emerge victorious in your own unique way.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Eternium is a story-rich role-playing game packed with epic quests, bosses, and battles within the
                      never-before-seen fantasy world of Sipheria. Unlock new destinations, unleash forgotten memories
                      and uncover the mystery behind the story. Every dungeon is randomly generated, bringing new
                      surprises and obstacles on each expedition. Learn from your falls. Every dungeon is a new story,
                      every quest is a new adventure.
                    </p>

                    <h3 className="text-xl font-semibold text-wardens-gold mb-4 mt-8">GAME MODES</h3>
                    <p className="text-gray-300 mb-6">
                      Eternium has several game modes to suit all gamers from full-timers to those with little free
                      time.
                    </p>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-wardens-gold mb-2">Seasonal Mode</h4>
                      <p className="text-gray-300">
                        Play 10 hours of eternium at your convenience over a 14 day window and compete in a pure skill
                        mode for prizes. Every season your character resets, perfect for new players or casual gamers
                        too.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-wardens-gold mb-2">Eternal Mode</h4>
                      <p className="text-gray-300">
                        Want to flex your items and build the most powerful character in the entire Cosmic Prime
                        Universe - this mode is for you, grind out levels and stomp your way through 50 unique levels
                        over 4 worlds and 3 difficulty settings and smash your way through ever harder trials to finish
                        top of the leaderboard. Perfect for those players who love the grind.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-wardens-gold mb-2">Gone Rogue</h4>
                      <p className="text-gray-300">
                        Want to spin up a tournament with friends or compete in a winner takes all game of skill and
                        decision making - Then gone rogue is for you. This roguelike mode combines skill and thought as
                        you battle through a host of levels building your character as you go, who will make it furthest
                        and claim the prize?
                      </p>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-wardens-gold mb-2">Guild Wars and World Bosses</h4>
                      <p className="text-gray-300">
                        Do you have the most powerful gaming community? Work together in asynchronous multiplayer (no
                        more staying up until 2am for an event) and battle against other guilds to assert your dominance
                        and be crowned the strongest of all. Can be played in either seasonal OR Eternal mode.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">FEATURES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Unique Itemisation</h3>
                      <p className="text-gray-300">
                        Incredibly deep itemisation and seasonal items make every time you step into Eternium Ascended a
                        new experience. Gesture based casting is a fresh and unique way to deliver abilities onto the
                        heads of your enemies.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Prize Pools</h3>
                      <p className="text-gray-300">
                        With a plethora of game modes there is something for everyone with every mode offering a prize
                        pool for the worthy winners.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Esport Competitions</h3>
                      <p className="text-gray-300">
                        Eternium Ascended is bringing Esports to your couch - allowing you to compete in a pure skill
                        frenzy for real prizes at a time that is convenient to you.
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
                    <p className="text-white font-semibold">Starforged Games</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">PC (Windows) & Mobile</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">ARPG, Roguelite</p>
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
                    href="https://Eternium.fun"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/eterniumascend"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.gg/F22VhbEwye"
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
                    gameName="Eternium Ascended"
                    platform="PC & Mobile"
                    storeUrl="https://Eternium.fun"
                    released={false}
                  />
                  <p className="text-gray-400 text-sm text-center">Coming Soon</p>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Eternium Ascended with The Wardens? Join our community for gameplay tips, events, and
                  more!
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

              <RelatedGames currentGameSlug="eternium-ascended" currentGameGenres={["ARPG", "Roguelite", "RPG"]} />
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

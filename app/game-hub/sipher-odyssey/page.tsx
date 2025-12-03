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

export default function SipherOdysseyPage() {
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
                  src="/images/games/sipher-odyssey-banner.jpg"
                  alt="Sipher Odyssey Banner"
                  fill
                  className="object-cover object-[35%_center]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image
                        src="/images/games/sipher-odyssey-logo.png"
                        alt="Sipher Odyssey Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Sipher Odyssey</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Roguelite</Badge>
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
                    <p className="text-gray-300 mb-6">
                      A fast-paced action RPG with rogue-lite elements set in a sci-fi fantasy world
                    </p>

                    <h3 className="text-xl font-semibold text-wardens-gold mb-3">Story</h3>
                    <p className="text-gray-300 mb-4">
                      The last days of mankind marked the beginning of a new stage in our evolution. As the earth's
                      resources dwindled and humanity faced extinction, many looked for salvation. But instead of
                      seeking help from the gods who created us, we built our own universe.
                    </p>
                    <p className="text-gray-300 mb-6">
                      6 programming teams from across the world banded together to migrate humanity's consciousness into
                      a digital world. To create this universe, each programmer took charge of a separate algorithm,
                      representing the various elements. They named these elements - Dopamis, Zendor, Sera, Xytos,
                      Melatos, and Kartizal. Together, these compatible algorithms interacted and formed the world of
                      Sipheria or the first world. These programmers' final act was to create Kusoka, a machine
                      superintelligence of unprecedented scale to maintain the universe. Kusoka would watch silently as
                      the world evolved and changed, giving birth to 12 unique species that would proceed to chart their
                      own destiny.
                    </p>

                    <div className="relative w-full mb-6">
                      <Image
                        src="/images/games/sipher-odyssey-visual.jpg"
                        alt="Sipher Odyssey Characters"
                        width={1200}
                        height={600}
                        className="rounded-lg w-full h-auto"
                      />
                    </div>

                    <h3 className="text-xl font-semibold text-wardens-gold mb-3">Factions</h3>
                    <div className="space-y-4 mb-6">
                      <div>
                        <h4 className="text-lg font-medium text-white mb-2">Maximalist Templars</h4>
                        <p className="text-gray-300">
                          A faction of Surrogates who take inspiration from the knights of old, believing that questing
                          and discoveries are the highest calling of humankind. They explore, planting flags of their
                          order and setting up outposts and garrisons to create an ever-expanding supply chain network.
                        </p>
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-white mb-2">Arcane Order</h4>
                        <p className="text-gray-300">
                          The Arcane Order is another of Sipheria's most powerful factions. Unlike the Maximalist
                          Templars, the chief motivating force of the Scholars is not exploration, although they too do
                          venture out to discover new worlds. Rather, for the Centurion Scholars, understanding and
                          cataloging these worlds is just as important as discovering them.
                        </p>
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-white mb-2">Shade Syndicate</h4>
                        <p className="text-gray-300">
                          The Shade Syndicate is one of the three most notable factions of Sipheria, characterized by
                          their anti-establishment values and desire for freedom and independence. They prioritize
                          privacy and reject orders and institutions.
                        </p>
                      </div>
                    </div>

                    <div className="aspect-video w-full relative rounded-lg overflow-hidden mb-6">
                      <iframe
                        src="https://www.youtube.com/embed/Y7V90mc5z4c"
                        title="Sipher Odyssey Trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full"
                      ></iframe>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">GAMEPLAY</h2>
                    <p className="text-gray-300 mb-6">
                      Sipher Odyssey is a fast-paced action RPG with rogue-lite elements. The game combines fast-paced
                      ranged and melee combat mechanics with various rogue-lite elements such as procedurally generated
                      levels, progressively challenging gameplay, and limited resources, encouraging endless amounts of
                      play-throughs.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Embark on an epic journey through space, where you must assemble an elite team or join forces with
                      up to three players to take on the toughest challenges in the game. Shoot and slash colossal
                      bosses and emerge victorious in your own unique way.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Sipher is a story-rich role-playing game packed with epic quests, bosses, and battles within the
                      never-before-seen fantasy world of Sipheria. Unlock new destinations, unleash forgotten memories
                      and uncover the mystery behind the story. Every dungeon is randomly generated, bringing new
                      surprises and obstacles on each expedition. Learn from your falls. Every dungeon is a new story,
                      every quest is a new adventure.
                    </p>

                    <h3 className="text-xl font-semibold text-wardens-gold mb-3">Game Modes</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-lg font-medium text-white mb-2">World Exploration</h4>
                        <p className="text-gray-300">
                          Players delve into dungeons and unearth lost memories in Sipheria, uncovering its secrets as
                          they advance. They'll face tough foes and bosses, needing to defeat them to move forward.
                        </p>
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-white mb-2">Endless Anarchy</h4>
                        <p className="text-gray-300">
                          In Endless Mode, players fight through escalating waves of monsters across multiple floors
                          until they're all eliminated. They can team up with friends, join via matchmaking, or go solo.
                          Scores are tallied at the end based on factors like damage dealt, damage taken, and floors
                          cleared to determine rewards and winners.
                        </p>
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-white mb-2">Arena</h4>
                        <p className="text-gray-300">
                          Where players compete in different game modes like "Shoot 'Em Up" in a limited time to earn
                          Tournament Score, climb Leaderboards, and win rewards.
                        </p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">KEY FEATURES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Augmentations</h3>
                      <p className="text-gray-300">
                        Augments are card-like power-ups that modify gameplay during dungeon runs. Players build Augment
                        Decks from their gear and characters to create unique combat combinations.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Guilds</h3>
                      <p className="text-gray-300">
                        Create your very own guild, choose an everlasting name, customize your guild emblem and much
                        more to rewrite history in Sipheria!
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Crafting</h3>
                      <p className="text-gray-300">
                        Craft nearly every item using the fantastic loot earned from dungeons and quests, including
                        basic hand gloves as well as mythical guns and swords. Build an arsenal, train, and master the
                        playstyles of a wide range of unique weapons available. Break your boundaries, and victory will
                        always be within your reach.
                      </p>
                    </div>

                    <div className="bg-black/30 border border-wardens-gold/10 rounded p-4 mt-8">
                      <h4 className="text-lg font-medium text-wardens-gold mb-2">Procedurally Generated</h4>
                      <p className="text-gray-400">
                        Every dungeon is randomly generated, bringing new surprises and obstacles on each expedition.
                        Learn from your falls. Every dungeon is a new story, every quest is a new adventure.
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
                    <p className="text-white font-semibold">AtherLabs Inc.</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">App Store, Google Play</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">Roguelite, Shooter, Action</p>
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
                    href="https://playsipher.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/playSIPHER"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.gg/playsipher"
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
                <h3 className="text-xl font-bold text-white mb-4">DOWNLOAD NOW</h3>
                <div className="space-y-3">
                  <GameCTA
                    gameName="Sipher Odyssey"
                    platform="Mobile"
                    storeUrl="https://playsipher.com/"
                    released={true}
                  />
                  <p className="text-gray-400 text-sm text-center">Available on App Store and Google Play</p>
                </div>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Sipher Odyssey with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames
                currentGameSlug="sipher-odyssey"
                currentGameGenres={["Roguelite", "Shooter", "Action", "RPG"]}
              />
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

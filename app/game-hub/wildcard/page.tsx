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
import GameCTA from "@/components/GameCTA"
import SectionDivider from "@/components/section-divider"
import JoinCommunity from "@/components/join-community"

export default function WildcardPage() {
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
                <Image src="/images/games/wildcard.png" alt="Wildcard Banner" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <Image src="/images/games/wildcard-logo.png" alt="Wildcard Logo" fill className="object-cover" />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">Wildcard</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">MOBA</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Action</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Platformer</Badge>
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
                    <h2 className="text-2xl font-bold text-white mb-4">
                      A strategic PVP action game with deck building elements
                    </h2>
                    <p className="text-gray-300 mb-6">
                      Wildcard is a hybrid of multiple genres, unlike anything you&apos;ve played before.
                    </p>
                    <p className="text-gray-300 mb-6">
                      At its heart, it&apos;s a PvP, strategic action game that also features collectible elements and
                      deck building. Players collect and assemble decks of cards that summon powerful creature
                      companions, then fight alongside their summons in a dynamic sports-like arena, surrounded by live
                      (interactive!) fans and spectators.
                    </p>
                    <p className="text-gray-300 mb-6">
                      It combines the depth and replayability of Age of Empires, the broad appeal of Clash Royale, and
                      the drama and watchability of Rocket League. It&apos;s part arena action game, part deck builder,
                      part MOBA - and designed to reach a worldwide audience of millions of players and fans.
                    </p>
                    <p className="text-gray-300 mb-6">It&apos;s simultaneously familiar and yet surprisingly new.</p>

                    <div className="aspect-video relative rounded-lg overflow-hidden glow-effect">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/TEu3cNKquNw"
                        title="Wildcard Trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Gameplay</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Arena 1v1</h3>
                        <p className="text-gray-300">
                          Face off against another player in intense one-on-one strategic combat. Test your deck
                          building skills and tactical prowess in direct competition.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-wardens-gold mb-2">Arena 2v2</h3>
                        <p className="text-gray-300">
                          Team up with a friend to battle against another duo. Coordinate your strategies, combine your
                          card decks, and work together to claim victory in the arena.
                        </p>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-wardens-gold mb-4">Game Lore</h3>
                    <p className="text-gray-300 mb-6">
                      The joy of Wildcard is in the hum of the crowd. The thrill of seeing your Champion enter the
                      Arena, the nervous excitement as a match begins. The proud cheers, the anxious groans, the hush
                      that falls when something completely unexpected changes the game.
                    </p>
                    <p className="text-gray-300 mb-6">
                      In a universe of diverse planets, cultures, characters, histories and relationships, every fan or
                      player can find a team to call home and a Champion to believe in. Who&apos;s yours? Princess Neva,
                      overturning generations of royal traditions to become the first female Chronian Champion in
                      Wildcard history? Or maybe Bolgar, the grizzled nature-loving veteran, whose devoted woodland
                      creatures take the battlefield by his side.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Strategic Deck Building</h4>
                        <p className="text-gray-400 text-sm">
                          Build and customize your deck of cards to summon powerful creatures and gain strategic
                          advantages in battle.
                        </p>
                      </div>
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Dynamic Arenas</h4>
                        <p className="text-gray-400 text-sm">
                          Battle in sports-like arenas with interactive spectators that react to the action and
                          influence the match.
                        </p>
                      </div>
                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Champion Selection</h4>
                        <p className="text-gray-400 text-sm">
                          Choose from a diverse roster of champions, each with unique abilities and playstyles.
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
                        <h4 className="text-lg font-bold text-white mb-2">Genre Hybrid</h4>
                        <p className="text-gray-400 text-sm">
                          Unique combination of MOBA, action game, and deck builder elements creating a fresh gaming
                          experience.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Card Collection</h4>
                        <p className="text-gray-400 text-sm">
                          Collect and customize decks of cards that summon powerful creatures to fight alongside you.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Interactive Arenas</h4>
                        <p className="text-gray-400 text-sm">
                          Dynamic sports-like arenas with live, interactive fans and spectators that react to the
                          action.
                        </p>
                      </div>

                      <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                        <h4 className="text-lg font-bold text-white mb-2">Diverse Champions</h4>
                        <p className="text-gray-400 text-sm">
                          Play as unique champions with distinct abilities, backstories, and playstyles.
                        </p>
                      </div>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/30 rounded-lg p-4">
                      <h4 className="text-lg font-bold text-white mb-2">Platforms</h4>
                      <div className="flex flex-wrap gap-3">
                        <Badge className="bg-gray-700 hover:bg-gray-600">Steam</Badge>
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
                    <p className="text-white font-semibold">Playful Studios</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">Steam</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">MOBA, Action, Platformer</p>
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
                    href="https://www.wildcardgame.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://x.com/PlayWildcard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.gg/playwildcard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord</span>
                  </Link>
                  <Link
                    href="https://www.youtube.com/watch?v=TEu3cNKquNw"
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
                  gameName="Wildcard"
                  platform="Steam"
                  storeUrl="https://store.steampowered.com/app/497120/Wildcard/?utm_source=creator&utm_medium=social&utm_campaign=thewardens"
                  released={false}
                />
                <p className="text-gray-400 text-sm text-center">Available for wishlist on Steam</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play Wildcard with The Wardens community? Join our Discord server to find teammates and
                  participate in community events!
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

              <RelatedGames currentGameSlug="wildcard" currentGameGenres={["MOBA", "Action", "Platformer"]} />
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

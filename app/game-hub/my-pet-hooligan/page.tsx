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

export default function MyPetHooliganPage() {
  // Use our custom hook to scroll to top on mount
  useScrollTop()

  // State for active tab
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
                  src="/images/games/my-pet-hooligan-banner.png"
                  alt="My Pet Hooligan Banner"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 rounded-lg overflow-hidden border-2 border-wardens-gold">
                      <div className="w-full h-full flex items-center justify-center bg-black/70 text-wardens-gold text-xs">
                        MPH
                      </div>
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold text-white">My Pet Hooligan</h1>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Action</Badge>
                        <Badge className="bg-wardens-gold text-black hover:bg-wardens-gold/90">Shooter</Badge>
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
                    <h2 className="text-2xl font-bold text-white mb-4">Third-Person Social-Action Game</h2>
                    <p className="text-gray-300 mb-6">
                      My Pet Hooligan is a third-person social-action game where rebellious rabbit Hooligans cause
                      mayhem in a dystopian world controlled by "The Suits" - an authoritarian human regime.
                    </p>
                    <p className="text-gray-300 mb-6">
                      Set in a vibrant world where anthropomorphic rabbits fight against oppression, players can
                      explore, engage in combat, and interact with other players across various game modes. The game
                      combines fast-paced action with social features to create a unique gaming experience.
                    </p>

                    <div className="aspect-video relative rounded-lg overflow-hidden glow-effect mb-6">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/6NLnFhgX9kQ"
                        title="My Pet Hooligan Trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>

                    <p className="text-gray-300">
                      Originally starting as an NFT project, My Pet Hooligan has evolved into a full-fledged game
                      developed on Unreal Engine 5, offering detailed environments, fluid animations, and engaging
                      gameplay for both casual and competitive players.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="gameplay" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">GAME MODES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Open World Exploration</h3>
                      <p className="text-gray-300">
                        Explore the sprawling environments of the game world, interact with NPCs, discover secrets, and
                        complete missions. The open world features diverse locations from urban areas controlled by "The
                        Suits" to underground hideouts where Hooligans plan their resistance.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Competitive Matches</h3>
                      <p className="text-gray-300">
                        Test your skills against other players in various competitive modes including team-based
                        objectives and free-for-all combat. Use your character's unique abilities, environmental
                        advantages, and tactical thinking to outplay your opponents.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Social Hub</h3>
                      <p className="text-gray-300">
                        Connect with other players in social spaces where you can showcase your character
                        customizations, form teams, and participate in community events. The social hub serves as the
                        center for planning activities and meeting fellow Hooligans.
                      </p>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/20 p-4 rounded-lg">
                      <h4 className="text-lg font-medium text-white mb-2">Character Progression</h4>
                      <p className="text-gray-400">
                        As you play, your Hooligan will grow stronger through a progression system that unlocks new
                        abilities, equipment options, and customization choices. Progress through the game to reveal
                        more of the story and gain access to higher-tier content.
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-0">
                  <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">KEY FEATURES</h2>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Unique Character Design</h3>
                      <p className="text-gray-300">
                        Play as one of many distinctive Hooligan rabbits, each with their own appearance and
                        personality. Customize your character with various outfits, accessories, and emotes to create a
                        truly unique presence in the game world.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Dynamic Combat System</h3>
                      <p className="text-gray-300">
                        Engage in fluid, action-packed combat using a variety of weapons, abilities, and movement
                        techniques. The combat system emphasizes mobility and skill, allowing for creative approaches to
                        confrontations with both AI opponents and other players.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Immersive World</h3>
                      <p className="text-gray-300">
                        Experience a richly detailed world built in Unreal Engine 5, featuring advanced lighting,
                        physics, and environmental effects. The game world is designed to be both visually stunning and
                        highly interactive, with destructible elements and dynamic events.
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-wardens-gold mb-2">Community Integration</h3>
                      <p className="text-gray-300">
                        My Pet Hooligan places a strong emphasis on community building, with features that encourage
                        player interaction and collaboration. Form clans, participate in community challenges, and
                        contribute to the evolving narrative of the game world.
                      </p>
                    </div>

                    <div className="bg-black/70 border border-wardens-gold/20 p-4 rounded-lg">
                      <h4 className="text-lg font-medium text-white mb-2">Digital Ownership</h4>
                      <p className="text-gray-400">
                        The game incorporates optional digital ownership elements, allowing players to truly own certain
                        in-game assets. This system is designed to be accessible to traditional gamers while offering
                        additional benefits for those interested in digital collectibles.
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
                    <p className="text-white font-semibold">AMGI Studios</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Platforms</p>
                    <p className="text-white font-semibold">PC, Console (Coming Soon)</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white font-semibold">Action, Shooter, Platformer</p>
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
                    href="https://www.mypethooligan.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Official Website</span>
                  </Link>
                  <Link
                    href="https://twitter.com/mypethooligan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                    <span>Twitter</span>
                  </Link>
                  <Link
                    href="https://discord.com/invite/mypethooligan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-wardens-gold transition-colors"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Discord</span>
                  </Link>
                  <Link
                    href="https://www.youtube.com/watch?v=6NLnFhgX9kQ"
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
                  gameName="My Pet Hooligan"
                  platform="Epic Games"
                  storeUrl="https://store.epicgames.com/en-US/p/my-pet-hooligan-453949"
                  released={true}
                />
                <p className="text-gray-400 text-sm text-center mt-3">Available on Epic Games Store</p>
              </div>

              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Join The Wardens</h3>
                <p className="text-gray-300 mb-4">
                  Want to play My Pet Hooligan with The Wardens? Join our community for gameplay tips, events, and more!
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

              <RelatedGames currentGameSlug="my-pet-hooligan" currentGameGenres={["Action", "Shooter", "Platformer"]} />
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

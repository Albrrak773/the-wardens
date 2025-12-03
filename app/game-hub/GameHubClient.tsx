"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useScrollTop } from "@/hooks/use-scroll-top"
import { useRouter } from "next/navigation"
import SectionDivider from "@/components/section-divider"
import * as React from "react"
import JoinCommunity from "@/components/join-community"

export default function GameHubClient() {
  // Use our custom hook to scroll to top on mount
  useScrollTop()

  const router = useRouter()
  const searchParams = useSearchParams()
  const tabParam = searchParams.get("tab")

  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("games")
  const [isLoaded, setIsLoaded] = useState(false)

  // Remove useEffectEvent if it exists
  const onSearch = React.useCallback((query: string) => {
    setSearchQuery(query)
  }, [])

  useEffect(() => {
    setIsLoaded(true)

    if (tabParam && ["games", "reviews"].includes(tabParam)) {
      setActiveTab(tabParam)
    } else {
      // Default to games tab for the main game-hub page
      setActiveTab("games")
    }
  }, [tabParam])

  // Function to handle navigation with scroll to top
  const handleNavigation = (path) => {
    router.push(path)
    window.scrollTo(0, 0)
  }

  // Update the games array to include Parallel and BattleRise: Kingdom of Champions
  const games = [
    {
      id: 29,
      title: "Alea",
      category: "Arena Battler, Action",
      image: "/images/games/alea-card.png",
      description: "A team-based fantasy hero battler where skill and teamwork triumph in the colosseum.",
      slug: "alea",
    },
    {
      id: 1,
      title: "The Beacon",
      category: "Roguelite, RPG",
      image: "/images/games/the-beacon-banner.png",
      description:
        "The Beacon is a free-to-play fantasy action roguelite RPG featuring solo and multiplayer game modes.",
      slug: "the-beacon",
    },
    {
      id: 25,
      title: "BattleRise: Kingdom of Champions",
      category: "RPG, Adventure, TCG",
      image: "/images/games/battlerise-banner.png",
      description: "Battlerise is a collectible, role-playing game with PvE and PvP elements",
      slug: "battlerise",
    },
    {
      id: 26,
      title: "Calamity",
      category: "Sandbox, MMORPG, Adventure",
      image: "/images/games/calamity-banner.png",
      description: "A retro-style 2D top-down sandbox MMORPG with real-time combat",
      slug: "calamity",
    },
    {
      id: 33,
      title: "Eternium Ascended",
      category: "ARPG, Roguelite",
      image: "/images/games/eternium-visual.png",
      description: "A classic ARPG with incredible itemisation and 200k Web2 MAU",
      slug: "eternium-ascended",
    },
    {
      id: 27,
      title: "FaenoraVerse",
      category: "RPG, Strategy",
      image: "/images/games/faenoraverse-banner.png",
      description: "Wildlands of Faenora is a roguelite tactical RPG inspired by strategy RPG classics",
      slug: "faenoraverse",
    },
    {
      id: 2,
      title: "Golden Tides",
      category: "Adventure, Strategy, Action",
      image: "/images/games/golden-tides.png",
      description: "Set sail on the high seas in this pirate adventure where strategy and treasure hunting collide!",
      slug: "golden-tides",
    },
    {
      id: 4,
      title: "Variance",
      category: "Roguelike, Action RPG",
      image: "/images/games/variance.png",
      description:
        "A high-impact anime-inspired roguelike RPG with fast-paced combat, unique character abilities, and procedurally generated challenges.",
      slug: "variance",
    },
    {
      id: 6,
      title: "Andrometa",
      category: "Action, RPG",
      image: "/images/games/andrometa.png",
      description:
        "Step into SWRMS, an electrifying anime action-RPG where uncovering the past unlocks your power to win the future!",
      slug: "andrometa",
    },
    {
      id: 7,
      title: "My Pet Hooligan",
      category: "Action, Platformer, Shooter",
      image: "/images/games/my-pet-hooligan-banner.png",
      description: "A TPS social-action game where Hooligan rabbits cause maximum chaos",
      slug: "my-pet-hooligan",
    },
    {
      id: 8,
      title: "Fableborne",
      category: "ARPG, Strategy",
      image: "/images/games/fableborne-banner.png",
      description:
        "A world where strategy meets adrenaline-pumping action. Sculpt your Kingdom and raid rival players in thrilling ARPG combat.",
      slug: "fableborne",
    },
    {
      id: 9,
      title: "Wildcard",
      category: "MOBA, Action, Card Game",
      image: "/images/games/wildcard.png",
      description:
        "A strategic PVP action game with deck building elements where players battle in dynamic arenas with customizable card abilities.",
      slug: "wildcard",
    },
    {
      id: 10,
      title: "Engines of Fury",
      category: "Top-down, Extraction Shooter",
      image: "/images/games/engines-of-fury.png",
      description:
        "A high-stakes PvPvE extraction shooter where your unique gear combinations and strategic enhancements define your survival.",
      slug: "engines-of-fury",
    },
    {
      id: 23,
      title: "Bloodloop",
      category: "Shooter, Action",
      image: "/images/games/bloodloop-banner.png",
      description:
        "A fast-paced 5v5 tactical hero-shooter in a dystopian setting where factions vie for control of exotic matter.",
      slug: "bloodloop",
    },
    {
      id: 17,
      title: "Cambria",
      category: "MMORPG, Adventure",
      image: "/images/games/cambria-banner.png",
      description:
        "Cambria is a risk-to-earn MMO with massive onchain stakes where players compete in a medieval fantasy universe.",
      slug: "cambria",
    },
    {
      id: 22,
      title: "Parallel",
      category: "TCG, Strategy",
      image: "/images/games/parallel-banner.png",
      description:
        "A free to play sci-fi themed digital trading card game where five factions battle for control of Earth.",
      slug: "parallel",
    },
    {
      id: 30,
      title: "Providence",
      category: "Survival, Shooter, Action",
      image: "/images/games/providence-card.jpg",
      description: "A team-based PvPvE survival game with a sci-fi setting and extraction mechanics",
      slug: "providence",
    },
    {
      id: 31,
      title: "Wilder World",
      category: "Action, Shooter, Racing",
      image: "/images/games/wilder-world-card.jpg",
      description: "A massive open-world metaverse where you can race, fight, explore and build",
      slug: "wilder-world",
    },
    {
      id: 32,
      title: "Sipher Odyssey",
      category: "Roguelite, Shooter, Action",
      image: "/images/games/sipher-odyssey-visual.jpg",
      description: "A fast-paced action RPG with rogue-lite elements set in a sci-fi fantasy world",
      slug: "sipher-odyssey",
    },
    {
      id: 28,
      title: "Pudgy Party",
      category: "Racing, Party, Battle Royale",
      image: "/images/games/pudgy-party-poster.png",
      description: "Fall Guys meets Pudgy Penguins in this high-stakes party royale with up to 20 players per match!",
      slug: "pudgy-party",
    },
    {
      id: 15,
      title: "RavenQuest",
      category: "Sandbox MMORPG",
      image: "/images/games/ravenquest.jpg",
      description:
        "A Sandbox MMORPG where your legacy shapes a dynamically changing world. Choose your path in this player-driven fantasy universe.",
      slug: "ravenquest",
    },
    {
      id: 24,
      title: "Sparkball",
      category: "MOBA, Action, Sports",
      image: "/images/games/sparkball-banner.jpg",
      description: "A 4v4 sports brawler where Rocket League meets League of Legends",
      slug: "sparkball",
    },
    {
      id: 12,
      title: "XOCIETY",
      category: "Shooter, RPG",
      image: "/images/games/xociety-banner.png",
      description: "XOCIETY is a POP Shooter with RPG progression",
      slug: "xociety",
    },
    {
      id: 18,
      title: "The Bornless",
      category: "Survival, Horror, Action",
      image: "/images/games/the-bornless-banner.png",
      description:
        "The Bornless is an action horror FPS with PvP and PvE features set on the haunting Farmouth Island.",
      slug: "the-bornless",
    },
    {
      id: 19,
      title: "Treeverse",
      category: "MMORPG, Adventure",
      image: "/images/games/treeverse-banner.jpg",
      description:
        "Treeverse is a fantasy MMORPG with quests, monsters, crafting, and secrets to uncover in a vibrant open world.",
      slug: "treeverse",
    },
    {
      id: 14,
      title: "Off The Grid",
      category: "Shooter, Battle Royale",
      image: "/images/games/off-the-grid-banner.png",
      description: "Next-Gen Cyberpunk F2P Extraction Royale",
      slug: "off-the-grid",
    },
    {
      id: 20,
      title: "Legends of Elumia",
      category: "MMORPG",
      image: "/images/games/legends-of-elumia-banner.png",
      description:
        "A next-generation Massively Multiplayer Online RPG with fast-paced action, team battles, and a vibrant player community.",
      slug: "legends-of-elumia",
    },
    {
      id: 21,
      title: "Castle of Blackwater",
      category: "Strategy, Social Deduction",
      image: "/images/games/castle-of-blackwater-banner.png",
      description:
        "A 2D, action-packed, social deduction game with a magical twist where trust and betrayal determine survival.",
      slug: "castle-of-blackwater",
    },
  ].sort((a, b) => a.title.localeCompare(b.title))

  // Replace the empty reviews and guides arrays with sample data
  const reviews = [
    {
      id: 1,
      gameTitle: "Off the Grid",
      gameImage: "/images/games/off-the-grid-banner.png",
      rating: "9/10",
      author: "The Wardens",
      date: "2025-08-01",
      excerpt:
        "A dystopian cyberpunk battle royale with an intricate narrative that evolves based on player actions. Stunning visuals and unique mechanics make it a standout in the genre.",
      gameSlug: "off-the-grid",
      twitterLink: "https://x.com/TheWardensGC/status/1826250325302411709",
    },
    {
      id: 8,
      gameTitle: "Wildcard",
      gameImage: "/images/games/wildcard.png",
      rating: "8.5/10",
      author: "The Wardens",
      date: "2025-08-01",
      excerpt:
        "Wildcard delivers a fresh take on card games with dynamic gameplay and gorgeous artwork. The strategic depth and unpredictable elements create an addictive experience.",
      gameSlug: "wildcard",
      twitterLink: "https://x.com/TheWardensGC/status/1851646713775132752",
    },
    {
      id: 15,
      gameTitle: "RavenQuest",
      gameImage: "/images/games/ravenquest.jpg",
      rating: "8/10",
      author: "The Wardens",
      date: "2025-11-01",
      excerpt:
        "A player-driven sandbox MMORPG with a classless system and dynamic economy. RavenQuest offers freedom of progression, from combat to crafting, in a nostalgic pixel-art world.",
      gameSlug: "ravenquest",
      twitterLink: "",
    },
  ]

  // Filter games based on search query
  const filteredGames = games.filter((game) => {
    const matchesSearch =
      game.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.description?.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
  }

  // Calculate days ago for display
  const getDaysAgo = (dateString) => {
    const date = new Date(dateString)
    const today = new Date()
    const diffTime = Math.abs(today - date)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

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
          <div className="text-center mb-16 fade-in">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Web3 <span className="text-wardens-gold">Game Hub</span>
            </h1>
            <div className="w-24 h-1 bg-wardens-gold mx-auto mb-6"></div>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Discover the latest games The Wardens are playing, read our in-depth reviews, and access exclusive
              gameplay guides (COMING SOON).
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto mt-8 fade-in-up">
              <Input
                type="text"
                placeholder="Search games..."
                className="bg-black/50 border-wardens-gold/30 text-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button className="bg-wardens-gold hover:bg-wardens-gold/90 text-black">
                <Search className="mr-2 h-4 w-4" />
                Search
              </Button>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-between items-center mb-8 fade-in-up stagger-1">
              <TabsList className="bg-black/50 border border-wardens-gold/20 p-1 rounded-lg">
                <TabsTrigger
                  value="games"
                  className="data-[state=active]:bg-wardens-gold data-[state=active]:text-black tab-header relative px-6 py-2 rounded-md transition-all duration-300"
                >
                  Games
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-wardens-gold opacity-100 transition-opacity"></span>
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="data-[state=active]:bg-wardens-gold data-[state=active]:text-black tab-header relative px-6 py-2 rounded-md transition-all duration-300"
                >
                  Reviews
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="games" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredGames.map((game, index) => (
                  <div
                    key={game.id}
                    className={`game-card rounded-lg overflow-hidden glow-effect fade-in-up stagger-${(index % 5) + 1} border border-wardens-gold/20 hover:border-wardens-gold/80 transition-all duration-300 hover:shadow-lg hover:shadow-wardens-gold/20 cursor-pointer`}
                    onClick={(e) => {
                      // Prevent default to avoid double navigation
                      e.preventDefault()
                      // Navigate after a small delay to allow sound to play
                      setTimeout(() => handleNavigation(`/game-hub/${game.slug}`), 100)
                    }}
                  >
                    <div className="relative h-48">
                      <Image
                        src={game.image || "/placeholder.svg"}
                        alt={`Game Preview: ${game.title}`}
                        fill
                        className={`object-cover ${game.slug === "faenoraverse" ? "object-bottom" : game.slug === "providence" ? "object-top" : ""}`}
                      />
                      <div className="absolute top-2 right-2 bg-wardens-gold text-black text-xs font-medium px-2 py-1 rounded">
                        {game.category}
                      </div>
                    </div>
                    <div className="p-6 bg-black h-full border-t border-wardens-gold/20">
                      <h3 className="text-xl font-bold text-white mb-2">{game.title}</h3>
                      <p className="text-gray-400 text-sm mb-4">{game.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="reviews" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {reviews.map((review, index) => (
                  <div
                    key={review.id}
                    className={`review-card rounded-lg overflow-hidden glow-effect fade-in-up stagger-${(index % 5) + 1} border border-wardens-gold/20 hover:border-wardens-gold/80 transition-all duration-300 hover:shadow-lg hover:shadow-wardens-gold/20 cursor-pointer`}
                    onClick={(e) => {
                      // Prevent default to avoid double navigation
                      e.preventDefault()
                      setTimeout(() => handleNavigation(`/game-hub/${review.gameSlug}/review`), 100)
                    }}
                  >
                    <div className="relative h-48">
                      <Image
                        src={review.gameImage || "/placeholder.svg"}
                        alt={`Review Preview: ${review.gameTitle}`}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-2 right-2 bg-wardens-gold text-black text-xs font-medium px-2 py-1 rounded">
                        {formatDate(review.date)}
                      </div>
                    </div>
                    <div className="p-6 bg-black h-full border-t border-wardens-gold/20">
                      <h3 className="text-xl font-bold text-white mb-2">{review.gameTitle}</h3>
                      <p className="text-gray-400 text-sm mb-4">{review.excerpt}</p>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center">
                          <span className="bg-wardens-gold text-black text-xs font-medium px-2 py-1 rounded mr-2">
                            {review.rating}
                          </span>
                          <span className="text-gray-400 text-sm">{review.author}</span>
                        </div>
                        <Button
                          className="bg-wardens-gold hover:bg-wardens-gold/90 text-black"
                          onClick={(e) => {
                            e.stopPropagation()
                            setTimeout(() => handleNavigation(`/game-hub/${review.gameSlug}/review`), 100)
                          }}
                        >
                          Read More
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-12 text-center fade-in-up stagger-5">
            <Button
              className="bg-wardens-gold hover:bg-wardens-gold/90 text-black font-bold pulse"
              onClick={() => handleNavigation("/game-hub")}
            >
              Scroll to Top
            </Button>
          </div>
        </div>
      </section>
      <SectionDivider />
      <JoinCommunity />
    </main>
  )
}

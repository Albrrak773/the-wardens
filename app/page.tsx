"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Shield, Gamepad2, ScrollText, Sword, Twitter, Mail, Check, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SectionDivider from "@/components/section-divider"
import SectionIndicator from "@/components/section-indicator"
import { KnightCard } from "@/components/knight-card"
import { useScrollTop } from "@/hooks/use-scroll-top"
import { useMobile } from "@/hooks/use-mobile"
import JoinCommunity from "@/components/join-community"

export default function Home() {
  // Add this hook
  const isMobile = useMobile()
  // Use our custom hook to scroll to top on mount
  useScrollTop()

  const router = useRouter()
  const [isLoaded, setIsLoaded] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    inquiryType: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [activeServiceTab, setActiveServiceTab] = useState("gaming-activations")

  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8])

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, inquiryType: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        inquiryType: "",
      })
    }, 1500)
  }

  // Function to handle navigation with scroll to top
  const handleNavigation = (path: string) => {
    router.push(path)
    window.scrollTo(0, 0)
  }

  // Function specifically for contact page navigation
  const handleContactNavigation = () => {
    router.push("/contact")
    window.scrollTo(0, 0)
  }

  // Update the games array with the correct games that have existing images
  const games = [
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
      id: 2,
      title: "Golden Tides",
      category: "Adventure, Strategy, Action",
      image: "/images/games/golden-tides.png",
      description: "Set sail on the high seas in this pirate adventure where strategy and treasure hunting collide!",
      slug: "golden-tides",
    },
    {
      id: 3,
      title: "Wildcard",
      category: "Battle Royale, Shooter",
      image: "/images/games/wildcard.png",
      description: "A tactical battle royale game with unique gameplay mechanics and strategic depth.",
      slug: "wildcard",
    },
    {
      id: 4,
      title: "Off The Grid",
      category: "Shooter, Battle Royale",
      image: "/images/games/off-the-grid-banner.png",
      description: "Next-Gen Cyberpunk F2P Extraction Royale",
      slug: "off-the-grid",
    },
    {
      id: 5,
      title: "RavenQuest",
      category: "Adventure",
      image: "/images/games/ravenquest.jpg",
      description: "An epic adventure game where you play as a mystical raven on a quest to save your homeland.",
      slug: "ravenquest",
    },
    {
      id: 6,
      title: "XOCIETY",
      category: "Shooter, RPG",
      image: "/images/games/xociety-banner.png",
      description: "XOCIETY is a POP Shooter with RPG progression",
      slug: "xociety",
    },
  ].sort((a, b) => a.title.localeCompare(b.title))

  const filteredGames = games.filter((game) => game.title.toLowerCase().includes(searchQuery.toLowerCase()))

  // Update the knights array at the beginning of the component to use the real knights
  // Replace the existing knights array with these real knights

  const knights = [
    {
      id: 1,
      name: "KGlimited",
      role: "Founder",
      image: "/images/knights/knight-1.png",
      description: "Founder of The Wardens community.",
    },
    {
      id: 2,
      name: "tri__",
      role: "Knight",
      image: "/images/knights/knight-2.png",
      description: "Dedicated knight of The Wardens.",
    },
    {
      id: 3,
      name: "vpowerv",
      role: "Knight",
      image: "/images/knights/knight-3.png",
      description: "Loyal knight serving The Wardens community.",
    },
    {
      id: 4,
      name: "s7uid",
      role: "Royal Guard",
      image: "/images/knights/knight-4.png",
      description: "Elite member of the Royal Guard.",
    },
    {
      id: 5,
      name: "blitz7622",
      role: "Royal Guard",
      image: "/images/knights/knight-5.png",
      description: "Protector of The Wardens realm.",
    },
    {
      id: 6,
      name: "zappzaddy",
      role: "Royal Guard",
      image: "/images/knights/knight-6.png",
      description: "Trusted member of the Royal Guard.",
    },
    {
      id: 7,
      name: "sashin",
      role: "Royal Guard",
      image: "/images/knights/knight-7.png",
      description: "Dedicated guardian of The Wardens.",
    },
    {
      id: 9,
      name: "haypon",
      role: "Royal Guard",
      image: "/images/knights/knight-9.png",
      description: "Plans and executes gaming tournaments, AMAs, and community events.",
    },
  ]

  // Service testimonials
  const testimonials = [
    {
      id: 1,
      name: "Alex Thompson",
      role: "CEO, Blockchain Games Inc.",
      quote:
        "The Wardens' gaming activations brought our community to life. Their game nights and tournaments significantly increased our player engagement and retention.",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 2,
      name: "Sarah Chen",
      role: "Product Manager, NFT World",
      quote:
        "The detailed feedback reports we received were invaluable. The Wardens team identified issues we hadn't even considered and provided actionable solutions.",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 3,
      name: "Michael Rodriguez",
      role: "Founder, Crypto Realms",
      quote:
        "Their strategic consulting transformed our game economy. The analytics dashboard they built gives us insights we never had before, helping us make data-driven decisions.",
      avatar: "/placeholder.svg?height=100&width=100",
    },
  ]

  return (
    <main className="overflow-hidden">
      <SectionIndicator />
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

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-28" ref={heroRef}>
        <div className="absolute inset-0 z-0 bg-black/70"></div>
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-wardens-gold/5 to-black/20"></div>

        <motion.div
          style={{ opacity, scale }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 z-10 pt-20"
        >
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="relative w-[22.5rem] h-[22.5rem] mb-8">
              <Image src="/images/wardens-logo.png" alt="The Wardens Logo" fill className="object-contain" priority />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-cinzel tracking-wider">
              THE <span className="text-wardens-gold">WARDENS</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl">
              A professional gaming hub for gamers, content creators, and industry leaders in the web3 space.
            </p>

            {/* Hero buttons - Fix button width and sizing */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className="bg-wardens-gold hover:bg-wardens-gold/90 text-black font-bold py-3 px-8 rounded-md text-lg animate-slow-pulse hover:animate-none hover:scale-105 transition-all duration-500"
                onClick={() => {
                  const element = document.getElementById("services")
                  if (element) {
                    const offsetTop = element.offsetTop
                    window.scrollTo({
                      top: offsetTop - 80,
                      behavior: "smooth",
                    })
                  }
                }}
              >
                Explore Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Link href="https://discord.gg/thewardensgc" target="_blank" rel="noopener noreferrer">
                <Button
                  variant="outline"
                  className="border-wardens-gold text-wardens-gold hover:bg-wardens-gold/10 py-3 px-8 rounded-md text-lg animate-slow-pulse hover:animate-none hover:scale-105 transition-all duration-500 bg-transparent"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 127 96"
                    fill="currentColor"
                    className="mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
                  </svg>
                  Join Our Discord
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Rest of the page content remains unchanged */}
      <SectionDivider />

      {/* Game Hub Section */}
      <section id="game-hub" className="py-16 relative">
        {/* Content remains the same, but we'll update the navigation button */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/80"></div>
          <div className="absolute inset-0 bg-[url('/images/medieval-pattern.png')] opacity-5"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-wardens-gold/5 to-black/20"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          {/* Content remains the same */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 font-cinzel section-title">
              Web3 <span className="text-wardens-gold">Game Hub</span>
            </h2>
            <div className="w-24 h-1 bg-wardens-gold mx-auto mb-6"></div>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Discover the latest games The Wardens are playing, read our in-depth reviews (COMING SOON), and access
              exclusive gameplay guides (COMING SOON).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredGames.slice(0, isMobile ? 3 : 6).map((game, index) => (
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
                    className="object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-wardens-gold text-black text-xs font-medium px-2 py-1 rounded">
                    {game.category}
                  </div>
                </div>
                <div className="p-6 bg-black/80 border-t border-wardens-gold/20">
                  <h3 className="text-xl font-bold text-white mb-2">{game.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{game.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Always show the View All Games button on mobile, centered */}
          {isMobile && (
            <div className="flex justify-center mt-8">
              <Button
                onClick={() => handleNavigation("/game-hub")}
                className="bg-wardens-gold hover:bg-wardens-gold/90 text-black font-bold"
              >
                View All Games
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}

          <div className="mt-12 text-center fade-in-up stagger-5">
            {!isMobile && (
              <Button
                className="bg-wardens-gold hover:bg-wardens-gold/90 text-black font-bold pulse"
                onClick={() => handleNavigation("/game-hub")}
              >
                View All Games
              </Button>
            )}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Knights Section */}
      <section id="knights" className="py-16 relative">
        {/* Content remains the same, but we'll update the navigation button */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-wardens-gold/5 to-black/20"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          {/* Content remains the same */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 font-cinzel section-title">
              Knights of <span className="text-wardens-gold">The Wardens</span>
            </h2>
            <div className="w-24 h-1 bg-wardens-gold mx-auto mb-6"></div>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Meet our key contributors and members who uphold the values of The Wardens community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {/* Display fewer knights on mobile */}
            {knights.slice(0, isMobile ? 4 : 8).map((knight, index) => (
              <KnightCard key={knight.id} knight={knight} index={index} />
            ))}
          </div>

          <div className="mt-12 text-center fade-in-up stagger-5 flex flex-col md:flex-row justify-center gap-4">
            <Link
              href="https://opensea.io/collection/the-wardens-knighthood-membership"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-wardens-gold hover:bg-wardens-gold/90 text-black font-bold pulse w-full md:w-auto mb-4 md:mb-0">
                <Shield className="mr-2 h-4 w-4" />
                View NFT Collection
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button
              variant="outline"
              className="border-wardens-gold text-wardens-gold hover:bg-wardens-gold/10 font-bold pulse bg-transparent"
              onClick={() => handleNavigation("/knights")}
            >
              View All Knights
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Services Section */}
      <section id="services" className="py-16 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/80"></div>
          <div className="absolute inset-0 bg-[url('/images/medieval-pattern.png')] opacity-5 rotate-180"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-wardens-gold/5 to-black/20"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 font-cinzel section-title">
              Professional <span className="text-wardens-gold">Gaming Services</span>
            </h2>
            <div className="w-24 h-1 bg-wardens-gold mx-auto mb-6"></div>
            <p className="text-gray-300 max-w-3xl mx-auto">
              The Wardens offers a comprehensive suite of professional services for web3 gaming projects and
              communities.
            </p>
          </div>

          {/* On mobile, show a simplified services overview */}
          {isMobile ? (
            <div className="text-center mb-12">
              <div className="bg-black/70 border border-wardens-gold/20 p-6 rounded-lg mb-8">
                <h3 className="text-xl font-bold text-white mb-4">Our Services Include</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex items-center">
                    <Check className="h-5 w-5 text-wardens-gold mr-3 flex-shrink-0" />
                    <span className="text-gray-300">Gaming Activations & Events</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="h-5 w-5 text-wardens-gold mr-3 flex-shrink-0" />
                    <span className="text-gray-300">Feedback Reports & Game Reviews</span>
                  </div>
                  <div className="flex items-center">
                    <Check className="h-5 w-5 text-wardens-gold mr-3 flex-shrink-0" />
                    <span className="text-gray-300">Consulting & Strategic Advisory</span>
                  </div>
                </div>
              </div>
              <Button
                className="bg-wardens-gold hover:bg-wardens-gold/90 text-black font-bold mb-12"
                onClick={() => handleNavigation("/services")}
              >
                Explore All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="bg-black/70 border border-wardens-gold/20 hover:border-wardens-gold/80 transition-all duration-300 hover:shadow-lg hover:shadow-wardens-gold/20 fade-in-up stagger-1">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    <div className="h-16 w-16 rounded-full bg-wardens-gold/10 flex items-center justify-center">
                      <Gamepad2 className="h-8 w-8 text-wardens-gold" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 text-center">Gaming Activations</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Game Nights</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>AMA Sessions</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Content Program</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Hosted Tournaments</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>P2A Campaigns</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-black/70 border border-wardens-gold/20 hover:border-wardens-gold/80 transition-all duration-300 hover:shadow-lg hover:shadow-wardens-gold/20 fade-in-up stagger-2">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    <div className="h-16 w-16 rounded-full bg-wardens-gold/10 flex items-center justify-center">
                      <ScrollText className="h-8 w-8 text-wardens-gold" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 text-center">Gaming Services</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Extensive Feedback Report</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Extensive Project Review</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Quality Assurance Testing</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>In-Depth Game Guides</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Social Media Marketing</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-black/70 border border-wardens-gold/20 hover:border-wardens-gold/80 transition-all duration-300 hover:shadow-lg hover:shadow-wardens-gold/20 fade-in-up stagger-3">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    <div className="h-16 w-16 rounded-full bg-wardens-gold/10 flex items-center justify-center">
                      <Sword className="h-8 w-8 text-wardens-gold" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 text-center">Consulting & Strategy</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Analytics Dashboards</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Economy Review / Testing</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Game Campaign Strategy</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Community Advisory</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Game Launch Strategy</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Service Packages */}
          <div className="mt-20">
            <div className="text-center mb-16 fade-in">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Service <span className="text-wardens-gold">Packages</span>
              </h2>
              <div className="w-16 h-1 bg-wardens-gold mx-auto mb-6"></div>
              <p className="text-gray-300 max-w-3xl mx-auto">
                Choose the package that best fits your project's needs and budget. All packages can be customized to
                meet your specific requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Bronze Package */}
              <div className="bg-gradient-to-b from-[#cd7f32]/30 to-black border-2 border-[#cd7f32] rounded-lg overflow-hidden shadow-[0_0_15px_5px_rgba(205,127,50,0.3),_-8px_0_20px_-3px_rgba(205,127,50,0.4),_8px_0_20px_-3px_rgba(205,127,50,0.4),_0_-8px_20px_-3px_rgba(205,127,50,0.4)] hover:shadow-[0_0_25px_8px_rgba(205,127,50,0.5),_-12px_0_30px_-3px_rgba(205,127,50,0.6),_12px_0_30px_-3px_rgba(205,127,50,0.6),_0_-12px_30px_-3px_rgba(205,127,50,0.6)] transition-all duration-300 transform hover:scale-[1.02] fade-in-up stagger-1">
                <div className="bg-[#cd7f32] p-4 text-center">
                  <h3 className="text-2xl font-bold text-black">BRONZE</h3>
                  <p className="text-xl font-bold text-black mt-2">Contact for Pricing</p>
                </div>
                <div className="p-6">
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-[#cd7f32] mr-2 flex-shrink-0" />
                      <span>Promoted Game Night</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-[#cd7f32] mr-2 flex-shrink-0" />
                      <span>Promoted AMA Session</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-[#cd7f32] mr-2 flex-shrink-0" />
                      <span>Discord Raffles & Event Posts</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-[#cd7f32] mr-2 flex-shrink-0" />
                      <span>Boosted Promo Tweet</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-[#cd7f32] mr-2 flex-shrink-0" />
                      <span>Hosted Tournament</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-[#cd7f32] mr-2 flex-shrink-0" />
                      <span>Project Review</span>
                    </li>
                  </ul>
                  <div className="mt-8">
                    <Button
                      className="w-full bg-[#cd7f32] hover:bg-[#cd7f32]/80 text-black font-bold"
                      onClick={handleContactNavigation}
                    >
                      Get Started
                    </Button>
                  </div>
                </div>
              </div>

              {/* Silver Package */}
              <div className="bg-gradient-to-b from-[#C0C0C0]/30 to-black border-2 border-[#C0C0C0] rounded-lg overflow-hidden shadow-[0_0_15px_5px_rgba(192,192,192,0.3),_-8px_0_20px_-3px_rgba(192,192,192,0.4),_8px_0_20px_-3px_rgba(192,192,192,0.4),_0_-8px_20px_-3px_rgba(192,192,192,0.4)] hover:shadow-[0_0_25px_8px_rgba(192,192,192,0.5),_-12px_0_30px_-3px_rgba(192,192,192,0.6),_12px_0_30px_-3px_rgba(192,192,192,0.6),_0_-12px_30px_-3px_rgba(192,192,192,0.6)] transition-all duration-300 transform hover:scale-[1.02] scale-105 fade-in-up stagger-2">
                <div className="bg-[#C0C0C0] p-4 text-center">
                  <h3 className="text-2xl font-bold text-black">SILVER</h3>
                  <p className="text-xl font-bold text-black mt-2">Contact for Pricing</p>
                </div>
                <div className="p-6">
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-[#C0C0C0] mr-2 flex-shrink-0" />
                      <span>All Bronze Services</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-[#C0C0C0] mr-2 flex-shrink-0" />
                      <span>Extensive Feedback Report</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-[#C0C0C0] mr-2 flex-shrink-0" />
                      <span>Gameplay & Onboarding Guides</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-[#C0C0C0] mr-2 flex-shrink-0" />
                      <span>Community Content Program</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-[#C0C0C0] mr-2 flex-shrink-0" />
                      <span>Strategy Calls</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-[#C0C0C0] mr-2 flex-shrink-0" />
                      <span>Additional Game Activations</span>
                    </li>
                  </ul>
                  <div className="mt-8">
                    <Button
                      className="w-full bg-[#C0C0C0] hover:bg-[#C0C0C0]/80 text-black font-bold"
                      onClick={handleContactNavigation}
                    >
                      Get Started
                    </Button>
                  </div>
                </div>
              </div>

              {/* Gold Package */}
              <div className="bg-gradient-to-b from-wardens-gold/30 to-black border-2 border-wardens-gold rounded-lg overflow-hidden shadow-[0_0_15px_5px_rgba(212,175,55,0.3),_-8px_0_20px_-3px_rgba(212,175,55,0.4),_8px_0_20px_-3px_rgba(212,175,55,0.4),_0_-8px_20px_-3px_rgba(212,175,55,0.4)] hover:shadow-[0_0_25px_8px_rgba(212,175,55,0.5),_-12px_0_30px_-3px_rgba(212,175,55,0.6),_12px_0_30px_-3px_rgba(212,175,55,0.6),_0_-12px_30px_-3px_rgba(212,175,55,0.6)] transition-all duration-300 transform hover:scale-[1.02] fade-in-up stagger-3">
                <div className="bg-wardens-gold p-4 text-center">
                  <h3 className="text-2xl font-bold text-black">GOLD</h3>
                  <p className="text-xl font-bold text-black mt-2">Contact for Pricing</p>
                </div>
                <div className="p-6">
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>All Silver Services</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Quality Assurance Testing</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Campaign Strategy</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Community & Game Advisory</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Analytics Dashboards</span>
                    </li>
                    <li className="flex items-center text-gray-300">
                      <Check className="h-4 w-4 text-wardens-gold mr-2 flex-shrink-0" />
                      <span>Game Launch Strategy</span>
                    </li>
                  </ul>
                  <div className="mt-8">
                    <Button
                      className="w-full bg-wardens-gold hover:bg-wardens-gold/80 text-black font-bold"
                      onClick={handleContactNavigation}
                    >
                      Get Started
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center fade-in-up stagger-5">
            <Button
              className="bg-wardens-gold hover:bg-wardens-gold/90 text-black font-bold pulse"
              onClick={() => {
                handleNavigation("/services")
                window.scrollTo(0, 0)
              }}
            >
              Find Out More
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section id="contact" className="py-16 relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/90"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-wardens-gold/5 to-black/20"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 font-cinzel section-title">
              Contact <span className="text-wardens-gold">The Wardens</span>
            </h2>
            <div className="w-24 h-1 bg-wardens-gold mx-auto mb-6"></div>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Reach out to us for inquiries, collaborations, or to join our community.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-12 max-w-3xl mx-auto">
            <div className="fade-in">
              <Card className="bg-black/50 border border-wardens-gold/20 shine hover:border-wardens-gold/80 transition-all duration-300 hover:shadow-lg hover:shadow-wardens-gold/20 h-full relative">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-6 font-cinzel text-center">
                    Get in <span className="text-wardens-gold">Touch</span>
                  </h3>
                  <p className="text-gray-300 mb-8 text-center">
                    Have questions about our services or interested in collaborating? Reach out through any of the
                    channels below and we'll get back to you as soon as possible.
                  </p>

                  <div className="space-y-6">
                    <div className="flex items-start">
                      <Link
                        href="mailto:thewardensgc@gmail.com"
                        className="h-12 w-12 rounded-full bg-wardens-gold/10 flex items-center justify-center mr-4 hover:bg-wardens-gold/20 transition-colors"
                      >
                        <Mail className="h-6 w-6 text-wardens-gold" />
                      </Link>
                      <div>
                        <h4 className="text-xl font-bold text-white mb-1">Email Us</h4>
                        <p className="text-gray-400">thewardensgc@gmail.com</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Link
                        href="https://discord.gg/thewardensgc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-12 w-12 rounded-full bg-wardens-gold/10 flex items-center justify-center mr-4 hover:bg-wardens-gold/20 transition-colors"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 127 96"
                          fill="currentColor"
                          className="text-wardens-gold"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
                        </svg>
                      </Link>
                      <div>
                        <h4 className="text-xl font-bold text-white mb-1">Join Our Discord</h4>
                        <p className="text-gray-400">
                          <Link
                            href="https://discord.gg/thewardensgc"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-wardens-gold transition-colors"
                          >
                            discord.gg/thewardensgc
                          </Link>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Link
                        href="https://x.com/thewardensgc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-12 w-12 rounded-full bg-wardens-gold/10 flex items-center justify-center mr-4 hover:bg-wardens-gold/20 transition-colors"
                      >
                        <Twitter className="h-6 w-6 text-wardens-gold" />
                      </Link>
                      <div>
                        <h4 className="text-xl font-bold text-white mb-1">Follow Us on Twitter</h4>
                        <p className="text-gray-400">
                          <Link
                            href="https://x.com/thewardensgc"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-wardens-gold transition-colors"
                          >
                            @thewardensgc
                          </Link>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Link
                        href="https://x.com/KG_Limited"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-12 w-12 rounded-full bg-wardens-gold/10 flex items-center justify-center mr-4 hover:bg-wardens-gold/20 transition-colors"
                      >
                        <Twitter className="h-6 w-6 text-wardens-gold" />
                      </Link>
                      <div>
                        <h4 className="text-xl font-bold text-white mb-1">Founder's Twitter</h4>
                        <p className="text-gray-400">
                          <Link
                            href="https://x.com/KG_Limited"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-wardens-gold transition-colors"
                          >
                            @KG_Limited
                          </Link>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Link
                        href="https://t.me/KGlimited"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-12 w-12 rounded-full bg-wardens-gold/10 flex items-center justify-center mr-4 hover:bg-wardens-gold/20 transition-colors"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-6 w-6 text-wardens-gold"
                        >
                          <path d="M21.73 4.04c.12.23.17.48.17.74 0 .26-.05.5-.17.74L18.6 18.87c-.16.39-.45.7-.84.92-.39.22-.82.29-1.27.19l-4.22-.88-2.37 2.3c-.24.25-.54.37-.9.37-.22 0-.42-.05-.6-.15-.18-.1-.33-.24-.44-.42-.11-.18-.17-.38-.17-.6v-2.72l8.2-7.58-10.1 6.88-3.74-.78c-.4-.08-.73-.28-.97-.6-.24-.32-.31-.7-.2-1.14.1-.42.35-.74.73-.96l15.97-9.3c.22-.13.45-.2.7-.2.25 0 .48.06.7.19.22.13.39.31.52.54z" />
                        </svg>
                      </Link>
                      <div>
                        <h4 className="text-xl font-bold text-white mb-1">Founder's Telegram</h4>
                        <p className="text-gray-400">KGlimited</p>
                      </div>
                    </div>
                  </div>
                  {/* Add the gimme sticker */}
                  <div className="absolute right-10 top-1/2 w-36 h-36 transform -translate-y-1/4 hidden md:block">
                    <Image
                      src="/images/gimme.png"
                      alt="Gimme Sticker"
                      width={150}
                      height={150}
                      className="object-contain"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      <JoinCommunity />
    </main>
  )
}

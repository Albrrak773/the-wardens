"use client"

import { Construction, BookOpen, Sparkles, Target } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function GuidesComingSoon() {
  const handleDiscordClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="flex flex-col items-center justify-center py-8 px-4">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-wardens-gold/10 mb-4">
          <Construction className="h-10 w-10 text-wardens-gold" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Guides Coming Soon</h2>
        <p className="text-gray-300 max-w-2xl mx-auto">
          We're currently developing comprehensive guides for all our featured games. Check back soon as we add basic
          and advanced guides over time.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mb-10">
        <Card className="bg-black/50 border border-wardens-gold/20 hover:border-wardens-gold/40 transition-all duration-300">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-wardens-gold/10 flex items-center justify-center mb-4">
              <BookOpen className="h-6 w-6 text-wardens-gold" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Beginner Guides</h3>
            <p className="text-gray-400 text-sm">
              Step-by-step tutorials for newcomers to help you get started with game mechanics and basic strategies.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-black/50 border border-wardens-gold/20 hover:border-wardens-gold/40 transition-all duration-300">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-wardens-gold/10 flex items-center justify-center mb-4">
              <Target className="h-6 w-6 text-wardens-gold" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Strategy Guides</h3>
            <p className="text-gray-400 text-sm">
              Tactical approaches, build orders, and optimization tips to improve your gameplay and decision-making.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-black/50 border border-wardens-gold/20 hover:border-wardens-gold/40 transition-all duration-300">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-wardens-gold/10 flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-wardens-gold" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Advanced Techniques</h3>
            <p className="text-gray-400 text-sm">
              Expert-level insights, hidden mechanics, and pro tips to master the game and compete at higher levels.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="text-center">
        <p className="text-gray-400 mb-6">Want to be notified when new guides are published? Join our community!</p>
        <Link href="/discord" className="mt-4 inline-block" scroll={true}>
          <Button
            className="bg-wardens-gold hover:bg-wardens-gold/90 text-black font-bold py-2 px-6 transition-all duration-300 hover:scale-105"
            onClick={handleDiscordClick}
          >
            Join Our Discord
          </Button>
        </Link>
      </div>
    </div>
  )
}

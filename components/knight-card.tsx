"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"

// Knight type definition
type Knight = {
  id: number
  name: string
  role: string
  image: string
  description?: string
  twitter?: string
  topGenres?: string[]
  topWeb2Games?: string[]
  topWeb3Games?: string[]
  topMemory?: string
}

export function KnightCard({ knight, index }: { knight: Knight; index: number }) {
  const router = useRouter()

  const handleNavigation = (path: string) => {
    router.push(path)
    window.scrollTo(0, 0)
  }

  return (
    <div
      className={`knight-card rounded-lg overflow-hidden glow-effect fade-in-up stagger-${(index % 5) + 1} border border-wardens-gold/20 hover:border-wardens-gold/80 transition-all duration-300 hover:shadow-lg hover:shadow-wardens-gold/20 cursor-pointer`}
      onClick={() => handleNavigation(`/knights/${knight.id}`)}
    >
      {/* Knight Image Section */}
      <div className="relative h-80">
        <Image src={knight.image || "/placeholder.svg"} alt={knight.name} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
      </div>

      {/* Knight Info Section - Moved to bottom */}
      <div className="p-4 bg-black border-t border-wardens-gold/20 text-center">
        <h3 className="text-xl font-bold text-white mb-1">{knight.name}</h3>
        <p className="text-wardens-gold text-sm">{knight.role}</p>
      </div>
    </div>
  )
}

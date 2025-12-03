"use client"

import Image from "next/image"
import Link from "next/link"
import { ExternalLink } from "lucide-react"
import type { Creator } from "@/app/creators/page"

interface CreatorCardProps {
  creator: Creator
  index: number
}

export function CreatorCard({ creator, index }: CreatorCardProps) {
  return (
    <div
      className={`bg-black border border-wardens-gold/20 hover:border-wardens-gold/80 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-wardens-gold/20 flex flex-col h-full glow-effect fade-in-up stagger-${(index % 5) + 1}`}
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={creator.image || "/placeholder.svg"}
          alt={creator.name}
          fill
          className="object-cover object-center transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex-grow space-y-4">
          <h3 className="text-xl font-bold text-white text-center">{creator.name}</h3>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-gray-300">
              <span className="text-wardens-gold">👥</span>
              <span>
                Followers: <span className="text-white font-medium">{creator.followerCountRange}</span>
              </span>
            </div>

            <div className="flex items-start gap-2 text-gray-300">
              <span className="text-wardens-gold mt-0.5">#</span>
              <div className="flex-1">
                <span>Topics: </span>
                <span className="text-white font-medium break-words">
                  {creator.favouriteTopics?.join(", ") || "N/A"}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-gray-300">
              <span className="text-wardens-gold mt-0.5">📺</span>
              <div className="flex-1">
                <span>Content: </span>
                <span className="text-white font-medium break-words">{creator.contentType?.join(", ") || "N/A"}</span>
              </div>
            </div>
          </div>
        </div>

        {creator.twitter && (
          <div className="mt-4 pt-2">
            <Link
              href={creator.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-wardens-gold hover:bg-wardens-gold/90 text-black px-4 py-2 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-wardens-gold/30 font-medium"
            >
              <ExternalLink className="w-4 h-4" />
              Follow on X
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

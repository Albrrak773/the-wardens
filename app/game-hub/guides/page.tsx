"use client"

import { useScrollTop } from "@/hooks/use-scroll-top"
import Image from "next/image"
import { GuidesComingSoon } from "@/components/guides-coming-soon"
import SectionDivider from "@/components/section-divider"

export default function GuidesPage() {
  // Use our custom hook to scroll to top on mount
  useScrollTop()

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
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Game <span className="text-wardens-gold">Guides</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Your source for comprehensive game guides, strategies, and tutorials
            </p>
          </div>

          <GuidesComingSoon />
        </div>
      </section>
      <SectionDivider />
    </main>
  )
}

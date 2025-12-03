"use client"

import { useEffect, useState } from "react"
import { Shield } from "lucide-react"

export default function SectionIndicator() {
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const sections = ["home", "game-hub", "knights", "services", "contact"]

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3

      for (const section of sections) {
        const element = document.getElementById(section)
        if (!element) continue

        const offsetTop = element.offsetTop
        const offsetHeight = element.offsetHeight

        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          setActiveSection(section)
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
      <div className="flex flex-col items-center space-y-4">
        {["home", "game-hub", "knights", "services", "contact"].map((section) => (
          <button
            key={section}
            onClick={() => scrollToSection(section)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === section
                ? "bg-wardens-gold w-4 h-4 shadow-lg shadow-wardens-gold/30"
                : "bg-gray-500 hover:bg-wardens-gold/50"
            }`}
            aria-label={`Scroll to ${section} section`}
          />
        ))}
        <div className="mt-2 text-wardens-gold">
          <Shield className="h-5 w-5" />
        </div>
      </div>
    </div>
  )
}

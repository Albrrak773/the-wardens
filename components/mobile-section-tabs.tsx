"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, ChevronUp } from "lucide-react"
import { useMobile } from "@/hooks/use-mobile"

interface MobileSectionProps {
  title: string
  children: React.ReactNode
  initiallyExpanded?: boolean
  className?: string
}

export function MobileSectionTabs({ title, children, initiallyExpanded = false, className = "" }: MobileSectionProps) {
  const [isExpanded, setIsExpanded] = useState(initiallyExpanded)
  const isMobile = useMobile()

  if (!isMobile) {
    return <div className={className}>{children}</div>
  }

  return (
    <div className={`border border-wardens-gold/20 rounded-lg mb-4 ${className}`}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex justify-between items-center p-4 bg-black/50"
      >
        <h3 className="text-xl font-bold text-white font-cinzel">{title}</h3>
        {isExpanded ? <ChevronUp className="text-wardens-gold" /> : <ChevronDown className="text-wardens-gold" />}
      </button>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default MobileSectionTabs

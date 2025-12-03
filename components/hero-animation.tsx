"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HeroAnimation() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: isLoaded ? 1 : 0 }}
      transition={{ duration: 0.8 }}
      className="container mx-auto px-4 z-10 pt-20 flex justify-center"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center text-center max-w-4xl mx-auto"
      >
        <motion.div variants={fadeInUp} className="relative w-40 h-40 mb-8">
          <Image src="/images/wardens-logo.png" alt="The Wardens Logo" fill className="object-contain" priority />
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="text-5xl md:text-7xl font-bold text-white mb-6 font-cinzel tracking-wider"
        >
          THE <span className="text-wardens-gold">WARDENS</span>
        </motion.h1>

        <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl">
          A professional gaming hub for gamers, content creators, and industry leaders in the web3 space.
        </motion.p>

        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center mx-auto">
          <Link href="/services">
            <Button className="bg-wardens-gold hover:bg-wardens-gold/90 text-black font-bold py-3 px-8 rounded-md text-lg animate-slow-pulse hover:animate-none hover:scale-105 transition-all duration-500">
              Explore Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="https://discord.gg/thewardensgc" target="_blank" rel="noopener noreferrer">
            <Button
              variant="outline"
              className="border-wardens-gold text-wardens-gold hover:bg-wardens-gold/10 py-3 px-8 rounded-md text-lg bg-transparent"
            >
              <Shield className="mr-2 h-5 w-5" />
              Join Our Discord
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

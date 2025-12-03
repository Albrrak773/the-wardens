import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function JoinCommunity() {
  return (
    <section className="py-10 relative">
      <div className="absolute inset-0 z-0 bg-black/80"></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-wardens-gold/5 to-black/20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-wardens-gold/10 to-black border border-wardens-gold/30 rounded-lg p-6 hover:border-wardens-gold/80 transition-all duration-300 hover:shadow-lg hover:shadow-wardens-gold/20">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-cinzel">
              Join <span className="text-wardens-gold">The Wardens</span> Community
            </h2>
            <p className="text-xl text-gray-300">
              Connect with fellow gamers, access exclusive content, and participate in our gaming events.
            </p>
          </div>
          <div className="flex justify-center">
            <Link href="https://discord.gg/thewardensgc" target="_blank" rel="noopener noreferrer">
              <Button className="bg-wardens-gold hover:bg-wardens-gold/90 text-black font-bold py-3 px-8 rounded-md text-lg animate-slow-pulse hover:animate-none hover:scale-105 transition-all duration-500">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 127 96"
                  fill="currentColor"
                  className="mr-2"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
                </svg>
                Join Our Discord
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

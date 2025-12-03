"use client"
import Image from "next/image"
import Link from "next/link"
import { Mail, Twitter } from "lucide-react"
import SectionDivider from "@/components/section-divider"
import JoinCommunity from "@/components/join-community"
import { Card, CardContent } from "@/components/ui/card"

export default function ContactPage() {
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
              Contact <span className="text-wardens-gold">The Wardens</span>
            </h1>
            <div className="w-24 h-1 bg-wardens-gold mx-auto mb-6"></div>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Reach out to us for inquiries, collaborations, or to join our community.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 max-w-3xl mx-auto">
            {/* Get in Touch Card */}
            <Card className="bg-black/50 border border-wardens-gold/20 box-hover-effect relative">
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
                        <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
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

                {/* Add the gimme sticker - moved more to the left */}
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
      </section>
      <SectionDivider />
      <JoinCommunity />
    </main>
  )
}

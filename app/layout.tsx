import type React from "react"
import type { Metadata } from "next/dist/lib/metadata/types/metadata-interface"
import { Inter, Cinzel } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import CookieConsentt from "@/components/cookie-consent"
import Image from "next/image"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import Script from "next/script"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700", "800", "900"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://thewardens.online"),
  title: "The Wardens | The Ultimate Web3 Gaming Hub",
  description:
    "Discover The Wardens: a Web3 gaming hub for testing, activations, and strategy. Find top Web3 games, reviews, and a growing community",
  alternates: { canonical: "https://thewardens.online" },
  openGraph: {
    title: "The Wardens | The Ultimate Web3 Gaming Hub",
    description:
      "Discover The Wardens: a Web3 gaming hub for testing, activations, and strategy. Find top Web3 games, reviews, and a growing community",
    url: "https://thewardens.online",
    siteName: "The Wardens",
    type: "website",
    images: [
      {
        url: "https://thewardens.online/images/home-seo.png",
        width: 1200,
        height: 630,
        alt: "The Wardens",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@thewardensgc",
    creator: "@thewardensgc",
    images: ["https://thewardens.online/images/home-seo.png"],
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning style={{ scrollBehavior: "auto" }}>
      <body className={`${inter.variable} ${cinzel.variable} font-sans bg-black text-white`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <div className="flex min-h-screen flex-col relative">
            {/* Fixed background image */}
            <div className="fixed inset-0 z-[-2]">
              <Image
                src="/images/website-background.png"
                alt="The Wardens Background"
                fill
                className="object-cover object-center"
                priority
              />
            </div>

            {/* Fixed overlay with gold gradient */}
            <div className="fixed inset-0 z-[-1]">
              <div className="absolute inset-0 bg-black/80"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-wardens-gold/5 to-black/20"></div>
              <div className="absolute inset-0 bg-[url('/images/medieval-pattern.png')] opacity-5"></div>
            </div>

            {/* Content */}
            <Suspense fallback={null}>
              <div className="relative z-0 flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
              </div>
            </Suspense>
          </div>
        </ThemeProvider>

        <Script src="https://www.googletagmanager.com/gtag/js?id=G-Q7ZMH4DK6X" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Q7ZMH4DK6X');
          `}
        </Script>

        <Script id="structured-data" type="application/ld+json" strategy="afterInteractive">
          {`
            {
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://thewardens.online/#organization",
                  "name": "The Wardens",
                  "alternateName": "The Wardens Gaming Community",
                  "url": "https://thewardens.online",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://thewardens.online/images/home-seo.png",
                    "width": 1200,
                    "height": 630
                  },
                  "description": "The Wardens is a Web3 gaming hub offering testing, gaming activations, content/CTA campaigns, and strategy for Web3 projects.",
                  "foundingDate": "2022",
                  "sameAs": [
                    "https://twitter.com/thewardensgc"
                  ],
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "contactType": "customer service",
                    "url": "https://thewardens.online/contact"
                  }
                },
                {
                  "@type": "WebSite",
                  "@id": "https://thewardens.online/#website",
                  "url": "https://thewardens.online",
                  "name": "The Wardens | The Ultimate Web3 Gaming Hub",
                  "description": "The Wardens is a Web3 gaming hub offering testing, gaming activations, content/CTA campaigns, and strategy for Web3 projects. Explore our GAME HUB to find the best games and reviews in web3.",
                  "publisher": {
                    "@id": "https://thewardens.online/#organization"
                  },
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": {
                      "@type": "EntryPoint",
                      "urlTemplate": "https://thewardens.online/game-hub?search={search_term_string}"
                    },
                    "query-input": "required name=search_term_string"
                  }
                },
                {
                  "@type": "BreadcrumbList",
                  "@id": "https://thewardens.online/#breadcrumb",
                  "itemListElement": [
                    {
                      "@type": "ListItem",
                      "position": 1,
                      "name": "Home",
                      "item": "https://thewardens.online"
                    },
                    {
                      "@type": "ListItem",
                      "position": 2,
                      "name": "Game Hub",
                      "item": "https://thewardens.online/game-hub"
                    },
                    {
                      "@type": "ListItem",
                      "position": 3,
                      "name": "Services",
                      "item": "https://thewardens.online/services"
                    },
                    {
                      "@type": "ListItem",
                      "position": 4,
                      "name": "Knights",
                      "item": "https://thewardens.online/knights"
                    },
                    {
                      "@type": "ListItem",
                      "position": 5,
                      "name": "Contact",
                      "item": "https://thewardens.online/contact"
                    }
                  ]
                }
              ]
            }
          `}
        </Script>

        {/* Vercel Analytics component for tracking page views and user interactions */}
        <Analytics />
      </body>
    </html>
  )
}

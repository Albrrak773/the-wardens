"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { initializeAnalytics, trackEvent } from "@/utils/analytics"

type CookiePreferences = {
  necessary: boolean
  analytics: boolean
  marketing: boolean
}

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(true)
  const [showPreferences, setShowPreferences] = useState(false)
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true, // Always required
    analytics: false,
    marketing: false,
  })

  const acceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
    }
    setPreferences(allAccepted)
    applyCookiePreferences(allAccepted)
    setShowBanner(false)
  }

  const savePreferences = () => {
    applyCookiePreferences(preferences)
    setShowBanner(false)
    setShowPreferences(false)
  }

  const applyCookiePreferences = (prefs: CookiePreferences) => {
    // No localStorage storage - only apply for current session

    if (prefs.analytics) {
      // Initialize Google Analytics
      initializeAnalytics()

      // Track that analytics was enabled
      trackEvent("analytics_consent_given", {
        category: "privacy",
        label: "Analytics Enabled",
        consent_type: "analytics",
      })

      console.log("Analytics cookies enabled for this session")
    }

    if (prefs.marketing) {
      // Initialize marketing cookies (example)
      console.log("Marketing cookies enabled for this session")
    }
  }

  const handleTogglePreference = (key: keyof CookiePreferences) => {
    if (key === "necessary") return // Cannot toggle necessary cookies

    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  if (!showBanner) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-black/95 border-t border-wardens-gold/30 shadow-lg">
      <div className="container mx-auto">
        {!showPreferences ? (
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-wardens-gold mb-2">Cookie Notice</h3>
              <p className="text-sm text-gray-300 mb-2">
                We use cookies to enhance your browsing experience. By clicking "Accept All", you consent to our use of
                cookies for this session.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                className="border-wardens-gold/50 text-wardens-gold hover:bg-wardens-gold/10 bg-transparent"
                onClick={() => setShowPreferences(true)}
              >
                Customize
              </Button>
              <Button className="bg-wardens-gold hover:bg-wardens-gold/90 text-black" onClick={acceptAll}>
                Accept All
              </Button>
            </div>
          </div>
        ) : (
          <div className="relative">
            <button
              onClick={() => setShowPreferences(false)}
              className="absolute right-0 top-0 p-1 text-gray-400 hover:text-white"
              aria-label="Back to main consent"
            >
              <X size={20} />
            </button>

            <h3 className="text-lg font-semibold text-wardens-gold mb-4">Cookie Preferences</h3>

            <div className="space-y-4 mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-white">Necessary Cookies</h4>
                  <p className="text-sm text-gray-400">Required for the website to function properly</p>
                </div>
                <div className="w-12 h-6 bg-wardens-gold/30 rounded-full relative">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-wardens-gold rounded-full"></div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-white">Analytics Cookies</h4>
                  <p className="text-sm text-gray-400">Help us improve our website by collecting anonymous data</p>
                </div>
                <button
                  onClick={() => handleTogglePreference("analytics")}
                  className={`w-12 h-6 ${preferences.analytics ? "bg-wardens-gold" : "bg-gray-700"} rounded-full relative transition-colors`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      preferences.analytics ? "left-7" : "left-1"
                    }`}
                  ></div>
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-white">Marketing Cookies</h4>
                  <p className="text-sm text-gray-400">
                    Used to track visitors across websites for advertising purposes
                  </p>
                </div>
                <button
                  onClick={() => handleTogglePreference("marketing")}
                  className={`w-12 h-6 ${preferences.marketing ? "bg-wardens-gold" : "bg-gray-700"} rounded-full relative transition-colors`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      preferences.marketing ? "left-7" : "left-1"
                    }`}
                  ></div>
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                className="border-wardens-gold/50 text-wardens-gold hover:bg-wardens-gold/10 bg-transparent"
                onClick={() => setShowBanner(false)}
              >
                Reject All
              </Button>
              <Button className="bg-wardens-gold hover:bg-wardens-gold/90 text-black" onClick={savePreferences}>
                Save Preferences
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

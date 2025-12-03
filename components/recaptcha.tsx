"use client"

import { useEffect, useRef, useState } from "react"
import Script from "next/script"

interface ReCaptchaProps {
  onVerify: (token: string) => void
  onExpire?: () => void
}

declare global {
  interface Window {
    grecaptcha: any
    onRecaptchaLoad: () => void
    onRecaptchaVerify: (token: string) => void
    onRecaptchaExpire: () => void
  }
}

export default function ReCaptcha({ onVerify, onExpire }: ReCaptchaProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetId = useRef<number | null>(null)

  useEffect(() => {
    // Define callbacks for reCAPTCHA
    window.onRecaptchaLoad = () => {
      setIsLoaded(true)
    }

    window.onRecaptchaVerify = (token) => {
      onVerify(token)
    }

    window.onRecaptchaExpire = () => {
      onExpire?.()
    }

    // Clean up
    return () => {
      window.onRecaptchaLoad = () => {}
      window.onRecaptchaVerify = () => {}
      window.onRecaptchaExpire = () => {}
    }
  }, [onVerify, onExpire])

  useEffect(() => {
    if (isLoaded && containerRef.current && !widgetId.current) {
      widgetId.current = window.grecaptcha.render(containerRef.current, {
        sitekey: "6LffLRUrAAAAAINKeB-bwEv6te48OTNE8zNFDPxK",
        theme: "dark",
        callback: "onRecaptchaVerify",
        "expired-callback": "onRecaptchaExpire",
      })
    }
  }, [isLoaded])

  return (
    <>
      <Script
        src="https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit"
        strategy="lazyOnload"
      />
      <div ref={containerRef} className="g-recaptcha my-4"></div>
    </>
  )
}

"use client"

import { useState } from "react"

export function useProfileUpdater() {
  const [isUpdating, setIsUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const updateProfileImage = async (_imageUrl: string) => {
    setError("Profile updates are disabled — Supabase removed")
    return false
  }

  const updateProfileBanner = async (_bannerUrl: string) => {
    setError("Profile updates are disabled — Supabase removed")
    return false
  }

  return {
    updateProfileImage,
    updateProfileBanner,
    isUpdating,
    error,
  }
}

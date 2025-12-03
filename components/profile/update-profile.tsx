"use client"

import { useState } from "react"
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import { useSession } from "next-auth/react"

export function useProfileUpdater() {
  const [isUpdating, setIsUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClientComponentClient()
  const { data: session } = useSession()

  const updateProfileImage = async (imageUrl: string) => {
    if (!session?.user?.id) {
      setError("You must be logged in to update your profile")
      return false
    }

    setIsUpdating(true)
    setError(null)

    try {
      const { error: updateError } = await supabase
        .from("profiles")
        .update({ profile_image: imageUrl })
        .eq("user_id", session.user.id)

      if (updateError) {
        throw new Error(updateError.message)
      }

      return true
    } catch (err: any) {
      console.error("Profile update error:", err)
      setError(err.message || "Failed to update profile")
      return false
    } finally {
      setIsUpdating(false)
    }
  }

  const updateProfileBanner = async (bannerUrl: string) => {
    if (!session?.user?.id) {
      setError("You must be logged in to update your profile")
      return false
    }

    setIsUpdating(true)
    setError(null)

    try {
      const { error: updateError } = await supabase
        .from("profiles")
        .update({ profile_banner: bannerUrl })
        .eq("user_id", session.user.id)

      if (updateError) {
        throw new Error(updateError.message)
      }

      return true
    } catch (err: any) {
      console.error("Profile update error:", err)
      setError(err.message || "Failed to update profile")
      return false
    } finally {
      setIsUpdating(false)
    }
  }

  return {
    updateProfileImage,
    updateProfileBanner,
    isUpdating,
    error,
  }
}

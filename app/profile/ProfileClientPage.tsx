"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useSession } from "next-auth/react"
import ProfileHeader from "@/components/profile/profile-header"
import ProfileBio from "@/components/profile/profile-bio"
import SectionDivider from "@/components/section-divider"
import { Button } from "@/components/ui/button"
import { getOrCreateProfile } from "@/app/actions/profile-actions"
import type { Profile } from "@/types/user"
import { supabase } from "@/lib/supabase"

export default function ProfileClientPage() {
  const { data: session, status } = useSession()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchProfile() {
      if (status !== "authenticated") return

      try {
        setLoading(true)
        setError(null)

        const result = await getOrCreateProfile()

        if (!result.success) {
          throw new Error(result.error || "Failed to load profile")
        }

        setProfile(result.profile)
      } catch (err: any) {
        console.error("Profile fetch error:", err)
        setError(err.message || "Failed to load profile")
      } finally {
        setLoading(false)
      }
    }

    if (status === "authenticated") {
      fetchProfile()
    }
  }, [status])

  const refreshProfile = async () => {
    if (!session?.user?.id) return

    try {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase.from("profiles").select("*").eq("user_id", session.user.id).limit(1)

      if (error) {
        throw new Error(error.message)
      }

      if (data && data.length > 0) {
        const profileData = data[0]
        setProfile({
          id: profileData.id,
          userId: profileData.user_id,
          displayName: profileData.display_name || session.user.name || "Warden",
          bio: profileData.bio || "",
          profileImage: profileData.profile_image,
          profileBanner: profileData.profile_banner,
          updatedAt: profileData.updated_at,
        })
      }
    } catch (err: any) {
      console.error("Profile refresh error:", err)
      setError(err.message || "Failed to refresh profile")
    } finally {
      setLoading(false)
    }
  }

  if (status === "loading" || loading) {
    return (
      <main className="page-transition">
        <div className="fixed inset-0 z-[-1]">
          <Image
            src="/images/website-background.png"
            alt="The Wardens Background"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
        <section className="py-32 relative">
          <div className="absolute inset-0 z-0 bg-black/80"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="animate-pulse">
                <div className="h-64 bg-wardens-gold/10 rounded-t-lg mb-4"></div>
                <div className="h-40 bg-wardens-gold/20 rounded-b-lg mb-8"></div>
                <div className="h-32 bg-wardens-gold/10 rounded-lg"></div>
              </div>
            </div>
          </div>
        </section>
      </main>
    )
  }

  if (error || !profile) {
    return (
      <main className="page-transition">
        <div className="fixed inset-0 z-[-1]">
          <Image
            src="/images/website-background.png"
            alt="The Wardens Background"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
        <section className="py-32 relative">
          <div className="absolute inset-0 z-0 bg-black/80"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="bg-black/50 border border-wardens-gold/20 rounded-lg p-8 text-center">
                <h1 className="text-2xl font-bold text-white mb-4 font-cinzel">Profile Error</h1>
                <p className="text-red-400 mb-6">{error || "Failed to load profile. Please try again later."}</p>
                <div className="flex justify-center gap-4">
                  <Link href="/">
                    <Button
                      variant="outline"
                      className="border-wardens-gold/50 text-wardens-gold hover:bg-wardens-gold/10"
                    >
                      Return Home
                    </Button>
                  </Link>
                  <Button
                    onClick={() => window.location.reload()}
                    className="bg-wardens-gold hover:bg-wardens-gold/90 text-black"
                  >
                    Try Again
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <SectionDivider />
      </main>
    )
  }

  return (
    <main className="page-transition">
      <div className="fixed inset-0 z-[-1]">
        <Image
          src="/images/website-background.png"
          alt="The Wardens Background"
          fill
          className="object-cover object-center"
          priority
        />
      </div>
      <section className="py-32 relative">
        <div className="absolute inset-0 z-0 bg-black/80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <ProfileHeader profile={profile} isOwnProfile={true} onRefresh={refreshProfile} />
            <div className="mt-8 grid grid-cols-1 gap-8">
              <ProfileBio profile={profile} />
            </div>
          </div>
        </div>
      </section>
      <SectionDivider />
    </main>
  )
}

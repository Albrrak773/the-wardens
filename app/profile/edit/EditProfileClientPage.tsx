"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import EditProfileForm from "@/components/profile/edit-profile-form"
import AccountSettings from "@/components/profile/account-settings"
import SectionDivider from "@/components/section-divider"
import { getOrCreateProfile } from "@/app/actions/profile-actions"
import type { Profile } from "@/types/user"
import { supabase } from "@/lib/supabase"

export default function EditProfileClientPage() {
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
                <div className="h-12 bg-wardens-gold/10 rounded-lg mb-6 w-32"></div>
                <div className="h-64 bg-wardens-gold/20 rounded-lg"></div>
              </div>
            </div>
          </div>
        </section>
      </main>
    )
  }

  if (error || !profile || !session?.user) {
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
            <div className="mb-6">
              <Link href="/profile">
                <Button variant="ghost" className="text-gray-300 hover:text-wardens-gold">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Profile
                </Button>
              </Link>
            </div>

            <div className="bg-black/50 border border-wardens-gold/20 rounded-lg overflow-hidden">
              <div className="p-6 border-b border-wardens-gold/20">
                <h1 className="text-2xl font-bold text-white font-cinzel">
                  Edit <span className="text-wardens-gold">Profile</span>
                </h1>
              </div>

              <Tabs defaultValue="profile" className="p-6">
                <TabsList className="bg-black/50 border border-wardens-gold/20 p-1 rounded-lg mb-6">
                  <TabsTrigger
                    value="profile"
                    className="data-[state=active]:bg-wardens-gold data-[state=active]:text-black tab-header relative px-6 py-2 rounded-md transition-all duration-300"
                  >
                    Profile
                  </TabsTrigger>
                  <TabsTrigger
                    value="account"
                    className="data-[state=active]:bg-wardens-gold data-[state=active]:text-black tab-header relative px-6 py-2 rounded-md transition-all duration-300"
                  >
                    Account Settings
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="space-y-6">
                  <EditProfileForm profile={profile} userId={session.user.id} />
                </TabsContent>

                <TabsContent value="account" className="space-y-6">
                  <AccountSettings userId={session.user.id} email={session.user.email} />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </section>
      <SectionDivider />
    </main>
  )
}

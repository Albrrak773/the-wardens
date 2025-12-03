"use server"

import { createClient } from "@supabase/supabase-js"
import bcrypt from "bcryptjs"
import { v4 as uuidv4 } from "uuid"
import { z } from "zod"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabase = createClient(supabaseUrl, supabaseServiceKey)

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
})

export async function registerUser(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  try {
    // Validate input
    const result = registerSchema.safeParse({ name, email, password })
    if (!result.success) {
      return { success: false, error: result.error.errors[0].message }
    }

    // Check if user already exists
    const { data: existingUser } = await supabase.from("users").select("*").eq("email", email.toLowerCase()).single()

    if (existingUser) {
      return { success: false, error: "User with this email already exists" }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)
    const userId = uuidv4()

    // Create user
    const { error: userError } = await supabase.from("users").insert({
      id: userId,
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: "user",
      created_at: new Date().toISOString(),
    })

    if (userError) {
      console.error("Error creating user:", userError)
      return { success: false, error: userError.message }
    }

    // Create profile
    const { error: profileError } = await supabase.from("profiles").insert({
      user_id: userId,
      display_name: name,
      bio: "",
      profile_image: null,
      profile_banner: null,
      updated_at: new Date().toISOString(),
    })

    if (profileError) {
      console.error("Error creating profile:", profileError)
      // Clean up user if profile creation fails
      await supabase.from("users").delete().eq("id", userId)
      return { success: false, error: profileError.message }
    }

    return { success: true }
  } catch (error: any) {
    console.error("Registration error:", error)
    return { success: false, error: "An unexpected error occurred" }
  }
}

// Update the updateProfile function to only include fields that exist in the database
export async function updateProfile(formData: FormData) {
  const userId = formData.get("userId") as string
  const displayName = formData.get("displayName") as string
  const bio = formData.get("bio") as string

  try {
    const { error } = await supabase
      .from("profiles")
      .update({
        display_name: displayName,
        bio: bio,
        updated_at: new Date().toISOString(),
      })
      .eq("user_id", userId)

    if (error) {
      console.error("Error updating profile:", error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error: any) {
    console.error("Update profile error:", error)
    return { success: false, error: "An unexpected error occurred" }
  }
}

export async function deleteAccount(userId: string) {
  try {
    // Delete profile first (foreign key constraint)
    const { error: profileError } = await supabase.from("profiles").delete().eq("user_id", userId)

    if (profileError) {
      throw new Error(profileError.message)
    }

    // Delete user
    const { error: userError } = await supabase.from("users").delete().eq("id", userId)

    if (userError) {
      throw new Error(userError.message)
    }

    return { success: true }
  } catch (error) {
    console.error("Error deleting user:", error)
    return { success: false, error: "Failed to delete account" }
  }
}

"use server"

export async function registerUser(_formData: FormData) {
  return { success: false, error: "Registration disabled — Supabase removed. Implement alternate user store." }
}

export async function updateProfile(_formData: FormData) {
  return { success: false, error: "Profile updates disabled — Supabase removed." }
}

export async function deleteAccount(_userId: string) {
  return { success: false, error: "Account deletion disabled — Supabase removed." }
}

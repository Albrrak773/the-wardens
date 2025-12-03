import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export async function GET() {
  try {
    console.log("Testing database connection...")

    // Create a new Supabase client
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)

    // Log the connection details (without sensitive info)
    console.log(`Connecting to Supabase URL: ${process.env.NEXT_PUBLIC_SUPABASE_URL}`)

    // Simple query to test connection
    const { data, error } = await supabase.from("users").select("count(*)", { count: "exact", head: true })

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    console.log("Database connection successful")
    return NextResponse.json({ success: true, message: "Database connection successful" }, { status: 200 })
  } catch (error) {
    console.error("Database test error:", error)
    return NextResponse.json(
      { error: "Failed to connect to database", details: error instanceof Error ? error.message : String(error) },
      { status: 500 },
    )
  }
}

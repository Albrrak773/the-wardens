import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({ error: "Supabase functionality removed" }, { status: 501 })
}

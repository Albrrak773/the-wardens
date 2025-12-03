import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export async function GET() {
  try {
    // Create Supabase client
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        {
          error: "Missing Supabase credentials",
          envVars: {
            hasSupabaseUrl: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
            hasSupabaseKey: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
          },
        },
        { status: 500 },
      )
    }

    const supabase = createClient(supabaseUrl, supabaseKey)

    // Check database connection
    const { data: tableInfo, error: tableError } = await supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })

    if (tableError) {
      return NextResponse.json(
        {
          error: "Database connection error",
          details: tableError.message,
          hint: "Check your Supabase credentials and database setup",
        },
        { status: 500 },
      )
    }

    // Get table schemas
    const { data: usersSchema } = await supabase.rpc("get_table_ddl", { table_name: "users" })
    const { data: profilesSchema } = await supabase.rpc("get_table_ddl", { table_name: "profiles" })

    // Get foreign key constraints
    const { data: foreignKeys, error: fkError } = await supabase.query(`
      SELECT
        tc.constraint_name,
        tc.table_name,
        kcu.column_name,
        ccu.table_name AS foreign_table_name,
        ccu.column_name AS foreign_column_name
      FROM
        information_schema.table_constraints AS tc
        JOIN information_schema.key_column_usage AS kcu
          ON tc.constraint_name = kcu.constraint_name
        JOIN information_schema.constraint_column_usage AS ccu
          ON ccu.constraint_name = tc.constraint_name
      WHERE tc.constraint_type = 'FOREIGN KEY' AND tc.table_name = 'profiles';
    `)

    return NextResponse.json({
      status: "Database connection successful",
      profilesCount: tableInfo.count,
      schemas: {
        users: usersSchema,
        profiles: profilesSchema,
      },
      foreignKeys: foreignKeys || [],
      foreignKeyError: fkError ? fkError.message : null,
    })
  } catch (error) {
    return NextResponse.json(
      {
        error: "Server error",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}

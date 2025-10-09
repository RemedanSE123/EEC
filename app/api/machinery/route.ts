import { NextResponse } from "next/server"
import { Pool } from "pg"

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }, // required for Neon
})

export async function GET() {
  try {
    const client = await pool.connect()
    const result = await client.query("SELECT * FROM machinery_master_list ORDER BY created_at DESC")
    client.release()

    return NextResponse.json(result.rows)
  } catch (error) {
    console.error("Database error:", error)
    return NextResponse.json({ error: "Failed to fetch machinery data" }, { status: 500 })
  }
}

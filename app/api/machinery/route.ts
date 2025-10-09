import { NextResponse } from "next/server"
import { Pool } from "pg"

const getPoolConfig = () => {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    }
  }
  return {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || "5432"),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
  }
}

const pool = new Pool(getPoolConfig())

export async function GET() {
  let client
  try {
    client = await pool.connect()
    const result = await client.query(
      "SELECT * FROM machinery_master_list ORDER BY created_at DESC"
    )
    // Ensure the frontend always receives an array
    return NextResponse.json(result.rows || [])
  } catch (error) {
    console.error("Database error:", error)
    // Return empty array so frontend filter doesn't break
    return NextResponse.json([], { status: 500 })
  } finally {
    if (client) client.release()
  }
}

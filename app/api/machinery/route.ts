import { NextResponse } from "next/server"
import { Pool } from "pg"

// Determine which connection configuration to use
const getPoolConfig = () => {
  // If DATABASE_URL is provided (for Neon/Vercel), use connection string
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false }, // Required for Neon
    }
  }
  
  // Otherwise use individual environment variables (for local development)
  return {
    host: process.env.DB_HOST,
    port: Number.parseInt(process.env.DB_PORT || "5432"),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    // No SSL for local development
  }
}

const pool = new Pool(getPoolConfig())

export async function GET() {
  let client;
  try {
    client = await pool.connect()
    const result = await client.query("SELECT * FROM machinery_master_list ORDER BY created_at DESC")
    
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error("Database error:", error)
    return NextResponse.json({ 
      error: "Failed to fetch machinery data",
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  } finally {
    if (client) {
      client.release()
    }
  }
}
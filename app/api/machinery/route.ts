import { NextResponse } from "next/server"
import { Pool } from "pg"

const getPoolConfig = () => {
  // For Neon.tech, use the connection string directly with proper SSL
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: {
        rejectUnauthorized: false
      },
      // Additional pool settings for better performance
      max: 20, // maximum number of clients in the pool
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    }
  }
  
  // Fallback for local development without DATABASE_URL
  return {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || "5432"),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  }
}

const pool = new Pool(getPoolConfig())

// Test the connection on startup
pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err)
})

export async function GET() {
  let client
  try {
    client = await pool.connect()
    console.log("Database connected successfully")
    
    const result = await client.query(
      "SELECT * FROM machinery_master_list ORDER BY created_at DESC"
    )
    
    console.log(`Fetched ${result.rows.length} machinery items`)
    
    return NextResponse.json(result.rows || [])
    
  } catch (error) {
    if (error instanceof Error) {
      console.error("Database error details:", {
        message: error.message,
        // @ts-ignore
        code: (error as any).code,
        // @ts-ignore
        detail: (error as any).detail
      })
    } else {
      console.error("Database error details:", error)
    }
    
    // Return proper error response for debugging
    return NextResponse.json(
      { 
        error: "Failed to fetch machinery data",
        details: process.env.NODE_ENV === 'development' && error instanceof Error ? error.message : undefined
      },
      { status: 500 }
    )
  } finally {
    if (client) client.release()
  }
}
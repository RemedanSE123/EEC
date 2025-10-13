import { Pool } from "pg"

// Determine which connection configuration to use
function getDbConfig() {
  // Use DATABASE_URL if available (for production/Neon)
  if (process.env.DATABASE_URL) {
    console.log('Using DATABASE_URL for database connection')
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false } // Required for Neon
    }
  }

  // Use individual environment variables for local development
  console.log('Using individual environment variables for database connection')
  return {
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'admin',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME || 'eec',
    ssl: false // No SSL for local development
  }
}

// Create a connection pool
const pool = new Pool(getDbConfig())

// Test connection function
export async function testConnection() {
  const client = await pool.connect()
  try {
    const result = await client.query('SELECT NOW() as current_time')
    console.log('Database connected successfully')
    return { success: true, data: result.rows[0] }
  } catch (error) {
    console.error('Database connection error:', error)
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  } finally {
    client.release()
  }
}

export async function query(text: string, params?: any[]) {
  const client = await pool.connect()
  try {
    const start = Date.now()
    const result = await client.query(text, params)
    const duration = Date.now() - start
    console.log('Executed query', { text, duration, rows: result.rowCount })
    return result
  } catch (error) {
    console.error('Query error:', error)
    throw error
  } finally {
    client.release()
  }
}

export default pool
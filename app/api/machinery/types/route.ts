import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const sql = `
      SELECT DISTINCT type 
      FROM machinery_master_list 
      WHERE type IS NOT NULL AND type != ''
      ORDER BY type
    `
    const result = await query(sql)
    const types = result.rows.map(row => row.type)
    return NextResponse.json(types)
  } catch (error) {
    console.error("Error fetching types:", error)
    return NextResponse.json(
      { error: "Failed to fetch types" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const { type } = await request.json()
    
    // Check if type already exists
    const checkSql = "SELECT type FROM machinery_master_list WHERE type = $1 LIMIT 1"
    const checkResult = await query(checkSql, [type])
    
    if (checkResult.rows.length > 0) {
      return NextResponse.json({ message: "Type already exists" })
    }
    
    // Insert a temporary record to create the type (or you can create a separate types table)
    const insertSql = `
      INSERT INTO machinery_master_list (type, machine_group, machine_code, current_status) 
      VALUES ($1, 'Temporary', 'TEMP', 'Available')
    `
    await query(insertSql, [type])
    
    return NextResponse.json({ message: "Type added successfully" })
  } catch (error) {
    console.error("Error adding type:", error)
    return NextResponse.json(
      { error: "Failed to add type" },
      { status: 500 }
    )
  }
}
import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    
    let sql = `
      SELECT DISTINCT machine_group 
      FROM machinery_master_list 
      WHERE machine_group IS NOT NULL AND machine_group != ''
    `
    let params = []
    
    if (type && type !== 'all') {
      sql += " AND type = $1"
      params.push(type)
    }
    
    sql += " ORDER BY machine_group"
    
    const result = await query(sql, params)
    const groups = result.rows.map(row => row.machine_group)
    return NextResponse.json(groups)
  } catch (error) {
    console.error("Error fetching groups:", error)
    return NextResponse.json(
      { error: "Failed to fetch groups" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const { group, type } = await request.json()
    
    // Check if group already exists for this type
    const checkSql = `
      SELECT machine_group 
      FROM machinery_master_list 
      WHERE machine_group = $1 AND type = $2 
      LIMIT 1
    `
    const checkResult = await query(checkSql, [group, type])
    
    if (checkResult.rows.length > 0) {
      return NextResponse.json({ message: "Group already exists for this type" })
    }
    
    // Insert a temporary record to create the group
    const insertSql = `
      INSERT INTO machinery_master_list (type, machine_group, machine_code, current_status) 
      VALUES ($1, $2, 'TEMP', 'Available')
    `
    await query(insertSql, [type, group])
    
    return NextResponse.json({ message: "Group added successfully" })
  } catch (error) {
    console.error("Error adding group:", error)
    return NextResponse.json(
      { error: "Failed to add group" },
      { status: 500 }
    )
  }
}
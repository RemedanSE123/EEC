import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const sql = `
      SELECT
        COUNT(*) AS total_machines,
        COUNT(DISTINCT type) AS unique_types,
        COUNT(CASE WHEN current_status = 'Operable' THEN 1 END) AS operational_count,
        COUNT(CASE WHEN current_status = 'Down' THEN 1 END) AS down_count
      FROM machinery_master_list
    `
    const result = await query(sql)
    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error("Error fetching machinery KPIs:", error)
    return NextResponse.json(
      { error: "Failed to fetch machinery KPIs" },
      { status: 500 }
    )
  }
}

import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    // Fetch all reference data in parallel
    const [departmentsResult, positionsResult, locationsResult] = await Promise.all([
      query(`
        SELECT id, name, code, description, is_active 
        FROM departments 
        WHERE is_active = true 
        ORDER BY name
      `),
      query(`
        SELECT p.id, p.title, p.level, p.department_id, d.name as department_name
        FROM positions p
        LEFT JOIN departments d ON p.department_id = d.id
        WHERE p.is_active = true
        ORDER BY p.title
      `),
      query(`
        SELECT id, name, address, city, is_active 
        FROM work_locations 
        WHERE is_active = true 
        ORDER BY name
      `)
    ])

    const referenceData = {
      departments: departmentsResult.rows,
      positions: positionsResult.rows,
      workLocations: locationsResult.rows
    }

    return NextResponse.json(referenceData)
  } catch (error) {
    console.error("Error fetching reference data:", error)
    return NextResponse.json(
      { error: "Failed to fetch reference data" },
      { status: 500 }
    )
  }
}
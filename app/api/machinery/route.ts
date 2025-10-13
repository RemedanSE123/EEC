import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function GET() {
  try {
    const sql = `
      SELECT
        id,
        type,
        machine_group,
        machine_code,
        plate_no,
        detail_description,
        model,
        chassis_no_serial_no,
        current_status,
        location,
        remark,
        image_path,
        created_at
      FROM machinery_master_list
      ORDER BY id DESC
    `
    const result = await query(sql)
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error("Error fetching machinery data:", error)
    return NextResponse.json(
      { error: "Failed to fetch machinery data" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      type,
      machine_group,
      machine_code,
      plate_no,
      detail_description,
      model,
      chassis_no_serial_no,
      current_status,
      location,
      remark,
      image_path
    } = body

    const sql = `
      INSERT INTO machinery_master_list (
        type, machine_group, machine_code, plate_no, detail_description,
        model, chassis_no_serial_no, current_status, location, remark, image_path
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING *
    `

    const result = await query(sql, [
      type, machine_group, machine_code, plate_no, detail_description,
      model, chassis_no_serial_no, current_status, location, remark, image_path
    ])

    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error("Error creating machinery:", error)
    return NextResponse.json(
      { error: "Failed to create machinery" },
      { status: 500 }
    )
  }
}
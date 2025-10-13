import { NextResponse } from "next/server"
import { query } from "@/lib/db"

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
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
      UPDATE machinery_master_list 
      SET 
        type = $1, machine_group = $2, machine_code = $3, plate_no = $4, 
        detail_description = $5, model = $6, chassis_no_serial_no = $7, 
        current_status = $8, location = $9, remark = $10, image_path = $11
      WHERE id = $12
      RETURNING *
    `

    const result = await query(sql, [
      type, machine_group, machine_code, plate_no, detail_description,
      model, chassis_no_serial_no, current_status, location, remark, image_path,
      params.id
    ])

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: "Machinery not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error("Error updating machinery:", error)
    return NextResponse.json(
      { error: "Failed to update machinery" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const sql = "DELETE FROM machinery_master_list WHERE id = $1 RETURNING *"
    const result = await query(sql, [params.id])

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: "Machinery not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ message: "Machinery deleted successfully" })
  } catch (error) {
    console.error("Error deleting machinery:", error)
    return NextResponse.json(
      { error: "Failed to delete machinery" },
      { status: 500 }
    )
  }
}
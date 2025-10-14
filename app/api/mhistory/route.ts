// app/api/mhistory/route.ts
import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const searchType = searchParams.get('searchType') || 'plate_serial_number'

    let sqlQuery = `
      SELECT 
        jo.job_order_number,
        jo.date,
        jo.location,
        jo.equipment,
        jo.owner,
        jo.plate_serial_number,
        jo.kilometer_or_hour,
        jo.service_repair_work_done,
        jo.total_cost,
        jo.status,
        COALESCE(
          json_agg(
            json_build_object(
              'id', ri.id,
              'replaced_item_description', ri.replaced_item_description,
              'replaced_part_number', ri.replaced_part_number,
              'replaced_unit', ri.replaced_unit,
              'qty', ri.qty,
              'unit_cost', ri.unit_cost,
              'total_cost', ri.total_cost
            )
          ) FILTER (WHERE ri.id IS NOT NULL),
          '[]'
        ) as replaced_items
      FROM job_orders jo
      LEFT JOIN replaced_items ri ON jo.job_order_number = ri.job_order_number
    `

    const queryParams = []

    // Add search filter if provided
    if (search && search.trim()) {
      switch (searchType) {
        case 'plate_serial_number':
          sqlQuery += ` WHERE jo.plate_serial_number ILIKE $1`
          queryParams.push(`%${search}%`)
          break
        case 'job_order_number':
          sqlQuery += ` WHERE jo.job_order_number ILIKE $1`
          queryParams.push(`%${search}%`)
          break
        case 'equipment':
          sqlQuery += ` WHERE jo.equipment ILIKE $1`
          queryParams.push(`%${search}%`)
          break
        case 'service_work':
          sqlQuery += ` WHERE jo.service_repair_work_done ILIKE $1`
          queryParams.push(`%${search}%`)
          break
      }
    }

    sqlQuery += `
      GROUP BY 
        jo.job_order_number, 
        jo.date, 
        jo.location, 
        jo.equipment, 
        jo.owner, 
        jo.plate_serial_number, 
        jo.kilometer_or_hour, 
        jo.service_repair_work_done, 
        jo.total_cost, 
        jo.status
      ORDER BY 
        CASE 
          WHEN jo.date IS NOT NULL THEN jo.date 
          ELSE '1900-01-01'::date 
        END DESC,
        -- Handle both numeric and alphanumeric job order numbers
        CASE 
          WHEN jo.job_order_number ~ '^[0-9]+$' THEN jo.job_order_number::numeric
          ELSE 999999 -- Put non-numeric entries at the end
        END DESC,
        jo.job_order_number DESC
    `

    console.log('Executing SQL query:', sqlQuery)
    console.log('Query parameters:', queryParams)

    const result = await query(sqlQuery, queryParams)

    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('Error fetching history:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
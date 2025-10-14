import { NextResponse } from "next/server"
import { query } from "@/lib/db"
import { cookies } from 'next/headers'

export async function GET() {
  try {
    const cookieStore = cookies()
    const session = cookieStore.get('user_session')

    if (!session) {
      return NextResponse.json({ user: null })
    }

    // Get user from database using session ID
    const result = await query(
      `SELECT 
        u.id, u.email, u.first_name, u.last_name, u.phone, u.employee_id,
        u.role, u.status, u.profile_image,
        d.name as department_name,
        p.title as position_title,
        wl.name as work_location_name
      FROM users u
      LEFT JOIN departments d ON u.department_id = d.id
      LEFT JOIN positions p ON u.position_id = p.id
      LEFT JOIN work_locations wl ON u.work_location_id = wl.id
      WHERE u.id = $1 AND u.status = 'active'`,
      [session.value]
    )

    if (result.rows.length === 0) {
      // Clear invalid session
      const response = NextResponse.json({ user: null })
      response.cookies.set('user_session', '', { maxAge: 0 })
      return response
    }

    return NextResponse.json({ user: result.rows[0] })
  } catch (error) {
    console.error('Session error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
import { NextResponse } from "next/server"
import { query } from "@/lib/db"
import bcrypt from 'bcryptjs'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // Find user by email
    const result = await query(
      `SELECT 
        u.*,
        d.name as department_name,
        p.title as position_title,
        wl.name as work_location_name
      FROM users u
      LEFT JOIN departments d ON u.department_id = d.id
      LEFT JOIN positions p ON u.position_id = p.id
      LEFT JOIN work_locations wl ON u.work_location_id = wl.id
      WHERE u.email = $1`,
      [email]
    )

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    const user = result.rows[0]

    // Check if user is approved
    if (user.status !== 'active') {
      return NextResponse.json(
        { error: 'Your account is pending approval. Please contact administrator.' },
        { status: 401 }
      )
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    // Update last login
    await query(
      'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = $1',
      [user.id]
    )

    // Remove password from user object
    const { password: _, ...userWithoutPassword } = user

    // Create session using Next.js cookies (no JWT)
    const response = NextResponse.json({
      message: 'Login successful',
      user: userWithoutPassword
    })

    // Set session cookie with user ID (you can encrypt this if needed)
    response.cookies.set('user_session', user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 // 7 days
    })

    return response

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
import { NextResponse } from "next/server"
import { query } from "@/lib/db"
import bcrypt from 'bcryptjs'

export async function POST(request: Request) {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      employeeId,
      department,
      position,
      workLocation,
      supervisor,
      password,
      profileImage,
      agreedToTerms
    } = await request.json()

    console.log('Registration attempt for:', email)

    // Check if user already exists
    const existingUser = await query(
      'SELECT id FROM users WHERE email = $1 OR employee_id = $2',
      [email, employeeId]
    )

    if (existingUser.rows.length > 0) {
      return NextResponse.json(
        { error: 'User with this email or employee ID already exists' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Insert new user
    const result = await query(
      `INSERT INTO users (
        first_name, last_name, email, phone, employee_id,
        department_id, position_id, work_location_id, supervisor_id,
        password, profile_image, agreed_to_terms, status, role
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
      RETURNING id, first_name, last_name, email, status`,
      [
        firstName,
        lastName,
        email,
        phone,
        employeeId || null,
        department || null,
        position || null,
        workLocation || null,
        supervisor || null,
        hashedPassword,
        profileImage || null,
        agreedToTerms,
        'pending', // All new users start as pending
        'operator' // Default role
      ]
    )

    console.log('User registered successfully:', result.rows[0].email)

    return NextResponse.json(
      { 
        message: 'Registration successful! Your account is pending approval.',
        user: result.rows[0]
      },
      { status: 201 }
    )

  } catch (error: any) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
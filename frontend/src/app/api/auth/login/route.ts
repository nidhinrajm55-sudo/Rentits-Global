import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:5009'

    const response = await fetch(`${backendUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      const text = await response.text().catch(() => '')
      console.error('Auth backend error:', text)
      return NextResponse.json({ message: 'Login failed' }, { status: 401 })
    }

    const data = await response.json()
    // Pass through token (and any user info)
    return NextResponse.json(data)
  } catch (error: any) {
    console.error('Login proxy error:', error)
    return NextResponse.json({ message: error.message || 'Internal error' }, { status: 500 })
  }
}

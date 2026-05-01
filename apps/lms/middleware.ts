import { NextRequest, NextResponse } from 'next/server'
import { jwtVerify }                 from 'jose'

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET ?? 'dev-secret-change-in-production')

const PUBLIC_ROUTES = [
  '/api/auth/login',
  '/api/auth/register',
  '/api/programs',
  '/api/partnerships',
  '/api/webhooks/paystack',
]

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Allow public routes
  if (PUBLIC_ROUTES.some(r => pathname.startsWith(r))) {
    return NextResponse.next()
  }

  // Protect all other /api/ routes
  if (pathname.startsWith('/api/')) {
    const auth = req.headers.get('authorization')
    const token = auth?.replace('Bearer ', '')

    if (!token) {
      return NextResponse.json({ data: null, error: 'Unauthorized' }, { status: 401 })
    }

    try {
      const { payload } = await jwtVerify(token, SECRET)
      const headers = new Headers(req.headers)
      headers.set('x-user-id',   payload.userId as string)
      headers.set('x-user-role', payload.role   as string)
      headers.set('x-user-email',payload.email  as string)
      return NextResponse.next({ request: { headers } })
    } catch {
      return NextResponse.json({ data: null, error: 'Invalid or expired token' }, { status: 401 })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/api/:path*'],
}

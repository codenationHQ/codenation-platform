// apps/lms/lib/auth/rbac.ts
import { NextRequest, NextResponse } from 'next/server'

type Role = 'ADMIN' | 'STUDENT' | 'ORGANIZATION'

export function requireRole(...roles: Role[]) {
  return (req: NextRequest): NextResponse | null => {
    const userRole = req.headers.get('x-user-role') as Role
    if (!userRole || (!roles.includes(userRole) && userRole !== 'ADMIN')) {
      return NextResponse.json({ data: null, error: 'Forbidden' }, { status: 403 })
    }
    return null
  }
}

export function getUserId(req: NextRequest):    string { return req.headers.get('x-user-id')    ?? '' }
export function getUserRole(req: NextRequest):  string { return req.headers.get('x-user-role')  ?? '' }
export function getUserEmail(req: NextRequest): string { return req.headers.get('x-user-email') ?? '' }

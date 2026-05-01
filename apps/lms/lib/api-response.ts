// apps/lms/lib/api-response.ts
import { NextResponse } from 'next/server'

export function ok<T>(data: T, status = 200) {
  return NextResponse.json({ data, error: null }, { status })
}

export function err(message: string, status = 400) {
  return NextResponse.json({ data: null, error: message }, { status })
}

export function paginated<T>(data: T[], total: number, page: number, limit: number) {
  return NextResponse.json({
    data,
    error: null,
    meta: { total, page, limit, pages: Math.ceil(total / limit) },
  })
}

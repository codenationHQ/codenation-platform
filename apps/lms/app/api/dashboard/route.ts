// apps/lms/app/api/dashboard/route.ts
import { NextRequest }  from 'next/server'
import { PrismaClient } from '@prisma/client'
import { getUserId }    from '@/lib/auth/rbac'
import { ok, err }      from '@/lib/api-response'

const prisma = new PrismaClient()

export async function GET(req: NextRequest) {
  const userId = getUserId(req)
  if (!userId) return err('Unauthorized', 401)

  const [enrollments, applications, payments] = await Promise.all([
    prisma.enrollment.findMany({
      where:   { userId },
      include: { program: { select: { title: true, slug: true, type: true, coverImageUrl: true } } },
      orderBy: { enrolledAt: 'desc' },
    }),
    prisma.application.findMany({
      where:   { userId },
      include: { program: { select: { title: true, slug: true, type: true } } },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.payment.findMany({
      where:   { userId, status: 'SUCCESS' },
      include: { program: { select: { title: true } } },
      orderBy: { paidAt: 'desc' },
    }),
  ])

  return ok({ enrollments, applications, payments })
}

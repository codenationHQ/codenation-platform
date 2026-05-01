// apps/lms/app/api/programs/route.ts
import { NextRequest }  from 'next/server'
import { PrismaClient } from '@prisma/client'
import { paginated }    from '@/lib/api-response'

const prisma = new PrismaClient()

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const page     = Math.max(1, Number(searchParams.get('page')  ?? 1))
  const limit    = Math.min(24, Number(searchParams.get('limit') ?? 12))
  const type     = searchParams.get('type')     ?? undefined
  const category = searchParams.get('category') ?? undefined
  const search   = searchParams.get('q')        ?? undefined

  const where: any = {
    status: 'OPEN',
    ...(type     && { type }),
    ...(category && { category: { slug: category } }),
    ...(search   && { title: { contains: search, mode: 'insensitive' } }),
  }

  const [programs, total] = await Promise.all([
    prisma.program.findMany({
      where,
      skip:    (page - 1) * limit,
      take:    limit,
      include: {
        category:     true,
        organization: { select: { name: true, logoUrl: true } },
        _count:       { select: { enrollments: true } },
        sponsorshipAllocations: {
          select: { seatsTotal: true, seatsUsed: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.program.count({ where }),
  ])

  const data = programs.map(p => ({
    ...p,
    scholarshipSeats: p.type === 'SPONSORED'
      ? p.sponsorshipAllocations.reduce((acc, a) => acc + (a.seatsTotal - a.seatsUsed), 0)
      : null,
  }))

  return paginated(data, total, page, limit)
}

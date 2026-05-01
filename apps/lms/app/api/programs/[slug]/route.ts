// apps/lms/app/api/programs/[slug]/route.ts
import { NextRequest }  from 'next/server'
import { PrismaClient } from '@prisma/client'
import { ok, err }      from '@/lib/api-response'

const prisma = new PrismaClient()

export async function GET(_: NextRequest, { params }: { params: { slug: string } }) {
  const program = await prisma.program.findUnique({
    where:   { slug: params.slug },
    include: {
      category:     true,
      organization: { select: { name: true, logoUrl: true, website: true } },
      _count:       { select: { enrollments: true, applications: true } },
      sponsorshipAllocations: {
        select: { seatsTotal: true, seatsUsed: true, organization: { select: { name: true } } },
      },
    },
  })

  if (!program) return err('Program not found', 404)

  const scholarshipSeats = program.type === 'SPONSORED'
    ? program.sponsorshipAllocations.reduce((acc, a) => acc + (a.seatsTotal - a.seatsUsed), 0)
    : null

  return ok({ ...program, scholarshipSeats })
}

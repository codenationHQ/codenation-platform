// apps/lms/app/api/apply/route.ts
import { NextRequest }  from 'next/server'
import { z }            from 'zod'
import { PrismaClient } from '@prisma/client'
import { getUserId }    from '@/lib/auth/rbac'
import { ok, err }      from '@/lib/api-response'

const prisma = new PrismaClient()
const schema = z.object({
  programId:  z.string(),
  motivation: z.string().min(50),
  experience: z.string().optional(),
  linkedin:   z.string().url().optional().or(z.literal('')),
  portfolio:  z.string().url().optional().or(z.literal('')),
  resumeUrl:  z.string().url().optional(),
})

export async function POST(req: NextRequest) {
  const userId = getUserId(req)
  if (!userId) return err('Unauthorized', 401)

  const body   = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return err(parsed.error.errors[0].message, 422)

  const { programId, motivation, experience, linkedin, portfolio } = parsed.data

  const program = await prisma.program.findUnique({ where: { id: programId } })
  if (!program)              return err('Program not found', 404)
  if (program.status !== 'OPEN') return err('This program is not accepting applications', 400)
  if (program.type === 'PAID')   return err('Paid programs use checkout, not applications', 400)

  if (program.type === 'SPONSORED') {
    const seats = await prisma.sponsorshipAllocation.aggregate({
      where: { programId },
      _sum:  { seatsTotal: true, seatsUsed: true },
    })
    const available = (seats._sum.seatsTotal ?? 0) - (seats._sum.seatsUsed ?? 0)
    if (available <= 0) return err('No scholarship seats available for this program', 400)
  }

  const existing = await prisma.application.findUnique({
    where: { userId_programId: { userId, programId } },
  })
  if (existing) return err('You have already applied to this program', 409)

  const application = await prisma.application.create({
    data: {
      userId,
      programId,
      motivation,
      experience:   experience  || null,
      linkedin:     linkedin    || null,
      portfolio:    portfolio   || null,
      isScholarship: program.type === 'SPONSORED',
    },
  })

  return ok(application, 201)
}

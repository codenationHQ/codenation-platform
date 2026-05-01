// apps/lms/app/api/partnerships/route.ts
import { NextRequest }  from 'next/server'
import { z }            from 'zod'
import { PrismaClient } from '@prisma/client'
import { ok, err }      from '@/lib/api-response'

const prisma = new PrismaClient()
const schema = z.object({
  orgName:      z.string().min(2),
  contactName:  z.string().min(2),
  contactEmail: z.string().email(),
  contactPhone: z.string().optional(),
  budget:       z.string().optional(),
  goals:        z.string().min(10),
  audienceSize: z.number().int().optional(),
  message:      z.string().optional(),
})

export async function POST(req: NextRequest) {
  const parsed = schema.safeParse(await req.json())
  if (!parsed.success) return err(parsed.error.errors[0].message, 422)
  const partnership = await prisma.partnership.create({ data: parsed.data })
  return ok(partnership, 201)
}

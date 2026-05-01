// apps/lms/app/api/auth/register/route.ts
import { NextRequest }    from 'next/server'
import { z }              from 'zod'
import { PrismaClient }   from '@prisma/client'
import { hashPassword }   from '@/lib/auth/password'
import { signJWT }        from '@/lib/auth/jwt'
import { ok, err }        from '@/lib/api-response'

const prisma = new PrismaClient()
const schema = z.object({
  name:     z.string().min(2),
  email:    z.string().email(),
  password: z.string().min(8),
  phone:    z.string().optional(),
})

export async function POST(req: NextRequest) {
  const body   = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return err(parsed.error.errors[0].message, 422)

  const { name, email, password, phone } = parsed.data
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return err('Email already registered', 409)

  const hashed = await hashPassword(password)
  const user   = await prisma.user.create({
    data:   { name, email, password: hashed, phone },
    select: { id: true, name: true, email: true, role: true },
  })

  const token = await signJWT({ userId: user.id, role: user.role, email: user.email, name: user.name })
  return ok({ token, user }, 201)
}

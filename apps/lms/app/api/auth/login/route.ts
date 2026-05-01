// apps/lms/app/api/auth/login/route.ts
import { NextRequest }         from 'next/server'
import { z }                   from 'zod'
import { PrismaClient }        from '@prisma/client'
import { verifyPassword }      from '@/lib/auth/password'
import { signJWT }             from '@/lib/auth/jwt'
import { ok, err }             from '@/lib/api-response'

const prisma = new PrismaClient()
const schema = z.object({ email: z.string().email(), password: z.string().min(1) })

export async function POST(req: NextRequest) {
  const body   = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return err('Invalid credentials', 401)

  const { email, password } = parsed.data
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user || !user.password) return err('Invalid credentials', 401)

  const valid = await verifyPassword(password, user.password)
  if (!valid) return err('Invalid credentials', 401)

  const token = await signJWT({ userId: user.id, role: user.role, email: user.email, name: user.name })
  return ok({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } })
}

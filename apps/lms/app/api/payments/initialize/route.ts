// apps/lms/app/api/payments/initialize/route.ts
import { NextRequest }  from 'next/server'
import { z }            from 'zod'
import { PrismaClient } from '@prisma/client'
import { getUserId }    from '@/lib/auth/rbac'
import { ok, err }      from '@/lib/api-response'

const prisma = new PrismaClient()

async function paystackInit(params: { email:string; amount:number; reference:string; callback_url:string; metadata:any }) {
  const res = await fetch('https://api.paystack.co/transaction/initialize', {
    method:  'POST',
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, 'Content-Type': 'application/json' },
    body:    JSON.stringify(params),
  })
  const json = await res.json()
  if (!json.status) throw new Error(json.message ?? 'Paystack init failed')
  return json.data as { authorization_url: string; access_code: string; reference: string }
}

const schema = z.object({ programId: z.string() })

export async function POST(req: NextRequest) {
  const userId = getUserId(req)
  if (!userId) return err('Unauthorized', 401)

  const parsed = schema.safeParse(await req.json())
  if (!parsed.success) return err('programId required', 422)

  const [program, user] = await Promise.all([
    prisma.program.findUnique({ where: { id: parsed.data.programId } }),
    prisma.user.findUnique({ where: { id: userId } }),
  ])

  if (!program) return err('Program not found', 404)
  if (!user)    return err('User not found', 404)
  if (program.type !== 'PAID') return err('Only PAID programs require payment', 400)
  if (program.status !== 'OPEN') return err('Program is not accepting enrollments', 400)
  if (!program.price) return err('Program price not configured', 400)

  const enrolled = await prisma.enrollment.findUnique({
    where: { userId_programId: { userId, programId: program.id } },
  })
  if (enrolled) return err('Already enrolled in this program', 409)

  const existing = await prisma.payment.findFirst({
    where: { userId, programId: program.id, status: { in: ['SUCCESS'] } },
  })
  if (existing) return err('Payment already completed', 409)

  const reference = `CN_${Date.now()}_${Math.random().toString(36).slice(2,8).toUpperCase()}`
  const amountNGN = Number(program.price)

  const paystackData = await paystackInit({
    email:        user.email,
    amount:       Math.round(amountNGN * 100),
    reference,
    callback_url: `${process.env.NEXT_PUBLIC_LMS_URL}/payments/callback`,
    metadata:     { userId, programId: program.id, programTitle: program.title },
  })

  await prisma.payment.create({
    data: { userId, programId: program.id, amount: amountNGN, currency: program.currency ?? 'NGN', reference, accessCode: paystackData.access_code, status: 'PENDING' },
  })

  return ok({ authorizationUrl: paystackData.authorization_url, reference, accessCode: paystackData.access_code }, 201)
}

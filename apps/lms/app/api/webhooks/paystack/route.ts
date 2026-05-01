// apps/lms/app/api/webhooks/paystack/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { createHmac }                from 'crypto'
import { PrismaClient }              from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(req: NextRequest) {
  const rawBody  = await req.text()
  const sig      = req.headers.get('x-paystack-signature') ?? ''
  const hash     = createHmac('sha512', process.env.PAYSTACK_SECRET_KEY ?? '').update(rawBody).digest('hex')

  if (hash !== sig) return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })

  let event: any
  try { event = JSON.parse(rawBody) } catch { return NextResponse.json({ error: 'Bad payload' }, { status: 400 }) }

  if (event.event !== 'charge.success') return NextResponse.json({ received: true })

  const { reference } = event.data
  const payment = await prisma.payment.findUnique({ where: { reference } })
  if (!payment || payment.status === 'SUCCESS') return NextResponse.json({ received: true })

  await prisma.$transaction(async (tx) => {
    await tx.payment.update({ where: { reference }, data: { status: 'SUCCESS', paidAt: new Date(), webhookData: event.data } })
    await tx.enrollment.upsert({ where: { userId_programId: { userId: payment.userId, programId: payment.programId } }, update: {}, create: { userId: payment.userId, programId: payment.programId } })
  })

  return NextResponse.json({ received: true })
}

// apps/lms/app/api/payments/verify/route.ts
import { NextRequest }  from 'next/server'
import { PrismaClient } from '@prisma/client'
import { getUserId }    from '@/lib/auth/rbac'
import { ok, err }      from '@/lib/api-response'

const prisma = new PrismaClient()

async function paystackVerify(reference: string) {
  const res  = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` },
  })
  const json = await res.json()
  if (!json.status) throw new Error('Paystack verify failed')
  return json.data as { status:string; paid_at:string; amount:number }
}

export async function GET(req: NextRequest) {
  const reference = req.nextUrl.searchParams.get('reference')
  if (!reference) return err('Missing reference', 400)

  const payment = await prisma.payment.findUnique({ where: { reference } })
  if (!payment) return err('Payment not found', 404)
  if (payment.status === 'SUCCESS') return ok({ payment, alreadyProcessed: true })

  const result = await paystackVerify(reference)
  if (result.status !== 'success') {
    await prisma.payment.update({ where: { reference }, data: { status: 'FAILED' } })
    return err(`Payment ${result.status}`, 400)
  }

  const updated = await prisma.$transaction(async (tx) => {
    const p = await tx.payment.update({ where: { reference }, data: { status: 'SUCCESS', paidAt: new Date(result.paid_at), webhookData: result as any } })
    await tx.enrollment.upsert({ where: { userId_programId: { userId: payment.userId, programId: payment.programId } }, update: {}, create: { userId: payment.userId, programId: payment.programId } })
    return p
  })

  return ok({ payment: updated, alreadyProcessed: false })
}

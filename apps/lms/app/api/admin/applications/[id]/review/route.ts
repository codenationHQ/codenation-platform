import { Prisma } from '@prisma/client'          // for typing only
import { NextRequest } from 'next/server'
import { z } from 'zod'
import { requireRole, getUserId } from '@/lib/auth/rbac'
import { ok, err } from '@/lib/api-response'
import { prisma } from '@/lib/prisma'           // shared Prisma client

const schema = z.object({
  status: z.enum(['APPROVED', 'REJECTED']),
  reviewNote: z.string().optional(),
})

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const guard = requireRole('ADMIN')(req)
  if (guard) return guard

  const adminIdStr = getUserId(req)
  const parsed = schema.safeParse(await req.json())
  if (!parsed.success) return err(parsed.error.errors[0].message, 422)

  // Convert string IDs to number
  const applicationId = parseInt(params.id, 10)
  const adminId = parseInt(adminIdStr, 10)

  const application = await prisma.application.findUnique({
    where: { id: applicationId },
  })
  if (!application) return err('Application not found', 404)
  if (!['PENDING', 'UNDER_REVIEW'].includes(application.status))
    return err('Already reviewed', 400)

  const updated = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
    const app = await tx.application.update({
      where: { id: applicationId },
      data: {
        status: parsed.data.status,
        reviewNote: parsed.data.reviewNote,
        reviewedBy: adminId,
        reviewedAt: new Date(),
      },
    })

    if (parsed.data.status === 'APPROVED') {
      await tx.enrollment.upsert({
        where: {
          userId_programId: { userId: application.userId, programId: application.programId },
        },
        update: {},
        create: { userId: application.userId, programId: application.programId },
      })

      if (application.isScholarship && application.allocationId) {
        await tx.sponsorshipAllocation.update({
          where: { id: application.allocationId },
          data: { seatsUsed: { increment: 1 } },
        })
      }

      await tx.auditLog.create({
        data: {
          actorId: adminId,
          action: 'APPLICATION_APPROVED',
          targetType: 'Application',
          targetId: applicationId,
          metadata: { programId: application.programId, userId: application.userId },
        },
      })
    }

    return app
  })

  return ok(updated)
}
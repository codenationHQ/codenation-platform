/**
 * apps/lms/app/api/admin/stats/route.ts
 *
 * Returns aggregated platform statistics for the admin dashboard.
 * Protected: ADMIN only.
 */
import { NextRequest }        from 'next/server'
import { prisma }             from '@codenation/lib'
import { requireRole }        from '@/lib/auth/rbac'
import { ok, err }            from '@/lib/api-response'

export async function GET(req: NextRequest) {
  const guard = requireRole('ADMIN')(req)
  if (guard) return guard

  try {
    const [
      totalRevenue,
      activeStudents,
      newApplications,
      totalEnrollments,
      completedEnrollments,
      monthlyGrowth,
      recentApplications,
    ] = await Promise.all([

      // Total revenue from successful payments
      prisma.payment.aggregate({
        where: { status: 'SUCCESS' },
        _sum:  { amount: true },
      }),

      // Active students (users with ACTIVE enrollments)
      prisma.enrollment.count({ where: { status: 'ACTIVE' } }),

      // New applications in the last 30 days
      prisma.application.count({
        where: {
          createdAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
        },
      }),

      // Total enrollments
      prisma.enrollment.count(),

      // Completed enrollments
      prisma.enrollment.count({ where: { status: 'COMPLETED' } }),

      // Monthly enrollment growth (last 6 months)
      prisma.$queryRaw<{ month: string; count: bigint }[]>`
        SELECT
          TO_CHAR(DATE_TRUNC('month', "enrolledAt"), 'Mon') AS month,
          COUNT(*) AS count
        FROM enrollments
        WHERE "enrolledAt" >= NOW() - INTERVAL '6 months'
        GROUP BY DATE_TRUNC('month', "enrolledAt"), month
        ORDER BY DATE_TRUNC('month', "enrolledAt")
      `,

      // Recent applications with user info
      prisma.application.findMany({
        take:    10,
        orderBy: { createdAt: 'desc' },
        include: {
          user:    { select: { name: true, email: true } },
          program: { select: { title: true } },
        },
      }),
    ])

    const completionRate = totalEnrollments > 0
      ? Math.round((completedEnrollments / totalEnrollments) * 100 * 10) / 10
      : 0

    return ok({
      totalRevenue:    Number(totalRevenue._sum.amount ?? 0),
      activeStudents,
      newApplications,
      completionRate,
      monthlyGrowth:   monthlyGrowth.map(row => ({
        month: row.month,
        count: Number(row.count),
      })),
      recentApplications,
    })
  } catch (e: any) {
    return err(e.message, 500)
  }
}

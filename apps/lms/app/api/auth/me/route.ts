/**
 * apps/lms/app/api/auth/me/route.ts
 *
 * Returns the authenticated user's profile.
 * Used by AuthContext on mount to validate the stored JWT.
 */
import { NextRequest } from 'next/server'
import { prisma }      from '@codenation/lib'
import { getUserId }   from '@/lib/auth/rbac'
import { ok, err }     from '@/lib/api-response'

export async function GET(req: NextRequest) {
  const userId = getUserId(req)
  if (!userId) return err('Unauthorized', 401)

  const user = await prisma.user.findUnique({
    where:  { id: userId },
    select: {
      id:            true,
      name:          true,
      email:         true,
      role:          true,
      avatarUrl:     true,
      phone:         true,
      emailVerified: true,
      createdAt:     true,
    },
  })

  if (!user) return err('User not found', 404)
  return ok(user)
}

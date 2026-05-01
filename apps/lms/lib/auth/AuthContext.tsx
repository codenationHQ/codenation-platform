'use client'
/**
 * apps/lms/lib/auth/AuthContext.tsx
 *
 * Global auth state for the LMS.
 * - Reads token from localStorage on mount
 * - Validates token by calling /api/auth/me
 * - Provides user, login(), logout(), loading state
 * - Used by all protected pages and the Navbar
 */
import {
  createContext, useContext, useEffect, useState,
  ReactNode, useCallback,
} from 'react'
import { useRouter } from 'next/navigation'
import { authApi, User } from '@codenation/lib/api-client'

interface AuthContextValue {
  user:    User | null
  loading: boolean
  login:   (email: string, password: string) => Promise<string | null>
  logout:  () => void
}

const AuthContext = createContext<AuthContextValue>({
  user:    null,
  loading: true,
  login:   async () => null,
  logout:  () => {},
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user,    setUser]    = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  // On mount: validate existing token
  useEffect(() => {
    const token = localStorage.getItem('cn_token')
    if (!token) { setLoading(false); return }

    authApi.me().then(res => {
      if (res.data) setUser(res.data)
      else          localStorage.removeItem('cn_token')
      setLoading(false)
    })
  }, [])

  const login = useCallback(async (email: string, password: string): Promise<string | null> => {
    const res = await authApi.login(email, password)
    if (res.error || !res.data) return res.error ?? 'Login failed'
    localStorage.setItem('cn_token', res.data.token)
    setUser(res.data.user)
    return null // null = success
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('cn_token')
    setUser(null)
    router.push('/lms/auth/login')
  }, [router])

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

/**
 * withAuth HOC — wraps a page component.
 * Redirects to /lms/auth/login if unauthenticated.
 * Redirects to /lms/dashboard if wrong role.
 */
export function withAuth<P extends object>(
  Component:    React.ComponentType<P>,
  requiredRole?: 'ADMIN' | 'STUDENT' | 'ORGANIZATION',
) {
  return function ProtectedPage(props: P) {
    const { user, loading } = useAuth()
    const router            = useRouter()

    useEffect(() => {
      if (loading) return
      if (!user) { router.replace('/lms/auth/login'); return }
      if (requiredRole && user.role !== requiredRole && user.role !== 'ADMIN') {
        router.replace('/lms/dashboard')
      }
    }, [user, loading, router])

    if (loading) return <LoadingScreen />
    if (!user)   return null
    if (requiredRole && user.role !== requiredRole && user.role !== 'ADMIN') return null

    return <Component {...props} />
  }
}

function LoadingScreen() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      minHeight: '100vh', fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '50%',
          border: '3px solid #e8f5ee', borderTopColor: '#1a6b3a',
          animation: 'spin 0.7s linear infinite', margin: '0 auto 12px',
        }} />
        <p style={{ fontSize: '13px', color: '#9ca3af' }}>Loading…</p>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}

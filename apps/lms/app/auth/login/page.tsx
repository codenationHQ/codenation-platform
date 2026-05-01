'use client'
/**
 * apps/lms/app/auth/login/page.tsx — WIRED
 *
 * Integration changes from Phase 5 mock:
 * - Uses useAuth().login() instead of raw fetch
 * - Redirects ADMIN → /lms/admin, STUDENT → /lms/dashboard
 * - Shows server-side validation errors
 * - Loading state disables button
 */
import { useState }    from 'react'
import { useAuth }     from '@/lib/auth/AuthContext'
import { useRouter }   from 'next/navigation'
import Link            from 'next/link'
import Image           from 'next/image'

const inp: React.CSSProperties = {
  width:'100%', padding:'12px 14px', border:'1px solid #e5e7eb',
  borderRadius:'6px', fontSize:'14px', color:'#111827', outline:'none',
  fontFamily:'inherit', boxSizing:'border-box', background:'#fff',
  transition:'border-color .15s',
}

export default function LoginPage() {
  const { login, user } = useAuth()
  const router          = useRouter()
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')

  // Already logged in → redirect
  if (user) {
    router.replace(user.role === 'ADMIN' ? '/lms/admin' : '/lms/dashboard')
    return null
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true); setError('')
    const err = await login(email, password)
    if (err) { setError(err); setLoading(false); return }
    // useAuth sets user; redirect based on role
    const stored = JSON.parse(atob((localStorage.getItem('cn_token') ?? '').split('.')[1] ?? '{}'))
    router.replace(stored.role === 'ADMIN' ? '/lms/admin' : '/lms/dashboard')
  }

  return (
    <div style={{
      fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
      minHeight:'100vh', position:'relative', display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center',
      background:'#c8d8e0',
    }}>
      <div style={{ position:'absolute', inset:0, backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.02) 2px,rgba(0,0,0,0.02) 3px),repeating-linear-gradient(90deg,rgba(100,150,180,0.15) 0px,rgba(100,150,180,0.15) 1px,transparent 1px,transparent 40px)', backgroundSize:'40px 40px', pointerEvents:'none' }} />

      <div style={{ background:'#fff', borderRadius:'12px', padding:'2.5rem', width:'100%', maxWidth:'440px', position:'relative', zIndex:1, boxShadow:'0 4px 32px rgba(0,0,0,0.1)' }}>
        <div style={{ textAlign:'center', marginBottom:'2rem' }}>
          <Link href="/lms" style={{ display:'inline-block', marginBottom:'8px' }}>
            <Image src="/images/logo.png" alt="Code Nation" width={140} height={32} priority style={{ height:'32px', width:'auto' }} />
          </Link>
          <p style={{ fontSize:'14px', color:'#6b7280' }}>Technical Precision in Learning</p>
        </div>

        {error && (
          <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:'6px', padding:'10px 14px', fontSize:'13px', color:'#dc2626', marginBottom:'1.25rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom:'1rem' }}>
            <label style={{ fontSize:'11px', fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase', color:'#374151', display:'block', marginBottom:'6px' }}>EMAIL ADDRESS</label>
            <input type="email" required placeholder="name@company.com" value={email} onChange={e=>setEmail(e.target.value)} style={inp}
              onFocus={e=>e.currentTarget.style.borderColor='#1a6b3a'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
          </div>
          <div style={{ marginBottom:'1.5rem' }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'6px' }}>
              <label style={{ fontSize:'11px', fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase', color:'#374151' }}>PASSWORD</label>
              <Link href="#" style={{ fontSize:'13px', fontWeight:600, color:'#1a6b3a', textDecoration:'none' }}>Forgot Password?</Link>
            </div>
            <input type="password" required placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} style={inp}
              onFocus={e=>e.currentTarget.style.borderColor='#1a6b3a'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
          </div>
          <button type="submit" disabled={loading} className="cn-btn"
            style={{ width:'100%', padding:'13px', background:'#1a6b3a', color:'#fff', fontSize:'14px', fontWeight:700, borderRadius:'6px', border:'none', cursor:loading?'not-allowed':'pointer', letterSpacing:'0.04em', opacity:loading?0.8:1 }}
            onMouseOver={e=>!loading&&((e.currentTarget as HTMLElement).style.background='#155a30')} onMouseOut={e=>(e.currentTarget as HTMLElement).style.background='#1a6b3a'}>
            {loading ? 'SIGNING IN…' : 'SIGN IN'}
          </button>
        </form>

        <div style={{ display:'flex', alignItems:'center', gap:'12px', margin:'1.5rem 0' }}>
          <div style={{ flex:1, height:'1px', background:'#e5e7eb' }} />
          <span style={{ fontSize:'12px', color:'#9ca3af', fontWeight:500, letterSpacing:'0.06em', textTransform:'uppercase' }}>OR CONTINUE WITH</span>
          <div style={{ flex:1, height:'1px', background:'#e5e7eb' }} />
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px', marginBottom:'1.5rem' }}>
          {['Google','GitHub'].map(p=>(
            <button key={p} className="cn-btn" style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding:'11px', border:'1px solid #e5e7eb', borderRadius:'6px', background:'#fff', fontSize:'13px', fontWeight:600, cursor:'pointer' }}
              onMouseOver={e=>(e.currentTarget as HTMLElement).style.borderColor='#1a6b3a'} onMouseOut={e=>(e.currentTarget as HTMLElement).style.borderColor='#e5e7eb'}>
              {p}
            </button>
          ))}
        </div>

        <p style={{ textAlign:'center', fontSize:'13px', color:'#6b7280' }}>
          New to Code Nation?{' '}
          <Link href="/lms/auth/register" style={{ color:'#1a6b3a', fontWeight:700, textDecoration:'none' }}>Create an account</Link>
        </p>
      </div>

      <div style={{ display:'flex', gap:'1.5rem', marginTop:'1.5rem', position:'relative', zIndex:1 }}>
        {['Privacy Policy','Terms of Service','Security'].map(l=>(
          <Link key={l} href="#" style={{ fontSize:'12px', color:'#6b7280', textDecoration:'none' }}>{l}</Link>
        ))}
      </div>
      <p style={{ marginTop:'8px', fontSize:'11px', color:'#9ca3af', textAlign:'center', position:'relative', zIndex:1 }}>
        © 2024 CODE NATION. TECHNICAL PRECISION IN LEARNING.
      </p>
    </div>
  )
}

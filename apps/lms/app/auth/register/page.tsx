'use client'
/**
 * Register — apps/lms/app/auth/register/page.tsx
 * Matches: Image 9
 *
 * Light gradient bg (green tint top-left)
 * Centered card: terminal icon, "Code Nation", subtitle,
 * Google + GitHub buttons, email form, terms checkbox, Create Account CTA
 */
import { useState } from 'react'
import Link         from 'next/link'
import Image        from 'next/image'
import { useRouter } from 'next/navigation'

const inp: React.CSSProperties = {
  width:'100%', padding:'12px 14px', border:'1px solid #e5e7eb',
  borderRadius:'6px', fontSize:'14px', color:'#111827', outline:'none',
  fontFamily:'inherit', boxSizing:'border-box', background:'#fff',
  transition:'border-color .15s',
}

export default function RegisterPage() {
  const [form,    setForm]    = useState({ name:'', email:'', password:'', confirm:'' })
  const [agreed,  setAgreed]  = useState(false)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (form.password !== form.confirm) { setError('Passwords do not match'); return }
    if (!agreed) { setError('Please agree to the Terms of Service'); return }
    setLoading(true); setError('')
    const res  = await fetch('/api/auth/register', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ name:form.name, email:form.email, password:form.password }) })
    const json = await res.json()
    if (json.error) { setError(json.error); setLoading(false); return }
    localStorage.setItem('cn_token', json.data.token)
    router.push('/lms/dashboard')
  }

  return (
    <div style={{
      fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
      minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center',
      justifyContent:'center', padding:'2rem 1rem',
      background:'linear-gradient(135deg,rgba(200,240,215,0.4) 0%,rgba(255,255,255,1) 40%,rgba(255,255,255,1) 100%)',
    }}>

      {/* Card */}
      <div style={{ background:'#fff', border:'1px solid #e5e7eb', borderRadius:'12px', padding:'2.5rem', width:'100%', maxWidth:'480px', boxShadow:'0 2px 16px rgba(0,0,0,0.06)' }}>

        {/* Icon + title */}
        <div style={{ textAlign:'center', marginBottom:'2rem' }}>
          <div style={{ width:'48px', height:'48px', background:'#e8f5ee', borderRadius:'10px', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 12px' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a6b3a" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
          </div>
          <Link href="/lms" style={{ textDecoration:'none' }}>
            <Image src="/images/logo.png" alt="Code Nation" width={130} height={30} style={{ height:'30px', width:'auto', display:'block', margin:'0 auto 8px' }} />
          </Link>
          <p style={{ fontSize:'14px', color:'#6b7280' }}>Start your professional coding journey today.</p>
        </div>

        {/* OAuth */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px', marginBottom:'1.5rem' }}>
          {[
            { label:'Google', icon:<svg width="15" height="15" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg> },
            { label:'GitHub',  icon:<svg width="15" height="15" viewBox="0 0 24 24" fill="#111827"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg> },
          ].map(btn=>(
            <button key={btn.label} className="cn-btn" style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding:'11px', border:'1px solid #e5e7eb', borderRadius:'6px', background:'#fff', fontSize:'13px', fontWeight:600, cursor:'pointer' }}
              onMouseOver={e=>(e.currentTarget as HTMLElement).style.borderColor='#1a6b3a'} onMouseOut={e=>(e.currentTarget as HTMLElement).style.borderColor='#e5e7eb'}>
              {btn.icon}{btn.label}
            </button>
          ))}
        </div>

        {/* Divider */}
        <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'1.5rem' }}>
          <div style={{ flex:1, height:'1px', background:'#e5e7eb' }} />
          <span style={{ fontSize:'11px', color:'#9ca3af', fontWeight:500, letterSpacing:'0.06em', textTransform:'uppercase' }}>OR USE EMAIL</span>
          <div style={{ flex:1, height:'1px', background:'#e5e7eb' }} />
        </div>

        {error && (
          <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:'6px', padding:'10px 14px', fontSize:'13px', color:'#dc2626', marginBottom:'1rem' }}>{error}</div>
        )}

        <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
          <div>
            <label style={{ fontSize:'13px', fontWeight:500, color:'#374151', display:'block', marginBottom:'6px' }}>Full Name</label>
            <input type="text" required placeholder="John Doe" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} style={inp}
              onFocus={e=>e.currentTarget.style.borderColor='#1a6b3a'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
          </div>
          <div>
            <label style={{ fontSize:'13px', fontWeight:500, color:'#374151', display:'block', marginBottom:'6px' }}>Email Address</label>
            <input type="email" required placeholder="name@company.com" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} style={inp}
              onFocus={e=>e.currentTarget.style.borderColor='#1a6b3a'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px' }}>
            <div>
              <label style={{ fontSize:'13px', fontWeight:500, color:'#374151', display:'block', marginBottom:'6px' }}>Password</label>
              <input type="password" required placeholder="••••••••" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} style={inp}
                onFocus={e=>e.currentTarget.style.borderColor='#1a6b3a'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
            </div>
            <div>
              <label style={{ fontSize:'13px', fontWeight:500, color:'#374151', display:'block', marginBottom:'6px' }}>Confirm</label>
              <input type="password" required placeholder="••••••••" value={form.confirm} onChange={e=>setForm(f=>({...f,confirm:e.target.value}))} style={inp}
                onFocus={e=>e.currentTarget.style.borderColor='#1a6b3a'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
            </div>
          </div>

          <label style={{ display:'flex', alignItems:'flex-start', gap:'10px', cursor:'pointer' }}>
            <input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)} style={{ marginTop:'2px', accentColor:'#1a6b3a', width:'15px', height:'15px', flexShrink:0 }} />
            <span style={{ fontSize:'13px', color:'#374151', lineHeight:1.5 }}>
              I agree to the{' '}<Link href="#" style={{ color:'#1a6b3a', fontWeight:600, textDecoration:'none' }}>Terms of Service</Link>{' '}and{' '}<Link href="#" style={{ color:'#1a6b3a', fontWeight:600, textDecoration:'none' }}>Privacy Policy</Link>.
            </span>
          </label>

          <button type="submit" className="cn-btn" disabled={loading}
            style={{ padding:'13px', background:'#1a6b3a', color:'#fff', fontSize:'14px', fontWeight:600, borderRadius:'6px', border:'none', cursor:loading?'not-allowed':'pointer', opacity:loading?0.8:1 }}
            onMouseOver={e=>!loading&&((e.currentTarget as HTMLElement).style.background='#155a30')} onMouseOut={e=>(e.currentTarget as HTMLElement).style.background='#1a6b3a'}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <div style={{ borderTop:'1px solid #f3f4f6', paddingTop:'1.25rem', marginTop:'1.25rem', textAlign:'center' }}>
          <span style={{ fontSize:'13px', color:'#6b7280' }}>Already have an account?{' '}</span>
          <Link href="/lms/auth/login" style={{ fontSize:'13px', fontWeight:700, color:'#1a6b3a', textDecoration:'none' }}>Sign in instead</Link>
        </div>
      </div>

      <p style={{ marginTop:'1.5rem', fontSize:'11px', color:'#9ca3af', textAlign:'center' }}>
        © 2024 CODE NATION. TECHNICAL PRECISION IN LEARNING.
      </p>
      <div style={{ display:'flex', gap:'1.5rem', marginTop:'6px' }}>
        {['Privacy Policy','Terms of Service','Contact Support','Security'].map(l=>(
          <Link key={l} href="#" style={{ fontSize:'11px', color:'#9ca3af', textDecoration:'none' }}>{l}</Link>
        ))}
      </div>
    </div>
  )
}

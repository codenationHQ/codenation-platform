'use client'
/**
 * apps/lms/app/programs/[slug]/checkout/page.tsx
 * FIXES APPLIED:
 * 1. Resolve slug → real programId before calling /api/payments/initialize
 * 2. Currency changed from $ to ₦ throughout
 * 3. Removed fake PAYPAL/STRIPE tabs — Paystack is the only provider
 * 4. Load program data (title, price) from API — no hardcoded values
 * 5. Show API error when payment init fails
 * 6. Redirect to login if no token found
 */
import { useState, useEffect } from 'react'
import Link          from 'next/link'
import Image         from 'next/image'
import { useRouter } from 'next/navigation'

const inp: React.CSSProperties = {
  width:'100%', padding:'13px 14px', border:'1px solid #e5e7eb',
  borderRadius:'6px', fontSize:'14px', color:'#111827', outline:'none',
  fontFamily:'inherit', boxSizing:'border-box', background:'#fff',
  transition:'border-color .15s',
}

interface ProgramData {
  id:          string
  title:       string
  price:       number | null
  currency:    string
  type:        string
  startDate:   string | null
  instructor:  string | null
  durationWeeks: number | null
}

export default function CheckoutPage({ params }: { params: { slug: string } }) {
  const router = useRouter()
  const [agreed,   setAgreed]   = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [fetching, setFetching] = useState(true)
  const [apiError, setApiError] = useState('')
  const [promo,    setPromo]    = useState('')
  const [program,  setProgram]  = useState<ProgramData | null>(null)

  // Load real program data from API
  useEffect(() => {
    fetch(`/api/programs/${params.slug}`)
      .then(r => r.json())
      .then(res => {
        if (res.data) {
          setProgram({
            id:           res.data.id,
            title:        res.data.title,
            price:        res.data.price ? Number(res.data.price) : null,
            currency:     res.data.currency ?? 'NGN',
            type:         res.data.type,
            startDate:    res.data.startDate,
            instructor:   res.data.instructor,
            durationWeeks: res.data.durationWeeks,
          })
        } else {
          setApiError('Program not found.')
        }
        setFetching(false)
      })
      .catch(() => { setApiError('Failed to load program details.'); setFetching(false) })
  }, [params.slug])

  async function handlePay(e: React.FormEvent) {
    e.preventDefault()
    if (!agreed || !program) return

    const token = localStorage.getItem('cn_token')
    if (!token) { router.push('/lms/auth/login'); return }

    setLoading(true)
    setApiError('')

    try {
      const res  = await fetch('/api/payments/initialize', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        // FIX: use the real UUID from the fetched program, NOT the URL slug
        body:    JSON.stringify({ programId: program.id }),
      })
      const json = await res.json()

      if (json.error) {
        setApiError(json.error)
        setLoading(false)
        return
      }

      if (json.data?.authorizationUrl) {
        // Redirect to Paystack hosted checkout
        window.location.href = json.data.authorizationUrl
      } else {
        setApiError('Could not initialize payment. Please try again.')
        setLoading(false)
      }
    } catch {
      setApiError('Network error. Please check your connection and try again.')
      setLoading(false)
    }
  }

  const price    = program?.price ?? 0
  const currency = program?.currency ?? 'NGN'
  const symbol   = currency === 'NGN' ? '₦' : '$'

  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#111827', minHeight:'100vh', background:'#fff' }}>

      {/* Navbar */}
      <header style={{ background:'#fff', borderBottom:'1px solid #e5e7eb', height:'56px', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 1.5rem', position:'sticky', top:0, zIndex:100 }}>
        <Link href="/lms">
          <Image src="/images/logo.png" alt="Code Nation" width={120} height={28} style={{ height:'28px', width:'auto' }} />
        </Link>
        <nav style={{ display:'flex', gap:'1.5rem' }}>
          {['Programs','Curriculum','Certifications'].map(l=>(
            <Link key={l} href={l === 'Programs' ? '/lms/programs' : '#'} style={{ fontSize:'14px', color:'#374151', textDecoration:'none', transition:'color .15s' }}
              onMouseOver={e=>e.currentTarget.style.color='#1a6b3a'} onMouseOut={e=>e.currentTarget.style.color='#374151'}>{l}</Link>
          ))}
        </nav>
        <div style={{ display:'flex', alignItems:'center', gap:'1rem' }}>
          <Link href="/lms/auth/login" style={{ padding:'8px 16px', background:'#1a6b3a', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'6px', textDecoration:'none' }}>
            Sign In
          </Link>
        </div>
      </header>

      {fetching ? (
        // Loading skeleton
        <div style={{ maxWidth:'1100px', margin:'0 auto', padding:'3rem 1.5rem' }}>
          {[240, 300].map((w,i) => (
            <div key={i} style={{ height:'200px', background:'#f3f4f6', borderRadius:'8px', marginBottom:'1rem', animation:'pulse 1.5s ease-in-out infinite' }} />
          ))}
          <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}`}</style>
        </div>
      ) : (
        <main style={{ maxWidth:'1100px', margin:'0 auto', padding:'3rem 1.5rem', display:'grid', gridTemplateColumns:'380px 1fr', gap:'2rem', alignItems:'start' }} className="checkout-grid">

          {/* ── ORDER SUMMARY ── */}
          <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1.5rem' }}>
            <h2 style={{ fontSize:'1.1rem', fontWeight:800, marginBottom:'1.25rem' }}>Order Summary</h2>

            {apiError && !loading && (
              <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:'6px', padding:'10px 12px', fontSize:'13px', color:'#dc2626', marginBottom:'1rem' }}>
                {apiError}
              </div>
            )}

            {/* Program info — from real API */}
            <div style={{ display:'flex', gap:'12px', marginBottom:'1.25rem' }}>
              <div style={{ width:'64px', height:'48px', borderRadius:'6px', background:'linear-gradient(135deg,#0a1f14,#1a3825)', flexShrink:0 }} />
              <div>
                <div style={{ fontSize:'10px', fontWeight:700, color:'#1a6b3a', letterSpacing:'0.06em', textTransform:'uppercase', marginBottom:'3px' }}>
                  {program?.type === 'PAID' ? 'PAID PROGRAM' : program?.type}
                </div>
                <div style={{ fontSize:'13.5px', fontWeight:700, lineHeight:1.3 }}>
                  {program?.title ?? 'Loading…'}
                </div>
                {program?.startDate && (
                  <div style={{ fontSize:'12px', color:'#9ca3af', marginTop:'2px' }}>
                    Cohort Starts {new Date(program.startDate).toLocaleDateString('en-NG', { month:'long', year:'numeric' })}
                  </div>
                )}
              </div>
            </div>

            {/* Pricing in NGN */}
            <div style={{ borderTop:'1px solid #f3f4f6', paddingTop:'1rem', marginBottom:'1rem' }}>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'13.5px', marginBottom:'6px' }}>
                <span>Tuition Fee</span>
                <span style={{ fontWeight:600 }}>{symbol}{price.toLocaleString()}</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'13.5px', marginBottom:'1rem' }}>
                <span style={{ color:'#1a6b3a', fontWeight:600 }}>Platform Discount</span>
                <span style={{ color:'#1a6b3a' }}>{symbol}0</span>
              </div>

              {/* Promo code */}
              <div style={{ marginBottom:'1rem' }}>
                <label style={{ fontSize:'10px', fontWeight:700, letterSpacing:'0.08em', color:'#6b7280', textTransform:'uppercase', display:'block', marginBottom:'6px' }}>PROMO CODE</label>
                <div style={{ display:'flex', gap:'8px' }}>
                  <input type="text" placeholder="Enter code" value={promo} onChange={e=>setPromo(e.target.value)}
                    style={{ ...inp, flex:1 }}
                    onFocus={e=>e.currentTarget.style.borderColor='#1a6b3a'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                  <button type="button" className="cn-btn" style={{ padding:'11px 16px', background:'#374151', color:'#fff', fontSize:'13px', fontWeight:700, borderRadius:'6px', border:'none', cursor:'pointer' }}
                    onMouseOver={e=>(e.currentTarget as HTMLElement).style.background='#1f2937'} onMouseOut={e=>(e.currentTarget as HTMLElement).style.background='#374151'}>
                    APPLY
                  </button>
                </div>
              </div>

              {/* Total in NGN */}
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'1.1rem', fontWeight:800, borderTop:'1px solid #f3f4f6', paddingTop:'1rem' }}>
                <span>Total</span>
                <span style={{ color:'#1a6b3a' }}>{symbol}{price.toLocaleString()}</span>
              </div>
            </div>

            {/* Trust badges */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px', marginTop:'1rem' }}>
              {[
                { icon:'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 3.138 3.138 3.42 3.42 0 0 0 .806 1.946 3.42 3.42 0 0 1 0 4.438 3.42 3.42 0 0 0-.806 1.946 3.42 3.42 0 0 1-3.138 3.138', label:'SSL ENCRYPTED' },
                { icon:'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0', label:'VERIFIED PROGRAM' },
                { icon:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10', label:'SECURE PAYMENT' },
                { icon:'M5 3l14 9-14 9V3z', label:'4.9/5 RATING' },
              ].map(b=>(
                <div key={b.label} style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1a6b3a" strokeWidth="2"><path d={b.icon}/></svg>
                  <span style={{ fontSize:'10px', fontWeight:700, color:'#6b7280', letterSpacing:'0.06em' }}>{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── PAYMENT FORM ── */}
          <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1.5rem' }}>
            <h2 style={{ fontSize:'1.1rem', fontWeight:800, marginBottom:'6px' }}>Payment</h2>
            <p style={{ fontSize:'13px', color:'#6b7280', marginBottom:'1.5rem' }}>
              Payments are securely processed via <strong style={{ color:'#0B6E4F' }}>Paystack</strong>.
              You'll be redirected to complete your payment after clicking "Complete Enrollment".
            </p>

            {/* Paystack branding strip */}
            <div style={{ background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:'6px', padding:'10px 14px', display:'flex', alignItems:'center', gap:'10px', marginBottom:'1.5rem' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a6b3a" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              <div>
                <div style={{ fontSize:'12px', fontWeight:700, color:'#166534' }}>Secured by Paystack</div>
                <div style={{ fontSize:'11px', color:'#4ade80' }}>Card, Bank Transfer, USSD, Mobile Money</div>
              </div>
            </div>

            <form onSubmit={handlePay} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
              {/* Program confirmation fields (display only, not sent separately — Paystack handles card) */}
              <div style={{ background:'#f9fafb', border:'1px solid #f3f4f6', borderRadius:'6px', padding:'1rem' }}>
                <div style={{ fontSize:'12px', color:'#6b7280', marginBottom:'8px' }}>You are enrolling in:</div>
                <div style={{ fontSize:'14px', fontWeight:700, color:'#111827', marginBottom:'4px' }}>{program?.title}</div>
                {program?.durationWeeks && (
                  <div style={{ fontSize:'12px', color:'#9ca3af' }}>{program.durationWeeks} weeks · {program?.instructor ?? 'Code Nation Team'}</div>
                )}
                <div style={{ fontSize:'16px', fontWeight:800, color:'#1a6b3a', marginTop:'8px' }}>
                  {symbol}{price.toLocaleString()} {currency}
                </div>
              </div>

              <label style={{ display:'flex', alignItems:'flex-start', gap:'10px', cursor:'pointer' }}>
                <input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)}
                  style={{ marginTop:'2px', accentColor:'#1a6b3a', width:'14px', height:'14px', flexShrink:0 }} />
                <span style={{ fontSize:'12px', color:'#6b7280', lineHeight:1.55 }}>
                  I agree to Code Nation's{' '}
                  <Link href="/terms" style={{ color:'#1a6b3a' }}>Terms of Service</Link>{' '}and{' '}
                  <Link href="/privacy" style={{ color:'#1a6b3a' }}>Privacy Policy</Link>.
                  I understand this is a one-time payment of{' '}
                  <strong>{symbol}{price.toLocaleString()}</strong> for this program.
                </span>
              </label>

              {apiError && (
                <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:'6px', padding:'10px 14px', fontSize:'13px', color:'#dc2626' }}>
                  {apiError}
                </div>
              )}

              <button type="submit" className="cn-btn" disabled={loading || !agreed || !program}
                style={{
                  padding:'16px', fontSize:'15px', fontWeight:700, borderRadius:'6px', border:'none',
                  cursor: agreed && program ? 'pointer' : 'not-allowed',
                  background: agreed && program ? '#1a6b3a' : '#9ca3af',
                  color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', marginTop:'4px',
                }}
                onMouseOver={e => agreed&&program&&((e.currentTarget as HTMLElement).style.background='#155a30')}
                onMouseOut={e  => (e.currentTarget as HTMLElement).style.background=(agreed&&program)?'#1a6b3a':'#9ca3af'}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                {loading ? 'Redirecting to Paystack…' : `Pay ${symbol}${price.toLocaleString()} & Enroll`}
              </button>

              <p style={{ textAlign:'center', fontSize:'11px', color:'#9ca3af' }}>
                You'll be redirected to Paystack's secure checkout. After payment, you'll be automatically enrolled.
              </p>
            </form>

            <div style={{ borderTop:'1px solid #f3f4f6', marginTop:'1.5rem', paddingTop:'1.5rem', textAlign:'center' }}>
              <p style={{ fontSize:'11px', fontWeight:700, color:'#9ca3af', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:'12px' }}>TRUSTED BY DEVELOPERS AT</p>
              <div style={{ display:'flex', gap:'1.5rem', justifyContent:'center' }}>
                {['NITDA','3MTT','ACCESS BANK'].map(l=>(
                  <span key={l} style={{ fontSize:'10px', fontWeight:700, color:'#d1d5db', letterSpacing:'0.06em' }}>{l}</span>
                ))}
              </div>
            </div>
          </div>

        </main>
      )}

      {/* Footer */}
      <footer style={{ background:'#fff', borderTop:'1px solid #e5e7eb', padding:'1.5rem', marginTop:'2rem' }}>
        <div style={{ maxWidth:'1100px', margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'1rem' }}>
          <div>
            <Link href="/lms"><Image src="/images/logo.png" alt="Code Nation" width={100} height={24} style={{ height:'24px', width:'auto' }} /></Link>
            <p style={{ fontSize:'11px', color:'#9ca3af', marginTop:'4px' }}>© 2024 CODE NATION. EMPOWERING THE NEXT GENERATION OF ENGINEERS.</p>
          </div>
          <div style={{ display:'flex', gap:'1.5rem' }}>
            {['Privacy Policy','Terms of Service','Contact Support','Security'].map(l=>(
              <Link key={l} href="#" style={{ fontSize:'11px', fontWeight:600, color:'#9ca3af', textDecoration:'none', textTransform:'uppercase', letterSpacing:'0.04em' }}>{l}</Link>
            ))}
          </div>
        </div>
      </footer>

      <style>{`.checkout-grid{grid-template-columns:380px 1fr}@media(max-width:900px){.checkout-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}

'use client'
// apps/lms/app/payments/callback/page.tsx
import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link  from 'next/link'

type Status = 'verifying' | 'success' | 'failed'

export default function PaymentCallbackPage() {
  const [status,  setStatus]  = useState<Status>('verifying')
  const [message, setMessage] = useState('')
  const router  = useRouter()
  const params  = useSearchParams()
  const ref     = params.get('reference') ?? params.get('trxref')

  useEffect(() => {
    if (!ref) { setStatus('failed'); setMessage('No payment reference found.'); return }
    const token = localStorage.getItem('cn_token') ?? ''
    fetch(`/api/payments/verify?reference=${ref}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(res => {
        if (res.error) { setStatus('failed'); setMessage(res.error) }
        else { setStatus('success'); setTimeout(() => router.push('/lms/dashboard'), 2500) }
      })
      .catch(() => { setStatus('failed'); setMessage('Could not verify payment. Please contact support.') })
  }, [ref, router])

  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', background:'#f8f9fa', fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', padding:'2rem' }}>
      <Link href="/lms" style={{ marginBottom:'2.5rem' }}>
        <Image src="/images/logo.png" alt="Code Nation" width={130} height={30} style={{ height:'30px', width:'auto' }} />
      </Link>
      <div style={{ background:'#fff', border:'1px solid #e5e7eb', borderRadius:'12px', padding:'2.5rem', maxWidth:'440px', width:'100%', textAlign:'center' }}>
        {status === 'verifying' && (
          <>
            <div style={{ width:'44px', height:'44px', borderRadius:'50%', border:'3px solid #e8f5ee', borderTopColor:'#1a6b3a', animation:'spin .7s linear infinite', margin:'0 auto 1rem' }} />
            <p style={{ fontSize:'15px', fontWeight:600, color:'#374151' }}>Verifying your payment…</p>
            <p style={{ fontSize:'13px', color:'#9ca3af', marginTop:'6px' }}>Please do not close this page.</p>
          </>
        )}
        {status === 'success' && (
          <>
            <div style={{ width:'56px', height:'56px', borderRadius:'50%', background:'#e8f5ee', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.25rem' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1a6b3a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h2 style={{ fontSize:'1.25rem', fontWeight:800, color:'#111827', marginBottom:'8px' }}>Payment successful!</h2>
            <p style={{ fontSize:'13px', color:'#6b7280', lineHeight:1.6 }}>You are now enrolled. Redirecting to your dashboard…</p>
          </>
        )}
        {status === 'failed' && (
          <>
            <div style={{ width:'56px', height:'56px', borderRadius:'50%', background:'#fee2e2', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.25rem' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </div>
            <h2 style={{ fontSize:'1.25rem', fontWeight:800, color:'#111827', marginBottom:'8px' }}>Payment failed</h2>
            <p style={{ fontSize:'13px', color:'#6b7280', lineHeight:1.6, marginBottom:'1.25rem' }}>{message}</p>
            <button onClick={() => router.back()} style={{ padding:'10px 22px', background:'#1a6b3a', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'6px', border:'none', cursor:'pointer' }}>
              Try Again
            </button>
          </>
        )}
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  )
}

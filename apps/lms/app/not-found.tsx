/**
 * apps/lms/app/not-found.tsx  AND  apps/web/app/not-found.tsx
 * FIXED: Previously missing — Next.js showed ugly default 404.
 * Place this file in BOTH apps/lms/app/ and apps/web/app/
 */
import Link  from 'next/link'
import Image from 'next/image'

export default function NotFound() {
  return (
    <div style={{
      fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: '#fff', color: '#111827', textAlign: 'center',
      padding: '2rem',
    }}>
      <Link href="/" style={{ display:'inline-block', marginBottom:'2.5rem' }}>
        <Image src="/images/logo.png" alt="Code Nation" width={140} height={32} style={{ height:'32px', width:'auto' }} />
      </Link>

      <div style={{ fontSize:'6rem', fontWeight:800, color:'#f3f4f6', lineHeight:1, marginBottom:'1rem', letterSpacing:'-0.05em' }}>
        404
      </div>

      <h1 style={{ fontSize:'1.5rem', fontWeight:800, color:'#111827', marginBottom:'0.75rem', letterSpacing:'-0.02em' }}>
        Page not found
      </h1>
      <p style={{ fontSize:'14px', color:'#6b7280', maxWidth:'380px', lineHeight:1.65, marginBottom:'2rem' }}>
        The page you're looking for doesn't exist or has been moved.
      </p>

      <div style={{ display:'flex', gap:'12px', flexWrap:'wrap', justifyContent:'center' }}>
        <Link href="/" style={{ padding:'11px 22px', background:'#1d7a3e', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'4px', textDecoration:'none' }}>
          Go Home
        </Link>
        <Link href="/lms/programs" style={{ padding:'11px 22px', background:'#fff', color:'#0a0a0a', fontSize:'13px', fontWeight:600, borderRadius:'4px', border:'1px solid #e5e7eb', textDecoration:'none' }}>
          Browse Programs
        </Link>
      </div>
    </div>
  )
}

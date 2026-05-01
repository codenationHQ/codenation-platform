'use client'
/**
 * apps/lms/app/dashboard/courses/page.tsx
 * FIXED: Was linked in sidebar but didn't exist (404).
 * Shows enrolled courses with real data from /api/dashboard.
 */
import { useEffect, useState } from 'react'
import { LmsNavbar }           from '@codenation/ui/lms'
import Link                    from 'next/link'
import Image                   from 'next/image'

interface Enrollment {
  id: string; progress: number; status: string; enrolledAt: string
  program?: { title: string; slug: string; type: string; coverImageUrl: string | null }
}

export default function CoursesPage() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [loading,     setLoading]     = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('cn_token') ?? ''
    fetch('/api/dashboard', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(res => { setEnrollments(res.data?.enrollments ?? []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const gradients: Record<string,string> = {
    SPONSORED: 'linear-gradient(135deg,#0a1f14,#1a3825)',
    PAID:      'linear-gradient(135deg,#0a1a2e,#1a3a5a)',
    CORPORATE: 'linear-gradient(135deg,#1a1a0a,#3a3a1a)',
  }

  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#111827' }}>
      <LmsNavbar activePath="/lms/dashboard" />
      <div style={{ paddingTop:'56px', maxWidth:'1100px', margin:'0 auto', padding:'56px 1.5rem 3rem' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'2rem', paddingTop:'2rem' }}>
          <div>
            <Link href="/lms/dashboard" style={{ fontSize:'13px', color:'#6b7280', textDecoration:'none', display:'flex', alignItems:'center', gap:'4px', marginBottom:'6px' }}>
              ← Back to Dashboard
            </Link>
            <h1 style={{ fontSize:'1.6rem', fontWeight:800, letterSpacing:'-0.02em' }}>My Courses</h1>
          </div>
          <Link href="/lms/programs" style={{ padding:'10px 20px', background:'#1a6b3a', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'6px', textDecoration:'none' }}>
            Browse Programs
          </Link>
        </div>

        {loading ? (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.25rem' }}>
            {[0,1,2].map(i=>(
              <div key={i} style={{ border:'1px solid #e5e7eb', borderRadius:'8px', overflow:'hidden' }}>
                <div style={{ height:'140px', background:'#f3f4f6', animation:'pulse 1.5s ease-in-out infinite' }} />
                <div style={{ padding:'1rem' }}><div style={{ height:'12px', background:'#f3f4f6', borderRadius:'4px', marginBottom:'8px', animation:'pulse 1.5s ease-in-out infinite' }} /></div>
              </div>
            ))}
            <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}`}</style>
          </div>
        ) : enrollments.length === 0 ? (
          <div style={{ textAlign:'center', padding:'4rem 0', border:'1px dashed #e5e7eb', borderRadius:'8px' }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="1.5" style={{ margin:'0 auto 12px' }}><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
            <p style={{ fontSize:'15px', fontWeight:600, color:'#374151', marginBottom:'6px' }}>No courses yet</p>
            <p style={{ fontSize:'13px', color:'#9ca3af', marginBottom:'1.25rem' }}>Browse our programs and enroll or apply for a scholarship.</p>
            <Link href="/lms/programs" style={{ display:'inline-block', padding:'10px 22px', background:'#1a6b3a', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'6px', textDecoration:'none' }}>
              Browse Programs
            </Link>
          </div>
        ) : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.25rem' }} className="courses-grid">
            {enrollments.map(enr => (
              <div key={enr.id} className="cn-card" style={{ border:'1px solid #e5e7eb', borderRadius:'8px', overflow:'hidden' }}>
                <div style={{ height:'140px', background: gradients[enr.program?.type ?? 'PAID'] }} />
                <div style={{ padding:'1.25rem' }}>
                  <span style={{ fontSize:'10px', fontWeight:700, background: enr.status === 'COMPLETED' ? '#dcfce7' : '#e8f5ee', color: enr.status === 'COMPLETED' ? '#166534' : '#1a6b3a', padding:'2px 8px', borderRadius:'3px', letterSpacing:'0.04em', textTransform:'uppercase' as const }}>
                    {enr.status}
                  </span>
                  <h3 style={{ fontSize:'14px', fontWeight:700, marginTop:'8px', marginBottom:'12px', lineHeight:1.3 }}>{enr.program?.title ?? 'Program'}</h3>
                  <div style={{ display:'flex', justifyContent:'space-between', fontSize:'11px', color:'#9ca3af', marginBottom:'6px' }}>
                    <span>Progress</span><span style={{ fontWeight:600, color:'#374151' }}>{enr.progress}%</span>
                  </div>
                  <div style={{ height:'4px', background:'#f3f4f6', borderRadius:'99px', marginBottom:'12px' }}>
                    <div style={{ height:'100%', width:`${enr.progress}%`, background:'#1a6b3a', borderRadius:'99px', transition:'width .5s ease' }} />
                  </div>
                  {enr.program?.slug && (
                    <Link href={`/lms/programs/${enr.program.slug}`} style={{ fontSize:'12.5px', fontWeight:600, color:'#1a6b3a', textDecoration:'none' }}>
                      Continue Learning →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <style>{`.courses-grid{grid-template-columns:repeat(3,1fr)}@media(max-width:900px){.courses-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}

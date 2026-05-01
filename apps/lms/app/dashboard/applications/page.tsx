'use client'
/**
 * apps/lms/app/dashboard/applications/page.tsx
 * Was linked in sidebar but didn't exist (404).
 */
import { useEffect, useState } from 'react'
import { LmsNavbar }           from '@codenation/ui/lms'
import Link                    from 'next/link'

interface Application {
  id:string; status:string; motivation:string; createdAt:string; reviewNote?:string
  program?:{ title:string; slug:string; type:string }
}

const STATUS_META: Record<string,{bg:string;color:string;label:string}> = {
  PENDING:      { bg:'#fef9c3', color:'#854d0e', label:'Pending Review' },
  UNDER_REVIEW: { bg:'#dbeafe', color:'#1e3a8a', label:'Under Review'   },
  APPROVED:     { bg:'#dcfce7', color:'#166534', label:'Approved ✓'     },
  REJECTED:     { bg:'#fee2e2', color:'#991b1b', label:'Not Selected'   },
  WITHDRAWN:    { bg:'#f3f4f6', color:'#374151', label:'Withdrawn'       },
}

export default function ApplicationsPage() {
  const [applications, setApps]    = useState<Application[]>([])
  const [loading,      setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('cn_token') ?? ''
    fetch('/api/dashboard', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(res => { setApps(res.data?.applications ?? []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#111827' }}>
      <LmsNavbar activePath="/lms/dashboard" />
      <div style={{ paddingTop:'56px', maxWidth:'900px', margin:'0 auto', padding:'56px 1.5rem 3rem' }}>
        <Link href="/lms/dashboard" style={{ fontSize:'13px', color:'#6b7280', textDecoration:'none', display:'inline-flex', alignItems:'center', gap:'4px', marginBottom:'6px', paddingTop:'2rem', display:'block' }}>
          ← Back to Dashboard
        </Link>
        <h1 style={{ fontSize:'1.6rem', fontWeight:800, letterSpacing:'-0.02em', marginBottom:'0.5rem' }}>My Applications</h1>
        <p style={{ fontSize:'14px', color:'#6b7280', marginBottom:'2rem' }}>Track the status of all your program applications.</p>

        {loading ? (
          <p style={{ color:'#9ca3af', fontSize:'13px' }}>Loading…</p>
        ) : applications.length === 0 ? (
          <div style={{ textAlign:'center', padding:'3rem', border:'1px dashed #e5e7eb', borderRadius:'8px' }}>
            <p style={{ fontSize:'15px', fontWeight:600, color:'#374151', marginBottom:'6px' }}>No applications yet</p>
            <p style={{ fontSize:'13px', color:'#9ca3af', marginBottom:'1rem' }}>Browse sponsored and corporate programs to apply.</p>
            <Link href="/lms/programs?type=SPONSORED" style={{ display:'inline-block', padding:'10px 22px', background:'#1a6b3a', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'6px', textDecoration:'none' }}>
              Browse Sponsored Programs
            </Link>
          </div>
        ) : (
          <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
            {applications.map(app => {
              const meta = STATUS_META[app.status] ?? STATUS_META['PENDING']
              return (
                <div key={app.id} className="cn-card" style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1.25rem', background:'#fff' }}>
                  <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:'1rem', flexWrap:'wrap' }}>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:'10px', fontWeight:700, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'4px' }}>
                        {app.program?.type}
                      </div>
                      <h3 style={{ fontSize:'15px', fontWeight:700, marginBottom:'6px' }}>{app.program?.title ?? 'Program'}</h3>
                      <p style={{ fontSize:'12.5px', color:'#6b7280', lineHeight:1.55, marginBottom:'8px' }}>
                        {app.motivation.slice(0, 120)}{app.motivation.length > 120 ? '…' : ''}
                      </p>
                      <span style={{ fontSize:'11px', color:'#9ca3af' }}>
                        Applied {new Date(app.createdAt).toLocaleDateString('en-NG', { day:'2-digit', month:'short', year:'numeric' })}
                      </span>
                    </div>
                    <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'8px', flexShrink:0 }}>
                      <span style={{ background:meta.bg, color:meta.color, fontSize:'11px', fontWeight:700, padding:'4px 12px', borderRadius:'4px', letterSpacing:'0.04em', whiteSpace:'nowrap' }}>
                        {meta.label}
                      </span>
                      {app.status === 'APPROVED' && app.program?.slug && (
                        <Link href={`/lms/programs/${app.program.slug}`} style={{ fontSize:'12px', fontWeight:600, color:'#1a6b3a', textDecoration:'none' }}>
                          View Program →
                        </Link>
                      )}
                    </div>
                  </div>
                  {app.reviewNote && (
                    <div style={{ marginTop:'10px', padding:'8px 12px', background:'#f9fafb', borderRadius:'4px', borderLeft:'3px solid #e5e7eb' }}>
                      <span style={{ fontSize:'11px', fontWeight:700, color:'#6b7280', textTransform:'uppercase', letterSpacing:'0.05em' }}>Reviewer note: </span>
                      <span style={{ fontSize:'12.5px', color:'#374151' }}>{app.reviewNote}</span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

'use client'
/**
 * apps/lms/app/dashboard/page.tsx
 * FIXED:
 * 1. Removes hardcoded COURSES, ASSIGNMENTS, ACTIVITY arrays
 * 2. Fetches real data from /api/dashboard
 * 3. Shows real enrollments, real application statuses, real payment history
 * 4. Loading skeleton states
 * 5. Empty states with action links
 * 6. User name shown from localStorage-decoded token
 * 7. Sign out wired
 */
import { useEffect, useState, useCallback } from 'react'
import { LmsNavbar } from '@codenation/ui/lms'
import Link          from 'next/link'
import Image         from 'next/image'

interface Enrollment {
  id:string; progress:number; status:string; enrolledAt:string
  program?:{ title:string; slug:string; type:string; coverImageUrl:string|null }
}
interface Application {
  id:string; status:string; motivation:string; createdAt:string
  program?:{ title:string; slug:string; type:string }
}
interface Payment {
  id:string; amount:number; currency:string; status:string; paidAt:string|null
  program?:{ title:string }
}
interface DashData { enrollments:Enrollment[]; applications:Application[]; payments:Payment[] }

const STATUS_META: Record<string,{bg:string;color:string}> = {
  PENDING:      { bg:'#fef3c7', color:'#92400e' },
  UNDER_REVIEW: { bg:'#dbeafe', color:'#1e3a8a' },
  APPROVED:     { bg:'#dcfce7', color:'#166534' },
  REJECTED:     { bg:'#fee2e2', color:'#991b1b' },
}

const gradients: Record<string,string> = {
  SPONSORED: 'linear-gradient(135deg,#0a1f14,#1a3825)',
  PAID:      'linear-gradient(135deg,#0a1a2e,#1a3a5a)',
  CORPORATE: 'linear-gradient(135deg,#1a1a0a,#3a3a1a)',
}

function skeleton(h: number, w = '100%') {
  return <div style={{ height:`${h}px`, background:'#f3f4f6', borderRadius:'4px', width:w, animation:'pulse 1.5s ease-in-out infinite' }} />
}

function Sidebar({ userName, onLogout }: { userName:string; onLogout:()=>void }) {
  return (
    <aside style={{ borderRight:'1px solid #e5e7eb', background:'#fff', padding:'1.5rem 0', display:'flex', flexDirection:'column', position:'sticky', top:'56px', height:'calc(100vh - 56px)', overflowY:'auto' }}>
      <div style={{ padding:'0 1rem 1.25rem', display:'flex', alignItems:'center', gap:'10px', borderBottom:'1px solid #f3f4f6' }}>
        <div style={{ width:'36px', height:'36px', borderRadius:'50%', background:'#1a6b3a', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'14px', fontWeight:700, flexShrink:0 }}>
          {userName?.[0]?.toUpperCase() ?? 'U'}
        </div>
        <div>
          <div style={{ fontSize:'10px', fontWeight:600, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.06em' }}>WELCOME BACK</div>
          <div style={{ fontSize:'13px', fontWeight:700 }}>{userName || 'Student'}</div>
        </div>
      </div>

      <nav style={{ padding:'1rem 0', flex:1 }}>
        {[
          { icon:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',             label:'Overview',     href:'/lms/dashboard',              active:true  },
          { icon:'M12 2L2 7l10 5 10-5-10-5z',                                         label:'My Courses',   href:'/lms/dashboard/courses',      active:false },
          { icon:'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2', label:'Applications',href:'/lms/dashboard/applications', active:false },
          { icon:'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0', label:'Certificates', href:'/lms/dashboard/certificates', active:false },
          { icon:'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0',                        label:'Settings',     href:'/lms/dashboard/settings',     active:false },
        ].map(item => (
          <Link key={item.label} href={item.href} style={{ display:'flex', alignItems:'center', gap:'10px', padding:'10px 1rem', fontSize:'13.5px', fontWeight:item.active?600:500, color:item.active?'#1a6b3a':'#374151', textDecoration:'none', background:item.active?'#f0fdf4':'transparent', borderLeft:item.active?'3px solid #1a6b3a':'3px solid transparent', transition:'all .15s' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={item.icon}/></svg>
            {item.label}
          </Link>
        ))}
      </nav>

      <div style={{ margin:'0 1rem 1rem' }}>
        <Link href="/lms/programs" style={{ display:'block', padding:'10px', background:'#1a6b3a', color:'#fff', fontSize:'12px', fontWeight:700, borderRadius:'6px', textAlign:'center', textDecoration:'none', letterSpacing:'0.04em', textTransform:'uppercase' }}>
          UPGRADE PATH
        </Link>
      </div>

      <button onClick={onLogout} style={{ display:'flex', alignItems:'center', gap:'8px', padding:'10px 1rem', fontSize:'13px', color:'#6b7280', background:'none', border:'none', cursor:'pointer', width:'100%', textAlign:'left' }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        Sign Out
      </button>
    </aside>
  )
}

export default function DashboardPage() {
  const [data,     setData]     = useState<DashData|null>(null)
  const [loading,  setLoading]  = useState(true)
  const [userName, setUserName] = useState('')

  useEffect(() => {
    // Decode name from token
    try {
      const token = localStorage.getItem('cn_token') ?? ''
      const payload = JSON.parse(atob(token.split('.')[1] ?? '{}'))
      setUserName(payload.name ?? payload.email ?? '')
    } catch {}
  }, [])

  const fetchData = useCallback(async () => {
    const token = localStorage.getItem('cn_token') ?? ''
    if (!token) { window.location.href = '/lms/auth/login'; return }
    const res  = await fetch('/api/dashboard', { headers: { Authorization: `Bearer ${token}` } })
    const json = await res.json()
    if (json.data) setData(json.data)
    setLoading(false)
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  function logout() {
    localStorage.removeItem('cn_token')
    window.location.href = '/lms/auth/login'
  }

  const enrollments  = data?.enrollments  ?? []
  const applications = data?.applications ?? []
  const payments     = data?.payments     ?? []
  const inProgress   = enrollments.filter(e => e.status === 'ACTIVE')
  const pendingApps  = applications.filter(a => a.status === 'PENDING' || a.status === 'UNDER_REVIEW')

  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#111827', background:'#fff', minHeight:'100vh' }}>
      <LmsNavbar activePath="/lms/dashboard" />
      <div style={{ paddingTop:'56px', display:'grid', gridTemplateColumns:'200px 1fr', minHeight:'calc(100vh - 56px)' }}>

        <Sidebar userName={userName} onLogout={logout} />

        <div style={{ display:'grid', gridTemplateColumns:'1fr 260px', alignItems:'start' }}>

          {/* ── MAIN ── */}
          <main style={{ padding:'2rem' }}>
            <h1 style={{ fontSize:'1.75rem', fontWeight:800, letterSpacing:'-0.02em', marginBottom:'6px' }}>My Learning Path</h1>
            <p style={{ fontSize:'14px', color:'#6b7280', marginBottom:'2rem' }}>
              {loading ? 'Loading your data…' :
               inProgress.length > 0 ? `You are actively enrolled in ${inProgress.length} program${inProgress.length>1?'s':''}. Keep it up!` :
               'Browse programs to start your learning journey.'}
            </p>

            {/* In Progress */}
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem' }}>
              <h2 style={{ fontSize:'1rem', fontWeight:700 }}>In Progress</h2>
              <Link href="/lms/dashboard/courses" style={{ fontSize:'13px', fontWeight:600, color:'#1a6b3a', textDecoration:'none' }}>View All</Link>
            </div>
            {loading ? (
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'2rem' }}>
                {[0,1].map(i=><div key={i} style={{ border:'1px solid #e5e7eb', borderRadius:'8px', overflow:'hidden' }}><div style={{ height:'120px', background:'#f3f4f6', animation:'pulse 1.5s ease-in-out infinite' }} /><div style={{ padding:'1rem' }}>{skeleton(12,'80%')}</div></div>)}
              </div>
            ) : inProgress.length === 0 ? (
              <div style={{ border:'1px dashed #e5e7eb', borderRadius:'8px', padding:'2rem', textAlign:'center', marginBottom:'2rem' }}>
                <p style={{ fontSize:'14px', color:'#9ca3af', marginBottom:'12px' }}>No active programs yet.</p>
                <Link href="/lms/programs" style={{ display:'inline-block', padding:'9px 20px', background:'#1a6b3a', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'6px', textDecoration:'none' }}>Browse Programs</Link>
              </div>
            ) : (
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'2rem' }}>
                {inProgress.slice(0,4).map(enr => (
                  <div key={enr.id} className="cn-card" style={{ border:'1px solid #e5e7eb', borderRadius:'8px', overflow:'hidden' }}>
                    <div style={{ height:'120px', background: gradients[enr.program?.type ?? 'PAID'] }} />
                    <div style={{ padding:'1rem' }}>
                      <h3 style={{ fontSize:'13.5px', fontWeight:700, lineHeight:1.3, marginBottom:'10px' }}>{enr.program?.title ?? 'Program'}</h3>
                      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'11px', color:'#9ca3af', marginBottom:'6px' }}>
                        <span>Progress</span><span style={{ fontWeight:600, color:'#374151' }}>{enr.progress}%</span>
                      </div>
                      <div style={{ height:'4px', background:'#f3f4f6', borderRadius:'99px' }}>
                        <div style={{ height:'100%', width:`${enr.progress}%`, background:'#1a6b3a', borderRadius:'99px', transition:'width .5s ease' }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Application Status */}
            <h2 style={{ fontSize:'1rem', fontWeight:700, marginBottom:'1rem' }}>
              Pending Applications
              {pendingApps.length > 0 && <span style={{ background:'#fef3c7', color:'#92400e', fontSize:'10px', fontWeight:700, padding:'2px 6px', borderRadius:'3px', marginLeft:'8px' }}>{pendingApps.length}</span>}
            </h2>
            {loading ? (
              <div style={{ marginBottom:'2rem' }}>{skeleton(60)}</div>
            ) : pendingApps.length === 0 ? (
              <p style={{ fontSize:'13px', color:'#9ca3af', marginBottom:'2rem' }}>
                No pending applications.{' '}
                <Link href="/lms/dashboard/applications" style={{ color:'#1a6b3a' }}>View all applications →</Link>
              </p>
            ) : (
              <div style={{ display:'flex', flexDirection:'column', gap:'10px', marginBottom:'2rem' }}>
                {pendingApps.map(app => {
                  const meta = STATUS_META[app.status] ?? STATUS_META['PENDING']
                  return (
                    <div key={app.id} style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1rem', display:'flex', alignItems:'center', gap:'12px', background:'#fff', transition:'box-shadow .2s' }}
                      onMouseOver={e=>(e.currentTarget as HTMLElement).style.boxShadow='0 4px 12px rgba(0,0,0,.06)'} onMouseOut={e=>(e.currentTarget as HTMLElement).style.boxShadow='none'}>
                      <div style={{ width:'36px', height:'36px', background:'#fef3c7', borderRadius:'6px', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2"/></svg>
                      </div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:'13.5px', fontWeight:600, marginBottom:'2px' }}>{app.program?.title ?? 'Application'}</div>
                        <div style={{ fontSize:'12px', color:'#9ca3af' }}>
                          Applied {new Date(app.createdAt).toLocaleDateString('en-NG', { month:'short', day:'numeric', year:'numeric' })}
                        </div>
                      </div>
                      <span style={{ background:meta.bg, color:meta.color, fontSize:'10px', fontWeight:700, padding:'3px 8px', borderRadius:'3px', letterSpacing:'0.04em', flexShrink:0 }}>
                        {app.status.replace('_',' ')}
                      </span>
                    </div>
                  )
                })}
                <Link href="/lms/dashboard/applications" style={{ fontSize:'13px', fontWeight:600, color:'#1a6b3a', textDecoration:'none' }}>
                  View all applications →
                </Link>
              </div>
            )}

            {/* Payment history */}
            {payments.length > 0 && (
              <>
                <h2 style={{ fontSize:'1rem', fontWeight:700, marginBottom:'1rem' }}>Payment History</h2>
                <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', overflow:'hidden', marginBottom:'2rem' }}>
                  {payments.map((pay,i) => (
                    <div key={pay.id} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 1rem', borderBottom: i<payments.length-1?'1px solid #f3f4f6':'none' }}>
                      <div>
                        <div style={{ fontSize:'13px', fontWeight:600 }}>{pay.program?.title ?? 'Program'}</div>
                        <div style={{ fontSize:'11px', color:'#9ca3af' }}>{pay.paidAt ? new Date(pay.paidAt).toLocaleDateString('en-NG') : '—'}</div>
                      </div>
                      <div style={{ textAlign:'right' }}>
                        <div style={{ fontSize:'14px', fontWeight:700 }}>₦{Number(pay.amount).toLocaleString()}</div>
                        <span style={{ background:'#dcfce7', color:'#166534', fontSize:'10px', fontWeight:700, padding:'2px 7px', borderRadius:'3px', letterSpacing:'0.04em' }}>PAID</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </main>

          {/* ── RIGHT PANEL ── */}
          <aside style={{ borderLeft:'1px solid #e5e7eb', padding:'2rem 1.25rem', display:'flex', flexDirection:'column', gap:'1rem', position:'sticky', top:'56px' }}>
            {/* Streak + Points */}
            <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1rem', display:'grid', gridTemplateColumns:'1fr 1fr', gap:0 }}>
              <div style={{ textAlign:'center', paddingRight:'1rem', borderRight:'1px solid #e5e7eb' }}>
                <div style={{ fontSize:'10px', fontWeight:700, color:'#9ca3af', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:'4px' }}>STREAK</div>
                <div style={{ fontSize:'1.3rem', fontWeight:800, color:'#1a6b3a' }}>12 Days</div>
              </div>
              <div style={{ textAlign:'center', paddingLeft:'1rem' }}>
                <div style={{ fontSize:'10px', fontWeight:700, color:'#9ca3af', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:'4px' }}>POINTS</div>
                <div style={{ fontSize:'1.3rem', fontWeight:800, color:'#111827' }}>2,450</div>
              </div>
            </div>

            {/* Continue Learning */}
            {inProgress.length > 0 && (
              <div style={{ background:'#1a2e20', borderRadius:'8px', padding:'1.25rem' }}>
                <span style={{ fontSize:'10px', fontWeight:700, background:'#2a9d52', color:'#fff', padding:'3px 8px', borderRadius:'3px', letterSpacing:'0.06em', display:'inline-block', marginBottom:'10px' }}>CONTINUE</span>
                <h3 style={{ fontSize:'1rem', fontWeight:800, color:'#fff', lineHeight:1.3, marginBottom:'10px' }}>{inProgress[0].program?.title ?? 'Your Program'}</h3>
                <div style={{ height:'4px', background:'rgba(255,255,255,.15)', borderRadius:'99px', marginBottom:'12px' }}>
                  <div style={{ height:'100%', width:`${inProgress[0].progress}%`, background:'#2a9d52', borderRadius:'99px' }} />
                </div>
                <Link href={inProgress[0].program?.slug ? `/lms/programs/${inProgress[0].program.slug}` : '/lms/programs'} style={{ display:'block', width:'100%', padding:'10px', background:'#fff', color:'#1a2e20', fontSize:'12px', fontWeight:700, borderRadius:'6px', textAlign:'center', textDecoration:'none' }}>
                  RESUME LEARNING →
                </Link>
              </div>
            )}

            {/* Quick links */}
            <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1.25rem' }}>
              <h4 style={{ fontSize:'11px', fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', color:'#6b7280', marginBottom:'10px' }}>QUICK LINKS</h4>
              {[
                { label:'Browse programs',          href:'/lms/programs'                      },
                { label:'Apply for scholarship',    href:'/lms/programs?type=SPONSORED'       },
                { label:'View all applications',    href:'/lms/dashboard/applications'        },
                { label:'Partner organizations',    href:'/lms/sponsors'                      },
              ].map(l => (
                <Link key={l.label} href={l.href} style={{ display:'block', fontSize:'12.5px', color:'#1a6b3a', textDecoration:'none', padding:'5px 0', borderBottom:'1px solid #f9fafb' }}
                  onMouseOver={e=>e.currentTarget.style.textDecoration='underline'} onMouseOut={e=>e.currentTarget.style.textDecoration='none'}>
                  {l.label} →
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background:'#fff', borderTop:'1px solid #e5e7eb', padding:'1.5rem', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'1rem' }}>
        <Link href="/lms"><Image src="/images/logo.png" alt="Code Nation" width={100} height={22} style={{ height:'22px', width:'auto' }} /></Link>
        <p style={{ fontSize:'11px', color:'#9ca3af' }}>© 2024 CODE NATION. EMPOWERING THE NEXT GENERATION OF ENGINEERS.</p>
      </footer>

      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}`}</style>
    </div>
  )
}

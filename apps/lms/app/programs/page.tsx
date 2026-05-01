'use client'
/**
 * apps/lms/app/programs/page.tsx — WIRED
 *
 * Integration changes from Phase 5 mock:
 * - Fetches real programs from /api/programs with filters
 * - Debounced search
 * - Pagination from API meta
 * - Loading skeleton
 * - Empty state
 */
import { useEffect, useState, useCallback } from 'react'
import { LmsNavbar }  from '@codenation/ui/lms'
import { LmsFooter }  from '@codenation/ui/lms'
import { Reveal }     from '@codenation/ui'
import { programsApi, Program } from '@codenation/lib/api-client'
import Link           from 'next/link'

const typeColor = (t: string) => {
  if (t === 'SPONSORED') return { bg:'#dcfce7', color:'#166534' }
  if (t === 'PAID')      return { bg:'#dbeafe', color:'#1e40af' }
  return                        { bg:'#f3f4f6', color:'#374151' }
}

function ProgramSkeleton() {
  return (
    <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', overflow:'hidden' }}>
      <div style={{ height:'180px', background:'#f3f4f6', animation:'pulse 1.5s ease-in-out infinite' }} />
      <div style={{ padding:'1.25rem' }}>
        {[80,60,100,40].map((w,i)=>(
          <div key={i} style={{ height:'12px', background:'#f3f4f6', borderRadius:'4px', width:`${w}%`, marginBottom:'10px', animation:'pulse 1.5s ease-in-out infinite' }} />
        ))}
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}`}</style>
    </div>
  )
}

export default function ProgramsPage() {
  const [programs,  setPrograms]  = useState<Program[]>([])
  const [loading,   setLoading]   = useState(true)
  const [error,     setError]     = useState('')
  const [search,    setSearch]    = useState('')
  const [type,      setType]      = useState('')
  const [page,      setPage]      = useState(1)
  const [totalPages,setTotalPages]= useState(1)

  // Checkbox filter state
  const [accessType, setAccess]   = useState<string[]>([])
  const [difficulty, setDiff]     = useState<string[]>([])

  const fetchPrograms = useCallback(async () => {
    setLoading(true); setError('')
    const res = await programsApi.list({ type: type || undefined, q: search || undefined, page })
    if (res.error) { setError(res.error); setLoading(false); return }
    setPrograms(res.data ?? [])
    if (res.meta) setTotalPages(res.meta.pages)
    setLoading(false)
  }, [type, search, page])

  // Debounce search
  useEffect(() => {
    const t = setTimeout(fetchPrograms, 350)
    return () => clearTimeout(t)
  }, [fetchPrograms])

  function toggleAccess(val: string) {
    setAccess(prev => prev.includes(val) ? prev.filter(v=>v!==val) : [...prev, val])
    // Map to type filter
    const map: Record<string,string> = { 'Sponsored (Free)':'SPONSORED', 'Paid Tracks':'PAID', 'Corporate Fellows':'CORPORATE' }
    setType(map[val] ?? '')
    setPage(1)
  }

  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#111827' }}>
      <LmsNavbar activePath="/lms/programs" />
      <main style={{ paddingTop:'56px' }}>

        {/* Header */}
        <div style={{ padding:'3rem 1.5rem 2rem', maxWidth:'1280px', margin:'0 auto' }}>
          <Reveal>
            <h1 style={{ fontSize:'clamp(1.75rem,3vw,2.5rem)', fontWeight:800, letterSpacing:'-0.025em', marginBottom:'10px' }}>Professional Learning Programs</h1>
            <p style={{ fontSize:'14px', color:'#6b7280', maxWidth:'520px', lineHeight:1.65, marginBottom:'1.25rem' }}>High-impact engineering tracks designed to bridge the gap between education and industry.</p>
            <div style={{ display:'flex', gap:'1.5rem', fontSize:'13px', color:'#374151' }}>
              <span style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a6b3a" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="9 12 12 15 16 9"/></svg>
                {loading ? '…' : `${programs.length} Active Tracks`}
              </span>
            </div>
          </Reveal>
        </div>

        <div style={{ maxWidth:'1280px', margin:'0 auto', padding:'0 1.5rem 4rem', display:'grid', gridTemplateColumns:'200px 1fr', gap:'2rem', alignItems:'start' }} className="lms-prog-layout">

          {/* Sidebar */}
          <aside>
            <Reveal direction="left">
              <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1.25rem', background:'#fff', marginBottom:'1rem' }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'1.25rem' }}>
                  <h3 style={{ fontSize:'15px', fontWeight:700 }}>Filters</h3>
                  {(accessType.length > 0 || difficulty.length > 0) && (
                    <button onClick={()=>{setAccess([]);setDiff([]);setType('');setPage(1)}}
                      style={{ fontSize:'11px', color:'#1a6b3a', fontWeight:600, background:'none', border:'none', cursor:'pointer' }}>
                      Clear all
                    </button>
                  )}
                </div>

                <div style={{ marginBottom:'1.25rem' }}>
                  <h4 style={{ fontSize:'11px', fontWeight:700, letterSpacing:'0.06em', color:'#6b7280', textTransform:'uppercase', marginBottom:'10px' }}>ACCESS TYPE</h4>
                  {['Sponsored (Free)','Paid Tracks','Corporate Fellows'].map(opt=>(
                    <label key={opt} style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'#374151', padding:'4px 0', cursor:'pointer' }}>
                      <input type="checkbox" checked={accessType.includes(opt)} onChange={()=>toggleAccess(opt)} />
                      {opt}
                    </label>
                  ))}
                </div>

                <div style={{ borderTop:'1px solid #f3f4f6', paddingTop:'1rem', marginBottom:'1.25rem' }}>
                  <h4 style={{ fontSize:'11px', fontWeight:700, letterSpacing:'0.06em', color:'#6b7280', textTransform:'uppercase', marginBottom:'10px' }}>CATEGORY</h4>
                  {['Full Stack','Data Science','DevOps & Cloud'].map(opt=>(
                    <label key={opt} style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'#374151', padding:'4px 0', cursor:'pointer' }}>
                      <input type="checkbox" />
                      {opt}
                    </label>
                  ))}
                </div>

                <div style={{ borderTop:'1px solid #f3f4f6', paddingTop:'1rem' }}>
                  <h4 style={{ fontSize:'11px', fontWeight:700, letterSpacing:'0.06em', color:'#6b7280', textTransform:'uppercase', marginBottom:'10px' }}>DIFFICULTY</h4>
                  {['Beginner','Intermediate','Advanced'].map(opt=>(
                    <label key={opt} style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'#374151', padding:'4px 0', cursor:'pointer' }}>
                      <input type="checkbox" checked={difficulty.includes(opt)} onChange={()=>setDiff(p=>p.includes(opt)?p.filter(v=>v!==opt):[...p,opt])} />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={80}>
              <div style={{ background:'#1a6b3a', borderRadius:'8px', padding:'1.25rem' }}>
                <h3 style={{ fontSize:'15px', fontWeight:800, color:'#fff', marginBottom:'6px' }}>Fast Track?</h3>
                <p style={{ fontSize:'12px', color:'rgba(255,255,255,0.75)', lineHeight:1.55, marginBottom:'12px' }}>Get a direct assessment for corporate placement.</p>
                <button className="cn-btn" style={{ width:'100%', padding:'9px', background:'#fff', color:'#1a6b3a', fontSize:'12px', fontWeight:700, borderRadius:'5px', border:'none', cursor:'pointer' }}>
                  Start Assessment
                </button>
              </div>
            </Reveal>
          </aside>

          {/* Program grid */}
          <div>
            {/* Search bar */}
            <div style={{ position:'relative', marginBottom:'1.5rem' }}>
              <svg style={{ position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)' }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Search programs..." value={search} onChange={e=>{setSearch(e.target.value);setPage(1)}}
                style={{ width:'100%', padding:'10px 12px 10px 36px', border:'1px solid #e5e7eb', borderRadius:'8px', fontSize:'13px', outline:'none', fontFamily:'inherit', boxSizing:'border-box' as const, transition:'border-color .15s' }}
                onFocus={e=>e.currentTarget.style.borderColor='#1a6b3a'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
            </div>

            {error && (
              <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:'6px', padding:'12px 16px', fontSize:'13px', color:'#dc2626', marginBottom:'1rem' }}>
                {error} — <button onClick={fetchPrograms} style={{ background:'none', border:'none', color:'#dc2626', fontWeight:600, cursor:'pointer', textDecoration:'underline' }}>Retry</button>
              </div>
            )}

            {loading ? (
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.25rem' }}>
                {[...Array(4)].map((_,i)=><ProgramSkeleton key={i}/>)}
              </div>
            ) : programs.length === 0 ? (
              <div style={{ textAlign:'center', padding:'4rem 0', color:'#9ca3af' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="1.5" style={{ margin:'0 auto 12px' }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <p style={{ fontSize:'15px', fontWeight:600, color:'#374151', marginBottom:'6px' }}>No programs found</p>
                <p style={{ fontSize:'13px' }}>Try adjusting your filters or search term.</p>
              </div>
            ) : (
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.25rem' }} className="lms-prog-grid">
                {programs.map((prog, i) => {
                  const tc = typeColor(prog.type)
                  const grad =
                    prog.type === 'SPONSORED' ? 'linear-gradient(135deg,#0a1f14,#1a3825)' :
                    prog.type === 'PAID'       ? 'linear-gradient(135deg,#0a1a2e,#1a3a5a)' :
                                                 'linear-gradient(135deg,#1a1a0a,#3a3a1a)'
                  return (
                    <Reveal key={prog.id} delay={i * 60}>
                      <div className="cn-card" style={{ border:'1px solid #e5e7eb', borderRadius:'8px', overflow:'hidden' }}>
                        {prog.coverImageUrl ? (
                          <img src={prog.coverImageUrl} alt={prog.title} style={{ width:'100%', height:'180px', objectFit:'cover' }} />
                        ) : (
                          <div style={{ height:'180px', background:grad }} />
                        )}
                        <div style={{ padding:'1.25rem' }}>
                          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'6px' }}>
                            <span style={{ background:tc.bg, color:tc.color, fontSize:'10px', fontWeight:700, padding:'3px 8px', borderRadius:'3px', letterSpacing:'0.04em' }}>
                              {prog.type}
                            </span>
                            {prog.durationWeeks && (
                              <span style={{ fontSize:'11px', color:'#9ca3af', display:'flex', alignItems:'center', gap:'4px' }}>
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                {prog.durationWeeks} Weeks
                              </span>
                            )}
                          </div>
                          <h3 style={{ fontSize:'1.05rem', fontWeight:800, color:'#111827', letterSpacing:'-0.01em', marginBottom:'8px', lineHeight:1.25 }}>{prog.title}</h3>
                          <p style={{ fontSize:'12.5px', color:'#6b7280', lineHeight:1.55, marginBottom:'12px', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
                            {prog.description}
                          </p>

                          {prog.type === 'SPONSORED' && prog.scholarshipSeats != null && (
                            <div style={{ fontSize:'11px', color:'#166534', background:'#dcfce7', padding:'4px 8px', borderRadius:'3px', marginBottom:'10px', display:'inline-block' }}>
                              {prog.scholarshipSeats} scholarship seats available
                            </div>
                          )}

                          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                            <div>
                              {prog.type === 'PAID' && prog.price ? (
                                <span style={{ fontSize:'14px', fontWeight:700, color:'#111827' }}>₦{Number(prog.price).toLocaleString()}</span>
                              ) : (
                                <span style={{ fontSize:'13px', fontWeight:600, color:'#166534' }}>Free / Scholarship</span>
                              )}
                            </div>
                            <Link href={`/lms/programs/${prog.slug}`} style={{ fontSize:'13px', fontWeight:600, color:'#1a6b3a', textDecoration:'none' }}
                              onMouseOver={e=>e.currentTarget.style.textDecoration='underline'} onMouseOut={e=>e.currentTarget.style.textDecoration='none'}>
                              View Details →
                            </Link>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  )
                })}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{ display:'flex', justifyContent:'center', gap:'6px', marginTop:'2rem' }}>
                <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}
                  className="cn-btn" style={{ width:'36px', height:'36px', display:'flex', alignItems:'center', justifyContent:'center', border:'1px solid #e5e7eb', borderRadius:'6px', fontSize:'13px', background:'#fff', color:'#374151', cursor:'pointer', opacity:page===1?0.4:1 }}>
                  ‹
                </button>
                {Array.from({ length: totalPages }, (_,i)=>i+1).map(p=>(
                  <button key={p} onClick={()=>setPage(p)}
                    className="cn-btn" style={{ width:'36px', height:'36px', display:'flex', alignItems:'center', justifyContent:'center', border:'1px solid #e5e7eb', borderRadius:'6px', fontSize:'13px', fontWeight:600, background:p===page?'#1a6b3a':'#fff', color:p===page?'#fff':'#374151', cursor:'pointer' }}>
                    {p}
                  </button>
                ))}
                <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}
                  className="cn-btn" style={{ width:'36px', height:'36px', display:'flex', alignItems:'center', justifyContent:'center', border:'1px solid #e5e7eb', borderRadius:'6px', fontSize:'13px', background:'#fff', color:'#374151', cursor:'pointer', opacity:page===totalPages?0.4:1 }}>
                  ›
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
      <LmsFooter />
      <style>{`.lms-prog-layout{grid-template-columns:200px 1fr}.lms-prog-grid{grid-template-columns:1fr 1fr}@media(max-width:900px){.lms-prog-layout,.lms-prog-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}

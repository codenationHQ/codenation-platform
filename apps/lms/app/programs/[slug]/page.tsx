'use client'
/**
 * Program Detail — apps/lms/app/programs/[slug]/page.tsx
 * Matches: Image 4
 *
 * Layout: Left content (hero + learn sections + curriculum accordion + requirements) + Right sticky sidebar
 * Sidebar: Cohort date, duration, format, certificate, Apply Now CTA, Corporate Sponsorship card
 */
import { useState }  from 'react'
import { LmsNavbar } from '@codenation/ui/lms'
import { LmsFooter } from '@codenation/ui/lms'
import { Reveal }    from '@codenation/ui'
import Link          from 'next/link'

const CURRICULUM = [
  { num:'01', title:'Fundamentals & System Architecture', items:['Computational thinking and data structures','Version control with Git & collaborative workflows','Introduction to the modern web stack'], open:true },
  { num:'02', title:'Advanced Backend & API Design', items:[], open:false },
  { num:'03', title:'Frontend Mastery with React', items:[], open:false },
  { num:'04', title:'Capstone & Industry Integration', items:[], open:false },
]

const LEARN = [
  { icon:'M2 3h20v14H2z',                                                        title:'Core Engineering',        desc:'Master JavaScript, TypeScript, and architectural patterns used in scalable enterprise systems.' },
  { icon:'M4 7h16M4 12h16M4 17h7',                                               title:'Backend & Data',          desc:'Design robust APIs and manage complex databases using Node.js and PostgreSQL.' },
  { icon:'M12 2L2 7l10 5 10-5-10-5z',                                            title:'Frontend Architecture',  desc:'Build reactive, high-performance user interfaces with React and advanced state management.' },
  { icon:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10',                          title:'Deployment & DevOps',    desc:'Automate workflows with CI/CD and deploy globally using AWS and Docker.' },
]

export default function ProgramDetailPage({ params }: { params: { slug: string } }) {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#111827' }}>
      <LmsNavbar activePath="/lms/programs" />
      <main style={{ paddingTop:'56px' }}>

        {/* ── HERO ── */}
        <section style={{ background:'#f8f9fa', padding:'3rem 1.5rem', borderBottom:'1px solid #e5e7eb' }}>
          <div style={{ maxWidth:'1100px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 380px', gap:'3rem', alignItems:'center' }} className="lms-detail-hero">
            <div>
              <Reveal>
                <span style={{ fontSize:'11px', fontWeight:700, letterSpacing:'0.08em', color:'#6b7280', textTransform:'uppercase', display:'block', marginBottom:'10px' }}>CAREER PATH · 12 WEEKS</span>
              </Reveal>
              <Reveal delay={60}>
                <h1 style={{ fontSize:'clamp(1.6rem,3vw,2.2rem)', fontWeight:800, color:'#111827', letterSpacing:'-0.02em', lineHeight:1.1, marginBottom:'1rem' }}>Full-Stack Web Development Fellowship</h1>
              </Reveal>
              <Reveal delay={120}>
                <p style={{ fontSize:'14px', color:'#6b7280', lineHeight:1.65, maxWidth:'460px', marginBottom:'1.5rem' }}>Master the foundations of modern software engineering. From architectural design to deployment, this program prepares you for the technical rigor of the modern workforce.</p>
              </Reveal>
              <Reveal delay={180}>
                <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                  <span style={{ fontSize:'11px', fontWeight:700, color:'#6b7280', textTransform:'uppercase', letterSpacing:'0.06em' }}>SPONSORED BY:</span>
                  {['TechCorp Global', 'Innovation Labs'].map(s => (
                    <span key={s} style={{ fontSize:'12px', fontWeight:600, background:'#fff', border:'1px solid #e5e7eb', padding:'4px 10px', borderRadius:'4px', color:'#374151', display:'flex', alignItems:'center', gap:'4px' }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#1a6b3a" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal direction="right">
              <div style={{ borderRadius:'8px', overflow:'hidden', minHeight:'180px', background:'linear-gradient(135deg,#0a1f14,#1a3825)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', position:'relative' }}>
                <div style={{ width:'48px', height:'48px', borderRadius:'50%', background:'rgba(255,255,255,0.15)', display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(4px)' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── BODY ── */}
        <div style={{ maxWidth:'1100px', margin:'0 auto', padding:'3rem 1.5rem', display:'grid', gridTemplateColumns:'1fr 300px', gap:'3rem', alignItems:'start' }} className="lms-detail-body">

          {/* Left */}
          <div>
            {/* What you'll learn */}
            <Reveal>
              <h2 style={{ fontSize:'1.4rem', fontWeight:800, letterSpacing:'-0.01em', marginBottom:'1.25rem' }}>What you will learn</h2>
            </Reveal>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'3rem' }} className="lms-learn-grid">
              {LEARN.map((item,i) => (
                <Reveal key={item.title} delay={i*70}>
                  <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1.25rem' }}>
                    <div style={{ width:'36px', height:'36px', background:'#e8f5ee', borderRadius:'6px', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'12px' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a6b3a" strokeWidth="2"><path d={item.icon}/></svg>
                    </div>
                    <h3 style={{ fontSize:'14px', fontWeight:700, marginBottom:'6px' }}>{item.title}</h3>
                    <p style={{ fontSize:'12.5px', color:'#6b7280', lineHeight:1.55 }}>{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Curriculum */}
            <Reveal>
              <h2 style={{ fontSize:'1.4rem', fontWeight:800, letterSpacing:'-0.01em', marginBottom:'1.25rem' }}>Curriculum Breakdown</h2>
            </Reveal>
            <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', overflow:'hidden', marginBottom:'3rem' }}>
              {CURRICULUM.map((mod, i) => (
                <div key={mod.num} style={{ borderBottom: i < CURRICULUM.length-1 ? '1px solid #e5e7eb' : 'none' }}>
                  <button
                    onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                    style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1rem 1.25rem', background:'#fff', border:'none', cursor:'pointer', textAlign:'left', transition:'background .15s' }}
                    onMouseOver={e=>(e.currentTarget as HTMLElement).style.background='#f9fafb'} onMouseOut={e=>(e.currentTarget as HTMLElement).style.background='#fff'}
                  >
                    <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
                      <span style={{ fontSize:'13px', fontWeight:700, color:'#9ca3af' }}>{mod.num}</span>
                      <span style={{ fontSize:'14px', fontWeight:600, color:'#111827' }}>{mod.title}</span>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" style={{ transform: openIdx===i ? 'rotate(180deg)' : 'none', transition:'transform .2s' }}><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                  {openIdx === i && mod.items.length > 0 && (
                    <div style={{ padding:'0 1.25rem 1rem 3.25rem' }}>
                      <ul style={{ listStyle:'disc', padding:'0 0 0 1rem' }}>
                        {mod.items.map(item => (
                          <li key={item} style={{ fontSize:'13px', color:'#6b7280', padding:'4px 0', lineHeight:1.5 }}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Requirements */}
            <Reveal>
              <h2 style={{ fontSize:'1.4rem', fontWeight:800, letterSpacing:'-0.01em', marginBottom:'1.25rem' }}>Requirements</h2>
            </Reveal>
            {[
              { title:'Commitment', desc:'Ability to dedicate 15–20 hours weekly for live sessions and project work.' },
              { title:'Prerequisites', desc:'Basic understanding of HTML/CSS and logical reasoning. No prior JS required.' },
              { title:'Equipment', desc:'A laptop capable of running VS Code, Docker, and Node.js environments.' },
            ].map(req => (
              <Reveal key={req.title}>
                <div style={{ display:'flex', gap:'12px', marginBottom:'1rem', alignItems:'flex-start' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a6b3a" strokeWidth="2" style={{ flexShrink:0, marginTop:'2px' }}><circle cx="12" cy="12" r="10"/><polyline points="9 12 12 15 16 9"/></svg>
                  <div>
                    <span style={{ fontSize:'14px', fontWeight:700 }}>{req.title} </span>
                    <span style={{ fontSize:'13px', color:'#6b7280' }}>{req.desc}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* ── STICKY SIDEBAR ── */}
          <div style={{ position:'sticky', top:'72px' }}>
            <Reveal direction="right">
              <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1.5rem', background:'#fff', marginBottom:'1rem' }}>
                <div style={{ marginBottom:'1.5rem' }}>
                  <div style={{ fontSize:'12px', fontWeight:600, color:'#6b7280', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'4px' }}>NEXT COHORT</div>
                  <div style={{ fontSize:'1.2rem', fontWeight:800, color:'#111827' }}>January 15, 2024</div>
                </div>
                {[['Duration','12 Weeks'],['Format','Hybrid / Online'],['Certificate','Verified']].map(([label,val])=>(
                  <div key={label} style={{ display:'flex', justifyContent:'space-between', padding:'10px 0', borderTop:'1px solid #f3f4f6', fontSize:'13px' }}>
                    <span style={{ color:'#6b7280' }}>{label}</span>
                    <span style={{ fontWeight:600 }}>{val}</span>
                  </div>
                ))}
                <Link href={`/lms/programs/engineering-fellowship-2024/apply`} className="cn-btn" style={{ display:'block', textAlign:'center', marginTop:'1.25rem', padding:'12px', background:'#1a6b3a', color:'#fff', fontSize:'14px', fontWeight:700, borderRadius:'6px', textDecoration:'none' }}
                  onMouseOver={e=>e.currentTarget.style.background='#155a30'} onMouseOut={e=>e.currentTarget.style.background='#1a6b3a'}>
                  Apply Now
                </Link>
                <button className="cn-btn" style={{ display:'block', width:'100%', marginTop:'8px', padding:'12px', background:'#374151', color:'#fff', fontSize:'14px', fontWeight:600, borderRadius:'6px', border:'none', cursor:'pointer' }}
                  onMouseOver={e=>(e.currentTarget as HTMLElement).style.background='#1f2937'} onMouseOut={e=>(e.currentTarget as HTMLElement).style.background='#374151'}>
                  Download Syllabus
                </button>
                <p style={{ fontSize:'11px', color:'#9ca3af', textAlign:'center', marginTop:'8px' }}>Limited seats available. Applications close 10 days before the start date.</p>
              </div>
            </Reveal>

            {/* Sponsorship card */}
            <Reveal direction="right" delay={80}>
              <div style={{ background:'#eff6ff', border:'1px solid #bfdbfe', borderRadius:'8px', padding:'1.25rem' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'8px' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
                  <span style={{ fontSize:'13px', fontWeight:700, color:'#1d4ed8' }}>Corporate Sponsorship</span>
                </div>
                <p style={{ fontSize:'12px', color:'#3730a3', lineHeight:1.55, marginBottom:'10px' }}>Qualified students from partner regions may be eligible for 100% tuition coverage through our sponsors.</p>
                <Link href="/lms/sponsors" style={{ fontSize:'12px', fontWeight:600, color:'#1d4ed8', textDecoration:'none' }}>Learn about scholarships →</Link>
              </div>
            </Reveal>
          </div>
        </div>

      </main>
      <LmsFooter />
      <style>{`
        .lms-detail-hero{grid-template-columns:1fr 380px}
        .lms-detail-body{grid-template-columns:1fr 300px}
        .lms-learn-grid{grid-template-columns:1fr 1fr}
        @media(max-width:900px){
          .lms-detail-hero,.lms-detail-body{grid-template-columns:1fr!important}
          .lms-learn-grid{grid-template-columns:1fr!important}
        }
      `}</style>
    </div>
  )
}

"use client"

import { Navbar } from '@codenation/ui'
import { Footer } from '@codenation/ui'
import { Reveal } from '@codenation/ui'
import Link       from 'next/link'

const TIMELINE = [
  { year:'2016', tag:'THE INCEPTION',      desc:'Founded with a vision to eliminate legacy friction through superior engineering standards.' },
  { year:'2018', tag:'STRATEGIC GROWTH',   desc:'We partner with our first enterprise clients to deploy mission-critical cloud architectures.' },
  { year:'2021', tag:'GLOBAL NETWORK',     desc:'Expanding our footprint to London and Singapore to provide 24/7 strategic support.' },
  { year:'2024', tag:'INDUSTRY LEADERSHIP',desc:'Defining the benchmark for high-stakes corporate infrastructure and architectural integrity.' },
]

const PARTNER_STEPS = [
  { icon:'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2', title:'Strategic Analysis',    desc:'We partner with your team for a deep-dive audit. We don\'t just solve symptoms; we identify the structural root causes of friction.' },
  { icon:'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',                                                          title:'Iterative Precision',   desc:'We help organizations execute high-accountability cycles. Each sprint is validated against performance and security benchmarks.' },
  { icon:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10',                                                                       title:'Continuous Governance', desc:'We provide the frameworks necessary to ensure your infrastructure remains high-performing long after initial delivery.' },
]

const sp: React.CSSProperties = { fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#0a0a0a' }

export default function AboutPage() {
  return (
    <div style={sp}>
      <Navbar activePath="/about" />
      <main style={{ paddingTop:'60px' }}>

        {/* ── HERO ── */}
        <section style={{ maxWidth:'1200px', margin:'0 auto', padding:'5rem 1.5rem 4rem', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'3rem', alignItems:'center' }} className="cn-g2">
          <div>
            <Reveal><span style={{ fontSize:'11px', fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', color:'#1d7a3e', display:'block', marginBottom:'1rem' }}>OUR JOURNEY</span></Reveal>
            <Reveal delay={80}><h1 style={{ fontSize:'clamp(2rem,3.5vw,2.8rem)', fontWeight:800, color:'#0a0a0a', lineHeight:1.08, letterSpacing:'-0.02em', marginBottom:'1.25rem' }}>We partner with global leaders to engineer excellence.</h1></Reveal>
            <Reveal delay={160}><p style={{ fontSize:'14px', color:'#6b7280', lineHeight:1.65, maxWidth:'460px' }}>We help organizations navigate complex architectural challenges through precision, trust, and relentless innovation. Our mission is to build the digital foundations for the modern enterprise.</p></Reveal>
          </div>
          <Reveal direction="right">
            <div style={{ borderRadius:'8px', minHeight:'300px', background:'#f5f5f5', border:'1px solid #e5e7eb' }} />
          </Reveal>
        </section>

        {/* ── TIMELINE ── */}
        <section style={{ borderTop:'1px solid #e5e7eb', padding:'4rem 1.5rem' }}>
          <div style={{ maxWidth:'1100px', margin:'0 auto' }}>
            <Reveal><h2 style={{ fontSize:'clamp(1.4rem,2.5vw,1.7rem)', fontWeight:800, letterSpacing:'-0.01em', marginBottom:'2.5rem' }}>Evolving from startup to strategic partner</h2></Reveal>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1.25rem' }} className="cn-g4">
              {TIMELINE.map((t,i) => (
                <Reveal key={t.year} delay={i*80}>
                  <div className="cn-card" style={{ border:'1px solid #e5e7eb', borderRadius:'6px', padding:'1.25rem' }}>
                    <div style={{ fontSize:'1.5rem', fontWeight:800, lineHeight:1, marginBottom:'4px' }}>{t.year}</div>
                    <div style={{ fontSize:'10px', fontWeight:700, letterSpacing:'0.08em', color:'#1d7a3e', textTransform:'uppercase', marginBottom:'10px' }}>{t.tag}</div>
                    <p style={{ fontSize:'12.5px', color:'#6b7280', lineHeight:1.55 }}>{t.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── MISSION + VISION ── */}
        <section style={{ padding:'4rem 1.5rem' }}>
          <div style={{ maxWidth:'1100px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem' }} className="cn-g2">
            <Reveal direction="left">
              <div style={{ borderRadius:'8px', background:'#0a1f14', padding:'2.5rem', minHeight:'260px', display:'flex', flexDirection:'column', justifyContent:'flex-end', position:'relative', overflow:'hidden' }}>
                <h2 style={{ fontSize:'1.4rem', fontWeight:800, color:'#fff', marginBottom:'0.75rem' }}>Our Mission</h2>
                <p style={{ fontSize:'13px', color:'#2a9d52', lineHeight:1.6 }}>To build the digital foundations that empower global institutions to operate with absolute certainty and zero technical debt.</p>
              </div>
            </Reveal>
            <Reveal direction="right">
              <div className="cn-card" style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'2.5rem', minHeight:'260px', display:'flex', flexDirection:'column', justifyContent:'center' }}>
                <div style={{ width:'40px', height:'40px', background:'#e6f4ec', borderRadius:'4px', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'1.25rem' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1d7a3e" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
                </div>
                <h2 style={{ fontSize:'1.3rem', fontWeight:800, color:'#0a0a0a', marginBottom:'0.75rem' }}>Our Vision</h2>
                <p style={{ fontSize:'13px', color:'#6b7280', lineHeight:1.65 }}>A world where enterprise software is as reliable as physical infrastructure, where we help organizations build for the next century, not just the next quarter.</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── HOW WE PARTNER ── */}
        <section style={{ background:'#f5f5f5', padding:'4rem 1.5rem' }}>
          <div style={{ maxWidth:'1100px', margin:'0 auto' }}>
            <Reveal>
              <div style={{ textAlign:'center', marginBottom:'3rem' }}>
                <h2 style={{ fontSize:'clamp(1.4rem,2.5vw,1.8rem)', fontWeight:800, letterSpacing:'-0.01em', marginBottom:'0.5rem' }}>How We Partner</h2>
                <p style={{ fontSize:'14px', color:'#6b7280', maxWidth:'420px', margin:'0 auto', lineHeight:1.6 }}>Our methodology ensures we help organizations achieve their strategic goals through rigorous technical standards.</p>
              </div>
            </Reveal>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'2.5rem' }} className="cn-g3">
              {PARTNER_STEPS.map((p,i) => (
                <Reveal key={p.title} delay={i*100}>
                  <div>
                    <div style={{ width:'40px', height:'40px', background:'#1d7a3e', borderRadius:'4px', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'1rem', transition:'background .2s' }}
                      onMouseOver={e => (e.currentTarget as HTMLDivElement).style.background='#2a9d52'}
                      onMouseOut={e  => (e.currentTarget as HTMLDivElement).style.background='#1d7a3e'}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d={p.icon}/></svg>
                    </div>
                    <h3 style={{ fontSize:'15px', fontWeight:700, marginBottom:'8px' }}>{p.title}</h3>
                    <p style={{ fontSize:'13px', color:'#6b7280', lineHeight:1.6 }}>{p.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── FOUNDER ── */}
        <section style={{ padding:'5rem 1.5rem' }}>
          <div style={{ maxWidth:'1100px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'center' }} className="cn-g2">
            <Reveal direction="left">
              <div style={{ borderRadius:'8px', background:'#f5f5f5', minHeight:'400px', overflow:'hidden' }} />
            </Reveal>
            <Reveal direction="right">
              <span style={{ fontSize:'11px', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase', color:'#1d7a3e', display:'block', marginBottom:'1rem' }}>FOUNDER SPOTLIGHT</span>
              <h2 style={{ fontSize:'2rem', fontWeight:800, letterSpacing:'-0.02em', marginBottom:'4px' }}>Samson Ejiro</h2>
              <p style={{ fontSize:'13px', color:'#6b7280', marginBottom:'1.25rem' }}>Chief Executive Officer &amp; Co-Founder</p>
              <p style={{ fontSize:'14px', color:'#6b7280', lineHeight:1.65, marginBottom:'1.5rem' }}>With over two decades of experience in distributed systems and systems architecture, Samson founded Code Nation to bring institutional-grade engineering to the broader corporate world. We help organizations bridge the gap between innovation and reliability. Today, Samson leads our global team of 200+ engineers with a relentless focus on sustainable code and long-term technical integrity.</p>
              <div style={{ display:'flex', gap:'10px' }}>
                <button className="cn-btn" style={{ padding:'8px 14px', border:'1px solid #e5e7eb', borderRadius:'4px', fontSize:'12px', fontWeight:600, background:'#fff', display:'flex', alignItems:'center', gap:'6px', cursor:'pointer' }}
                  onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor='#1d7a3e'; (e.currentTarget as HTMLElement).style.color='#1d7a3e' }}
                  onMouseOut={e  => { (e.currentTarget as HTMLElement).style.borderColor='#e5e7eb'; (e.currentTarget as HTMLElement).style.color='#0a0a0a' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                  Share
                </button>
                <Link href="#" className="cn-btn" style={{ padding:'8px 16px', border:'1px solid #e5e7eb', borderRadius:'4px', fontSize:'12px', fontWeight:600, color:'#0a0a0a', textDecoration:'none', display:'inline-block' }}
                  onMouseOver={e => { e.currentTarget.style.borderColor='#1d7a3e'; e.currentTarget.style.color='#1d7a3e' }}
                  onMouseOut={e  => { e.currentTarget.style.borderColor='#e5e7eb'; e.currentTarget.style.color='#0a0a0a' }}>
                  View Full Bio
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

      </main>
      <Footer />
      <style>{`.cn-g2{grid-template-columns:1fr 1fr}.cn-g3{grid-template-columns:repeat(3,1fr)}.cn-g4{grid-template-columns:repeat(4,1fr)}@media(max-width:900px){.cn-g2,.cn-g3,.cn-g4{grid-template-columns:1fr!important}}.cn-g4{@media(min-width:600px)and(max-width:900px){grid-template-columns:repeat(2,1fr)!important}}`}</style>
    </div>
  )
}

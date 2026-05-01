"use client"

import { Navbar }  from '@codenation/ui'
import { Footer }  from '@codenation/ui'
import { Reveal }  from '@codenation/ui'
import Link        from 'next/link'

const FEATURES = [
  {
    icon: 'M22 12h-4l-3 9L9 3l-3 9H2',
    title: 'Outcome-Driven Training',
    desc: 'We partner with organizations to deliver targeted upskilling that directly translates to increased operational efficiency and team performance.',
    link: 'Explore curriculum',
    href: '/services',
  },
  {
    icon: 'M2 3h20v14H2zM8 21h8M12 17v4',
    title: 'Scalable Solutions',
    desc: 'We help teams build custom internal software and automated workflows designed to scale alongside your organization\'s growth.',
    link: 'View development models',
    href: '/services',
  },
  {
    icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
    title: 'Program Execution',
    desc: 'We work with institutions to design and execute large-scale digital literacy and technical capacity programs for community-wide impact.',
    link: 'Partner with us',
    href: '/partnerships',
  },
]

const SOLUTIONS = [
  { title: 'Corporate Digital Upskilling',  desc: 'Comprehensive digital transformation for enterprise teams through hands-on technical labs.' },
  { title: 'SME Digital Transformation',    desc: 'Agile packages that equip growing businesses with CRM, cloud architecture, and data tools.' },
  { title: 'Youth Tech Empowerment',        desc: 'Scalable programs designed to bridge the tech talent gap through institutional partnerships.' },
]

const WHY_POINTS = [
  { icon: 'M12 2L2 7l10 5 10-5-10-5z',                      title: 'Vetted Expertise',    desc: 'Our engineers and trainers are enterprise-grade, recruited by global tech giants.' },
  { icon: 'M2 3h20v14H2z',                                   title: 'Modern Stack',         desc: 'Building exclusively with high-availability, modern frameworks.' },
  { icon: 'M22 12h-4l-3 9L9 3l-3 9H2',                      title: 'Proven Track Record',  desc: 'Years of experience in high-stakes institutional deployments.' },
  { icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8', title: 'Impact First', desc: 'Focused on sustainable skills transfer for long-term independence.' },
]

const s = {
  page:       { fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', color: '#0a0a0a' } as React.CSSProperties,
  section:    { maxWidth: '1100px', margin: '0 auto', padding: '5rem 1.5rem' } as React.CSSProperties,
  eyebrow:    { display:'inline-block', fontSize:'11px', fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase' as const, color:'#6b7280', background:'#f5f5f5', padding:'4px 10px', borderRadius:'3px', marginBottom:'1.25rem' },
  h1:         { fontSize:'clamp(2rem,4vw,2.8rem)', fontWeight:800, color:'#0a0a0a', lineHeight:1.08, letterSpacing:'-0.025em', marginBottom:'1.25rem' } as React.CSSProperties,
  body:       { fontSize:'14px', color:'#6b7280', lineHeight:1.65, maxWidth:'440px', marginBottom:'2rem' } as React.CSSProperties,
  sectionH2:  { fontSize:'clamp(1.5rem,2.5vw,1.8rem)', fontWeight:800, color:'#0a0a0a', letterSpacing:'-0.015em', marginBottom:'0.5rem' } as React.CSSProperties,
  sectionSub: { fontSize:'14px', color:'#6b7280', marginBottom:'3rem' } as React.CSSProperties,
  btnPrimary: { display:'inline-block', padding:'11px 22px', background:'#1d7a3e', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'4px', border:'none', textDecoration:'none', cursor:'pointer' } as React.CSSProperties,
  btnOutline: { display:'inline-block', padding:'11px 22px', background:'#fff', color:'#0a0a0a', fontSize:'13px', fontWeight:600, borderRadius:'4px', border:'1px solid #e5e7eb', textDecoration:'none', cursor:'pointer' } as React.CSSProperties,
  greenIcon:  { width:'40px', height:'40px', background:'#1d7a3e', borderRadius:'4px', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'1rem', transition:'background .2s' } as React.CSSProperties,
  lightIcon:  { width:'36px', height:'36px', background:'#e6f4ec', borderRadius:'4px', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'1rem' } as React.CSSProperties,
}

export default function HomePage() {
  return (
    <div style={s.page}>
      <Navbar activePath="/" />
      <main style={{ paddingTop: '60px' }}>

        {/* ─── HERO ─── */}
        <section style={{ maxWidth:'1200px', margin:'0 auto', padding:'5rem 1.5rem 4rem', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'3rem', alignItems:'center' }} className="cn-grid-hero">
          <div>
            <Reveal delay={0}>
              <span style={s.eyebrow}>Engineering Excellence</span>
            </Reveal>
            <Reveal delay={80}>
              <h1 style={s.h1}>Helping Organizations Build Digital Capacity and Scalable Systems</h1>
            </Reveal>
            <Reveal delay={160}>
              <p style={s.body}>We train teams, build software solutions, and execute structured programs that improve how organizations operate.</p>
            </Reveal>
            <Reveal delay={240}>
              <div style={{ display:'flex', gap:'12px', flexWrap:'wrap' }}>
                <Link href="/contact" className="cn-btn" style={s.btnPrimary}
                  onMouseOver={e => e.currentTarget.style.background='#2a9d52'}
                  onMouseOut={e  => e.currentTarget.style.background='#1d7a3e'}>
                  Work With Us
                </Link>
                <Link href="/lms" className="cn-btn" style={s.btnOutline}
                  onMouseOver={e => { e.currentTarget.style.borderColor='#1d7a3e'; e.currentTarget.style.color='#1d7a3e' }}
                  onMouseOut={e  => { e.currentTarget.style.borderColor='#e5e7eb'; e.currentTarget.style.color='#0a0a0a' }}>
                  Explore Training Programs
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal direction="right" delay={100}>
            <div style={{ position:'relative', borderRadius:'8px', overflow:'hidden', minHeight:'340px', background:'linear-gradient(135deg,#1a2e20 0%,#2d4a35 60%,#1a3825 100%)' }}>
              <div style={{ position:'absolute', bottom:'16px', left:'16px', background:'#fff', borderRadius:'6px', padding:'10px 14px', display:'flex', alignItems:'center', gap:'10px', boxShadow:'0 4px 12px rgba(0,0,0,0.12)' }}>
                <div style={{ width:'28px', height:'28px', background:'#e6f4ec', borderRadius:'4px', display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1d7a3e" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                </div>
                <div>
                  <span style={{ fontSize:'11px', fontWeight:700, color:'#0a0a0a', display:'block' }}>Digital Excellence</span>
                  <span style={{ fontSize:'10px', color:'#6b7280' }}>Institutional Scale</span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ─── TRUST BAND ─── */}
        <div style={{ borderTop:'1px solid #e5e7eb', borderBottom:'1px solid #e5e7eb', padding:'2.5rem 1.5rem' }}>
          <Reveal>
            <div style={{ maxWidth:'900px', margin:'0 auto', textAlign:'center' }}>
              <h3 style={{ fontSize:'15px', fontWeight:700, marginBottom:'6px' }}>Trusted by Programs and Institutions</h3>
              <p style={{ fontSize:'13px', color:'#6b7280', marginBottom:'1.5rem' }}>We have contributed to government-backed initiatives and collaborated with organizations to deliver training and digital capacity programs.</p>
              <div style={{ display:'flex', gap:'10px', justifyContent:'center', flexWrap:'wrap' }}>
                {['FEDERAL-MCT','NITDA','PROJECT T-MAX','3MTT-COHORT','UNDP-LABS'].map(n => (
                  <div key={n} className="cn-card" style={{ border:'1px solid #e5e7eb', borderRadius:'4px', padding:'8px 16px', fontSize:'11px', fontWeight:700, color:'#6b7280', cursor:'default' }}>
                    {n}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* ─── HOW WE HELP ─── */}
        <section style={s.section}>
          <Reveal>
            <div style={{ textAlign:'center', marginBottom:'3.5rem' }}>
              <h2 style={s.sectionH2}>How We Help Teams Thrive</h2>
              <p style={{ ...s.sectionSub, maxWidth:'440px', margin:'0 auto 0' }}>We work with organizations to implement results-oriented technical excellence.</p>
            </div>
          </Reveal>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'2rem' }} className="cn-grid-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <div className="cn-feature-group">
                  <div style={s.greenIcon} className="cn-icon-hover">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d={f.icon}/></svg>
                  </div>
                  <h3 style={{ fontSize:'15px', fontWeight:700, marginBottom:'8px' }}>{f.title}</h3>
                  <p style={{ fontSize:'13px', color:'#6b7280', lineHeight:1.6, marginBottom:'12px' }}>{f.desc}</p>
                  <Link href={f.href} style={{ fontSize:'13px', fontWeight:600, color:'#1d7a3e', textDecoration:'none' }}
                    onMouseOver={e => e.currentTarget.style.textDecoration='underline'}
                    onMouseOut={e  => e.currentTarget.style.textDecoration='none'}>
                    {f.link} →
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ─── SOLUTIONS ─── */}
        <section style={{ background:'#f5f5f5', padding:'5rem 1.5rem' }}>
          <div style={{ maxWidth:'1100px', margin:'0 auto' }}>
            <Reveal>
              <div style={{ textAlign:'center', marginBottom:'3rem' }}>
                <h2 style={s.sectionH2}>Our Solutions</h2>
                <p style={s.sectionSub}>Strategic frameworks built for modern institutional needs.</p>
              </div>
            </Reveal>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.25rem' }} className="cn-grid-3">
              {SOLUTIONS.map((sol, i) => (
                <Reveal key={sol.title} delay={i * 90}>
                  <div className="cn-card" style={{ background:'#fff', border:'1px solid #e5e7eb', borderRadius:'6px', padding:'1.75rem', cursor:'pointer' }}>
                    <div style={s.lightIcon}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1d7a3e" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                    </div>
                    <h3 style={{ fontSize:'14px', fontWeight:700, marginBottom:'8px' }}>{sol.title}</h3>
                    <p style={{ fontSize:'13px', color:'#6b7280', lineHeight:1.6, marginBottom:'14px' }}>{sol.desc}</p>
                    <Link href="/solutions" style={{ fontSize:'13px', fontWeight:600, color:'#1d7a3e', textDecoration:'none' }}>Learn More</Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── DARK PARTNER BAND ─── */}
        <section style={{ background:'#0a1f14', padding:'4rem 1.5rem' }}>
          <div style={{ maxWidth:'1100px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'3rem', alignItems:'center' }} className="cn-grid-2">
            <Reveal direction="left">
              <h2 style={{ fontSize:'1.5rem', fontWeight:800, color:'#fff', lineHeight:1.25, marginBottom:'1rem' }}>Partner With Code Nation to Train Teams and Build Scalable Systems</h2>
              <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.65)', marginBottom:'1rem' }}>We work with organizations to:</p>
              <ul style={{ listStyle:'none', padding:0, marginBottom:'1.5rem' }}>
                {['Upskill teams for the AI and digital era.','Execute sponsored training programs at scale.','Build internal technology solutions that optimize workflow.'].map(item => (
                  <li key={item} style={{ display:'flex', alignItems:'center', gap:'10px', fontSize:'13px', color:'rgba(255,255,255,0.8)', padding:'5px 0' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2a9d52" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="9 12 12 15 16 9"/></svg>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/partnerships" className="cn-btn" style={{ ...s.btnPrimary, background:'#2a9d52' }}
                onMouseOver={e => e.currentTarget.style.background='#1d7a3e'}
                onMouseOut={e  => e.currentTarget.style.background='#2a9d52'}>
                Partner With Us
              </Link>
            </Reveal>
            <Reveal direction="right">
              <div style={{ borderRadius:'8px', minHeight:'220px', background:'linear-gradient(135deg,#1a3825,#2d5c3a)' }} />
            </Reveal>
          </div>
        </section>

        {/* ─── WHY CODE NATION ─── */}
        <section style={{ ...s.section, display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'start' }} className="cn-grid-2">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.5rem' }}>
            {WHY_POINTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div style={s.lightIcon}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1d7a3e" strokeWidth="2"><path d={p.icon}/></svg>
                </div>
                <h4 style={{ fontSize:'14px', fontWeight:700, marginBottom:'6px' }}>{p.title}</h4>
                <p style={{ fontSize:'12.5px', color:'#6b7280', lineHeight:1.55 }}>{p.desc}</p>
              </Reveal>
            ))}
          </div>
          <Reveal direction="right">
            <h2 style={{ ...s.sectionH2, marginBottom:'1rem' }}>Why Code Nation</h2>
            <p style={{ fontSize:'14px', color:'#6b7280', lineHeight:1.65, marginBottom:'1.5rem' }}>We work with organizations to deliver institutional change, not just code. Our methodology centers on building internal capacity so that organizations can lead their own digital future without perpetual dependence on external consultants.</p>
            <blockquote style={{ borderLeft:'3px solid #1d7a3e', paddingLeft:'1.25rem', paddingTop:'0.75rem', paddingBottom:'0.75rem', background:'#f5f5f5', borderRadius:'0 4px 4px 0' }}>
              <p style={{ fontSize:'13px', fontStyle:'italic', color:'#0a0a0a', lineHeight:1.55, marginBottom:'8px' }}>"Code Nation helped our regional offices synchronize their technical workflows in under six months, increasing efficiency by 40%."</p>
              <cite style={{ fontSize:'12px', color:'#6b7280', fontStyle:'normal' }}>— Director of Digital Strategy, Global NGO</cite>
            </blockquote>
          </Reveal>
        </section>

        {/* ─── BOTTOM CTA ─── */}
        <Reveal>
          <section style={{ margin:'0 1.5rem 4rem', padding:'3.5rem 2rem', background:'#f5f5f5', border:'1px solid #e5e7eb', borderRadius:'8px', textAlign:'center' }}>
            <h2 style={{ ...s.sectionH2, marginBottom:'10px' }}>Ready to Scale Your Digital Capacity?</h2>
            <p style={{ fontSize:'14px', color:'#6b7280', marginBottom:'2rem' }}>Connect with our institutional advisors for a custom audit of your technical needs.</p>
            <div style={{ display:'flex', gap:'12px', justifyContent:'center', flexWrap:'wrap' }}>
              <Link href="/contact" className="cn-btn" style={s.btnPrimary}
                onMouseOver={e => e.currentTarget.style.background='#2a9d52'}
                onMouseOut={e  => e.currentTarget.style.background='#1d7a3e'}>
                Schedule a Consultation
              </Link>
              <Link href="#" className="cn-btn" style={s.btnOutline}
                onMouseOver={e => { e.currentTarget.style.borderColor='#1d7a3e'; e.currentTarget.style.color='#1d7a3e' }}
                onMouseOut={e  => { e.currentTarget.style.borderColor='#e5e7eb'; e.currentTarget.style.color='#0a0a0a' }}>
                Download Brochure
              </Link>
            </div>
          </section>
        </Reveal>

      </main>
      <Footer />

      <style>{`
        .cn-grid-hero  { grid-template-columns:1fr 1fr }
        .cn-grid-2     { grid-template-columns:1fr 1fr }
        .cn-grid-3     { grid-template-columns:repeat(3,1fr) }
        .cn-icon-hover:hover { background:#2a9d52 !important }
        @media(max-width:900px){
          .cn-grid-hero,.cn-grid-2,.cn-grid-3 { grid-template-columns:1fr !important }
        }
      `}</style>
    </div>
  )
}

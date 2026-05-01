"use client"

import { Navbar } from '@codenation/ui'
import { Footer } from '@codenation/ui'
import { Reveal } from '@codenation/ui'
import Link       from 'next/link'

const SERVICES = [
  {
    icon:    'M12 14l9-5-9-5-9 5 9 5zM12 14l6.16-3.422a12 12 0 0 1 .665 6.479A11.952 11.952 0 0 0 12 20.055a11.952 11.952 0 0 0-6.824-2.998 12.078 12.078 0 0 1 .665-6.479L12 14z',
    tags:    ['Upskilling', 'Digital Literacy', 'Exec Briefing'],
    title:   'Corporate Training',
    desc:    'We help teams scale technical competency through rigorous, outcome-driven programs that modernize engineering culture and leadership workflows.',
    side:    'We work with organizations to deliver tailored workshops and continuous learning pathways that align with your specific technology stack and enterprise security protocols.',
    problem: 'We help organizations eliminate technical debt caused by legacy skill sets, closing the capability gap that delays critical digital transformation.',
    stats:   [{ label: '30% Efficiency Gain', sub: 'In development cycles post-training.' }, { label: 'Staff Retention', sub: 'Higher engagement through growth.' }],
    cta:     'View Curriculum',
    flip:    false,
  },
  {
    icon:    'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
    tags:    ['Cloud Native', 'AI/ML', 'DevOps'],
    title:   'Software Development',
    desc:    'We help organizations engineer bespoke, enterprise-scale systems that power business-critical operations and long-term technical growth.',
    side:    'We help teams build high-performance, secure, and scalable architectures. We specialize in microservices, cloud migration, and seamless AI integration that drives revenue.',
    problem: 'We work with organizations to solve the bottleneck of "black box" outsourcing. We provide transparent, documented, and maintainable codebases for full internal ownership.',
    stats:   [{ label: 'Hardened Security', sub: 'SOC2 and GDPR compliant foundations.' }, { label: 'Rapid Deployment', sub: 'CI/CD pipelines built-in from day one.' }],
    cta:     'View Development Models',
    flip:    true,
  },
  {
    icon:    'M17 20h5v-2a3 3 0 0 0-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 0 1 5.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 0 1 9.288 0',
    tags:    ['Talent Pipelines', 'Co-innovation', 'CSR'],
    title:   'Programs & Partnerships',
    desc:    'We work with organizations to develop strategic ecosystems connecting industry leaders and talent pipelines for measurable co-innovation.',
    side:    'We help teams establish long-term collaborative structures that embed within your ecosystem to identify future opportunities and mitigate technical risks.',
    problem: 'We work with organizations to harmonize CSR initiatives with business development, creating a unified strategy for talent acquisition and brand equity.',
    stats:   [{ label: 'Network Access', sub: 'Direct links to emerging tech talent.' }, { label: 'Brand Equity', sub: 'Positioning as a tech industry leader.' }],
    cta:     'Inquire About Alliances',
    flip:    false,
  },
]

export default function ServicesPage() {
  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#0a0a0a' }}>
      <Navbar activePath="/services" />
      <main style={{ paddingTop:'60px' }}>

        {/* ── HERO ── */}
        <section style={{ maxWidth:'1200px', margin:'0 auto', padding:'5rem 1.5rem 3rem' }}>
          <Reveal><span style={{ fontSize:'11px', fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', color:'#1d7a3e', display:'block', marginBottom:'1rem' }}>OUR EXPERTISE</span></Reveal>
          <Reveal delay={80}><h1 style={{ fontSize:'clamp(2rem,4vw,3rem)', fontWeight:800, lineHeight:1.08, letterSpacing:'-0.025em', marginBottom:'1.25rem', maxWidth:'580px' }}>Strategic Engineering Pillars.</h1></Reveal>
          <Reveal delay={160}><p style={{ fontSize:'14px', color:'#6b7280', lineHeight:1.65, maxWidth:'520px' }}>We work with organizations to provide high-stakes corporate solutions designed for institutional trust and technical excellence. We bridge the gap between complex engineering and business goals.</p></Reveal>
        </section>

        {/* ── SERVICE BLOCKS ── */}
        <section style={{ padding:'0 1.5rem 5rem', maxWidth:'1200px', margin:'0 auto' }}>
          <div style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>
            {SERVICES.map((svc, i) => (
              <Reveal key={svc.title} delay={i * 60}>
                <div className="cn-card cn-svc-grid" style={{ border:'1px solid #e5e7eb', borderRadius:'8px', overflow:'hidden', display:'grid', gridTemplateColumns:'1fr 1fr' }}>
                  {/* Left panel */}
                  <div style={{ padding:'2rem', order: svc.flip ? 2 : 1 }}>
                    <div style={{ width:'40px', height:'40px', background:'#e6f4ec', borderRadius:'4px', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'1rem' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1d7a3e" strokeWidth="2"><path d={svc.icon}/></svg>
                    </div>
                    <h2 style={{ fontSize:'1.5rem', fontWeight:800, letterSpacing:'-0.01em', marginBottom:'0.75rem' }}>{svc.title}</h2>
                    <p style={{ fontSize:'13px', color:'#6b7280', lineHeight:1.6, marginBottom:'1rem' }}>{svc.desc}</p>
                    <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginBottom:'1.25rem' }}>
                      {svc.tags.map(tag => (
                        <span key={tag} style={{ padding:'3px 10px', background:'#f5f5f5', border:'1px solid #e5e7eb', borderRadius:'3px', fontSize:'11px', fontWeight:600, color:'#6b7280' }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                  {/* Right panel */}
                  <div style={{ padding:'2rem', background:'#f9f9f9', borderLeft:'1px solid #e5e7eb', order: svc.flip ? 1 : 2 }}>
                    <p style={{ fontSize:'13px', color:'#6b7280', lineHeight:1.6, marginBottom:'1.25rem' }}>{svc.side}</p>
                    <span style={{ fontSize:'10px', fontWeight:700, letterSpacing:'0.08em', color:'#1d7a3e', textTransform:'uppercase', display:'block', marginBottom:'6px' }}>PROBLEM SOLVED</span>
                    <p style={{ fontSize:'13px', color:'#0a0a0a', lineHeight:1.55, marginBottom:'1.25rem' }}>{svc.problem}</p>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px', marginBottom:'1.25rem' }}>
                      {svc.stats.map(s => (
                        <div key={s.label} style={{ border:'1px solid #e5e7eb', borderRadius:'4px', padding:'10px 12px', background:'#fff' }}>
                          <div style={{ display:'flex', alignItems:'center', gap:'6px', marginBottom:'4px' }}>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1d7a3e" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="9 12 12 15 16 9"/></svg>
                            <span style={{ fontSize:'12px', fontWeight:700 }}>{s.label}</span>
                          </div>
                          <p style={{ fontSize:'11px', color:'#6b7280' }}>{s.sub}</p>
                        </div>
                      ))}
                    </div>
                    <button className="cn-btn" style={{ padding:'10px 20px', background:'#1d7a3e', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'4px', border:'none', cursor:'pointer' }}
                      onMouseOver={e => (e.currentTarget as HTMLElement).style.background='#2a9d52'}
                      onMouseOut={e  => (e.currentTarget as HTMLElement).style.background='#1d7a3e'}>
                      {svc.cta}
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── DARK CTA ── */}
        <section style={{ margin:'0 1.5rem 4rem', borderRadius:'8px', background:'#0a1f14', padding:'4rem 2.5rem', display:'grid', gridTemplateColumns:'1fr auto', gap:'2rem', alignItems:'center' }} className="cn-dark-cta">
          <Reveal direction="left">
            <h2 style={{ fontSize:'1.75rem', fontWeight:800, color:'#fff', lineHeight:1.2, marginBottom:'0.5rem' }}>Ready to Engineer Your Future?</h2>
            <p style={{ fontSize:'14px', color:'rgba(255,255,255,0.6)', lineHeight:1.6 }}>We work with organizations to tackle their toughest technical challenges. Book a discovery session with our leads today.</p>
          </Reveal>
          <Reveal direction="right">
            <Link href="/contact" className="cn-btn" style={{ display:'inline-block', padding:'13px 28px', background:'#2a9d52', color:'#fff', fontSize:'14px', fontWeight:600, borderRadius:'4px', textDecoration:'none', whiteSpace:'nowrap' }}
              onMouseOver={e => e.currentTarget.style.background='#1d7a3e'}
              onMouseOut={e  => e.currentTarget.style.background='#2a9d52'}>
              Schedule a Call
            </Link>
          </Reveal>
        </section>

      </main>
      <Footer />
      <style>{`
        .cn-svc-grid { grid-template-columns:1fr 1fr }
        .cn-dark-cta { grid-template-columns:1fr auto }
        @media(max-width:900px){
          .cn-svc-grid,.cn-dark-cta { grid-template-columns:1fr!important }
        }
      `}</style>
    </div>
  )
}

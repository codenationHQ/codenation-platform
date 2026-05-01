"use client"

import { Navbar } from '@codenation/ui'
import { Footer } from '@codenation/ui'
import { Reveal } from '@codenation/ui'
import Link       from 'next/link'

const TIERS = [
  { tier:'COMMUNITY ENGAGEMENT', badge:null,        label:'Basic Support',  name:'NGO Special',  features:['Open-Source Curriculum','Community Events','Volunteer Support'],                    cta:'Join Community',         solid:false },
  { tier:'ENTERPRISE PARTNERSHIP',badge:'STRATEGIC', label:'Growth Partner', name:'Custom Tier',  features:['Full-Scale Transformation','Priority Curriculum Access','Quarterly Impact Audits'], cta:'Schedule Consultation',   solid:true  },
  { tier:'NATIONAL SCALE',        badge:null,        label:'Institutional',  name:'Advisory',     features:['Tailored Policy Support','Nationwide Program Scale','Long-term Strategic Labs'],     cta:'Request Proposal',        solid:false },
]

export default function SolutionsPage() {
  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#0a0a0a' }}>
      <Navbar activePath="/solutions" />
      <main style={{ paddingTop:'60px' }}>

        {/* ── HERO ── */}
        <section style={{ maxWidth:'1200px', margin:'0 auto', padding:'5rem 1.5rem 4rem', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'3rem', alignItems:'center' }} className="cn-g2">
          <div>
            <Reveal><span style={{ fontSize:'11px', fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', color:'#6b7280', background:'#f5f5f5', padding:'4px 10px', borderRadius:'3px', display:'inline-block', marginBottom:'1.25rem' }}>OUR STRATEGIC APPROACH</span></Reveal>
            <Reveal delay={80}><h1 style={{ fontSize:'clamp(2rem,3.5vw,2.8rem)', fontWeight:800, lineHeight:1.08, letterSpacing:'-0.025em', marginBottom:'1.25rem' }}>Solutions for Sustainable Growth.</h1></Reveal>
            <Reveal delay={160}><p style={{ fontSize:'14px', color:'#6b7280', lineHeight:1.65, maxWidth:'440px', marginBottom:'2rem' }}>We partner with institutions and organizations to bridge the technical divide, empowering your teams and communities with world-class engineering expertise.</p></Reveal>
            <Reveal delay={240}>
              <div style={{ display:'flex', gap:'12px', flexWrap:'wrap' }}>
                <Link href="#solutions" className="cn-btn" style={{ display:'inline-block', padding:'11px 22px', background:'#1d7a3e', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'4px', textDecoration:'none' }}
                  onMouseOver={e=>e.currentTarget.style.background='#2a9d52'} onMouseOut={e=>e.currentTarget.style.background='#1d7a3e'}>Explore Solutions</Link>
                <Link href="/partnerships" className="cn-btn" style={{ display:'inline-block', padding:'11px 22px', background:'#fff', color:'#0a0a0a', fontSize:'13px', fontWeight:600, borderRadius:'4px', border:'1px solid #e5e7eb', textDecoration:'none' }}
                  onMouseOver={e=>{e.currentTarget.style.borderColor='#1d7a3e';e.currentTarget.style.color='#1d7a3e'}} onMouseOut={e=>{e.currentTarget.style.borderColor='#e5e7eb';e.currentTarget.style.color='#0a0a0a'}}>Partner With Us</Link>
              </div>
            </Reveal>
          </div>
          <Reveal direction="right">
            <div style={{ position:'relative', borderRadius:'8px', minHeight:'300px', background:'#f5f5f5', border:'1px solid #e5e7eb', overflow:'hidden' }}>
              <div style={{ position:'absolute', bottom:'16px', left:'16px', background:'#1d7a3e', color:'#fff', borderRadius:'4px', padding:'8px 14px' }}>
                <div style={{ fontSize:'11px', fontWeight:600 }}>Institutional</div>
                <div style={{ fontSize:'10px', opacity:0.7, textTransform:'uppercase', letterSpacing:'0.06em' }}>TRUST &amp; ENGINEERING EXCELLENCE</div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── OUR SOLUTIONS ── */}
        <section id="solutions" style={{ borderTop:'1px solid #e5e7eb', padding:'4rem 1.5rem' }}>
          <div style={{ maxWidth:'1100px', margin:'0 auto' }}>
            <Reveal>
              <h2 style={{ fontSize:'1.6rem', fontWeight:800, letterSpacing:'-0.01em', marginBottom:'4px' }}>Our Solutions</h2>
              <p style={{ fontSize:'14px', color:'#6b7280', marginBottom:'8px' }}>Bridging gaps and building futures through targeted technical programs.</p>
              <div style={{ width:'40px', height:'3px', background:'#1d7a3e', borderRadius:'99px', marginBottom:'2.5rem' }} />
            </Reveal>

            {/* Featured card */}
            <Reveal>
              <div className="cn-card cn-g2" style={{ border:'1px solid #e5e7eb', borderRadius:'8px', overflow:'hidden', display:'grid', gridTemplateColumns:'1fr 1fr', marginBottom:'1.5rem' }}>
                <div style={{ padding:'2rem' }}>
                  <span style={{ fontSize:'10px', fontWeight:700, letterSpacing:'0.1em', color:'#1d7a3e', textTransform:'uppercase', display:'block', marginBottom:'0.75rem' }}>INSTITUTIONAL UPSKILLING</span>
                  <h3 style={{ fontSize:'1.3rem', fontWeight:800, letterSpacing:'-0.01em', marginBottom:'1rem' }}>Corporate Digital Upskilling</h3>
                  {['Cloud-Native transformation','Enterprise-grade software patterns','Scalable leadership training'].map(f=>(
                    <div key={f} style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'#6b7280', marginBottom:'6px' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1d7a3e" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="9 12 12 15 16 9"/></svg>{f}
                    </div>
                  ))}
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:'1.25rem' }}>
                    <span style={{ fontSize:'12px', color:'#6b7280' }}>Designed for Teams &amp; Leadership</span>
                    <Link href="/services" className="cn-btn" style={{ display:'inline-block', padding:'8px 16px', background:'#1d7a3e', color:'#fff', fontSize:'12px', fontWeight:600, borderRadius:'4px', textDecoration:'none' }}
                      onMouseOver={e=>e.currentTarget.style.background='#2a9d52'} onMouseOut={e=>e.currentTarget.style.background='#1d7a3e'}>View Curriculum →</Link>
                  </div>
                </div>
                <div style={{ background:'#0a1f14', padding:'2rem', display:'flex', flexDirection:'column', justifyContent:'center' }}>
                  <span style={{ fontSize:'11px', fontWeight:700, color:'#2a9d52', textTransform:'uppercase', letterSpacing:'0.06em', display:'block', marginBottom:'0.75rem' }}>WHY PARTNER WITH US</span>
                  <p style={{ fontSize:'14px', fontWeight:600, color:'#fff', marginBottom:'0.75rem' }}>Rooted in Engineering Precision.</p>
                  <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.6)', lineHeight:1.6 }}>Our curriculum is built by engineers, for engineers, ensuring every module delivers industrial-grade practical skills that drive real value.</p>
                </div>
              </div>
            </Reveal>

            {/* Two smaller */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.25rem', marginBottom:'4rem' }} className="cn-g2">
              {[
                { title:'SME Digital Transformation', desc:'We partner with small and medium enterprises to modernize their tech stacks and optimize operational efficiency.', features:['Growth-focused tech audits','Workflow automation support'], cta:'Transformation Details' },
                { title:'Youth Tech Empowerment',     desc:'We empower the next generation with future-proof technical skills, bridging the gap between education and industry.',  features:['Community-led bootcamps','Industry-recognized certification'], cta:'Impact Programs' },
              ].map((c,i)=>(
                <Reveal key={c.title} delay={i*100}>
                  <div className="cn-card" style={{ border:'1px solid #e5e7eb', borderRadius:'8px', overflow:'hidden' }}>
                    <div style={{ height:'140px', background:'linear-gradient(135deg,#1a2e20,#2d4a35)' }} />
                    <div style={{ padding:'1.5rem' }}>
                      <h3 style={{ fontSize:'15px', fontWeight:700, marginBottom:'8px' }}>{c.title}</h3>
                      <p style={{ fontSize:'13px', color:'#6b7280', lineHeight:1.6, marginBottom:'12px' }}>{c.desc}</p>
                      {c.features.map(f=>(
                        <div key={f} style={{ display:'flex', alignItems:'center', gap:'6px', fontSize:'12px', color:'#6b7280', marginBottom:'4px' }}>
                          <span style={{ color:'#1d7a3e', fontSize:'13px' }}>↗</span>{f}
                        </div>
                      ))}
                      <button className="cn-btn" style={{ marginTop:'1rem', width:'100%', padding:'10px', border:'1px solid #e5e7eb', borderRadius:'4px', fontSize:'13px', fontWeight:600, background:'#fff', cursor:'pointer' }}
                        onMouseOver={e=>{(e.currentTarget as HTMLElement).style.borderColor='#1d7a3e';(e.currentTarget as HTMLElement).style.color='#1d7a3e'}}
                        onMouseOut={e=>{(e.currentTarget as HTMLElement).style.borderColor='#e5e7eb';(e.currentTarget as HTMLElement).style.color='#0a0a0a'}}>
                        {c.cta}
                      </button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Collaboration Framework */}
            <Reveal>
              <div style={{ textAlign:'center', marginBottom:'2rem' }}>
                <h2 style={{ fontSize:'1.5rem', fontWeight:800, letterSpacing:'-0.01em', marginBottom:'6px' }}>Collaboration Framework</h2>
                <p style={{ fontSize:'14px', color:'#6b7280' }}>Choose how we can best support your mission.</p>
              </div>
            </Reveal>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.25rem' }} className="cn-g3">
              {TIERS.map((t,i)=>(
                <Reveal key={t.name} delay={i*90}>
                  <div className="cn-card" style={{ border:`1px solid ${t.solid?'#1d7a3e':'#e5e7eb'}`, borderRadius:'8px', padding:'1.5rem', display:'flex', flexDirection:'column', height:'100%', background:'#fff' }}>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'4px' }}>
                      <span style={{ fontSize:'10px', fontWeight:700, letterSpacing:'0.08em', color:'#6b7280', textTransform:'uppercase' }}>{t.tier}</span>
                      {t.badge&&<span style={{ fontSize:'10px', fontWeight:700, color:'#1d7a3e', border:'1px solid #1d7a3e', borderRadius:'3px', padding:'2px 8px' }}>{t.badge}</span>}
                    </div>
                    <p style={{ fontSize:'12px', color:'#6b7280', marginBottom:'4px' }}>{t.label}</p>
                    <h3 style={{ fontSize:'1.4rem', fontWeight:800, marginBottom:'1.25rem' }}>{t.name}</h3>
                    <ul style={{ listStyle:'none', padding:0, marginBottom:'1.5rem', flex:1 }}>
                      {t.features.map(f=>(
                        <li key={f} style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'#6b7280', marginBottom:'10px' }}>
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1d7a3e" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>{f}
                        </li>
                      ))}
                    </ul>
                    <button className="cn-btn" style={{ width:'100%', padding:'10px', fontSize:'13px', fontWeight:600, borderRadius:'4px', border:t.solid?'none':'1px solid #e5e7eb', background:t.solid?'#1d7a3e':'#fff', color:t.solid?'#fff':'#0a0a0a', cursor:'pointer' }}
                      onMouseOver={e=>{if(t.solid){(e.currentTarget as HTMLElement).style.background='#2a9d52'}else{(e.currentTarget as HTMLElement).style.borderColor='#1d7a3e';(e.currentTarget as HTMLElement).style.color='#1d7a3e'}}}
                      onMouseOut={e=>{if(t.solid){(e.currentTarget as HTMLElement).style.background='#1d7a3e'}else{(e.currentTarget as HTMLElement).style.borderColor='#e5e7eb';(e.currentTarget as HTMLElement).style.color='#0a0a0a'}}}>
                      {t.cta}
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <style>{`.cn-g2{grid-template-columns:1fr 1fr}.cn-g3{grid-template-columns:repeat(3,1fr)}@media(max-width:900px){.cn-g2,.cn-g3{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}

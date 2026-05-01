'use client'
/**
 * Sponsors — apps/lms/app/sponsors/page.tsx
 * Matches: Image 6
 *
 * Sections:
 * 1. Hero: "Partner With Us to Train Talent at Scale"
 * 2. Strategic Partnership Models (2 cards)
 * 3. Why Organizations Choose Code Nation (feature grid)
 * 4. Contact form + sidebar
 */
import { useState }  from 'react'
import { LmsNavbar } from '@codenation/ui/lms'
import { LmsFooter } from '@codenation/ui/lms'
import { Reveal }    from '@codenation/ui'
import Link          from 'next/link'

const MODELS = [
  {
    icon:'M4.318 6.318a4.5 4.5 0 0 0 0 6.364L12 20.364l7.682-7.682a4.5 4.5 0 0 0-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 0 0-6.364 0z',
    title:'Sponsorship & CSR',
    desc:'Support the next generation of developers by funding scholarships and community programs. Increase brand visibility within our elite talent community.',
    features:['Diversity & Inclusion Credits','Community Outreach Branding','Scholarship Naming Rights'],
    cta:'Learn About Sponsorship',
    solid:false,
  },
  {
    icon:'M12 2L2 7l10 5 10-5-10-5z',
    title:'Corporate Upskilling',
    desc:'Custom-built training paths for your existing engineering teams. Keep your workforce ahead of the curve with our professional curriculum.',
    features:['Custom Tech Stack Curriculum','Performance Progress Analytics','Cohort-Based Learning'],
    cta:'Request Training Deck',
    solid:true,
  },
]

const WHY = [
  { title:'Verified Talent Pipeline',    desc:'Access pre-vetted junior developers trained specifically in the technologies your organization utilizes every day.', bg:'#f8f9fa' },
  { title:'ROI Focused',                 desc:'Reduce recruitment costs by 40% and improve developer retention through dedicated career pathways.', bg:'#1a6b3a', dark:true },
  { title:'Technical Rigor',             desc:'Curriculum designed by active FAANG engineers to ensure world-class standards.', bg:'#f8f9fa' },
  { title:'Scalable Infrastructure',     desc:'Whether you need to train 10 or 1,000 developers, our LMS architecture supports global deployments with zero friction.', bg:'#f8f9fa', tags:['CLOUD READY','SSO SUPPORT'] },
]

const inp: React.CSSProperties = {
  width:'100%', padding:'11px 14px', border:'1px solid #e5e7eb',
  borderRadius:'6px', fontSize:'13.5px', color:'#111827', outline:'none',
  fontFamily:'inherit', boxSizing:'border-box', background:'#fff',
  transition:'border-color .15s',
}

export default function SponsorsPage() {
  const [form, setForm]     = useState({ firstName:'', lastName:'', email:'', org:'', type:'Sponsorship & CSR', message:'' })
  const [submitted, setSub] = useState(false)
  const [loading, setLoad]  = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setLoad(true)
    await fetch('/api/partnerships', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ orgName:form.org, contactName:`${form.firstName} ${form.lastName}`, contactEmail:form.email, goals:form.message }) })
    setLoad(false); setSub(true)
  }

  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#111827' }}>
      <LmsNavbar activePath="/lms/sponsors" />
      <main style={{ paddingTop:'56px' }}>

        {/* ── HERO ── */}
        <section style={{ maxWidth:'1280px', margin:'0 auto', padding:'4rem 1.5rem 3rem', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'3rem', alignItems:'center' }} className="lms-g2">
          <div>
            <Reveal><span style={{ fontSize:'11px', fontWeight:700, letterSpacing:'0.1em', color:'#6b7280', textTransform:'uppercase', display:'block', marginBottom:'1rem' }}>FOR ORGANIZATIONS</span></Reveal>
            <Reveal delay={80}><h1 style={{ fontSize:'clamp(1.75rem,3.5vw,2.6rem)', fontWeight:800, color:'#111827', lineHeight:1.1, letterSpacing:'-0.02em', marginBottom:'1rem' }}>Partner With Us to Train Talent at Scale</h1></Reveal>
            <Reveal delay={160}><p style={{ fontSize:'14px', color:'#6b7280', lineHeight:1.65, maxWidth:'460px', marginBottom:'2rem' }}>Empower your workforce with custom technical curricula and tap into our pipeline of world-class engineering talent. We build the bridge between corporate needs and technical proficiency.</p></Reveal>
            <Reveal delay={240}>
              <div style={{ display:'flex', gap:'12px' }}>
                <Link href="#contact" className="cn-btn" style={{ display:'inline-block', padding:'11px 22px', background:'#1a6b3a', color:'#fff', fontSize:'14px', fontWeight:600, borderRadius:'6px', textDecoration:'none' }}
                  onMouseOver={e=>e.currentTarget.style.background='#155a30'} onMouseOut={e=>e.currentTarget.style.background='#1a6b3a'}>Become a Partner</Link>
                <button className="cn-btn" style={{ padding:'11px 22px', background:'#fff', color:'#111827', fontSize:'14px', fontWeight:600, borderRadius:'6px', border:'1px solid #e5e7eb', cursor:'pointer' }}
                  onMouseOver={e=>{(e.currentTarget as HTMLElement).style.borderColor='#1a6b3a';(e.currentTarget as HTMLElement).style.color='#1a6b3a'}} onMouseOut={e=>{(e.currentTarget as HTMLElement).style.borderColor='#e5e7eb';(e.currentTarget as HTMLElement).style.color='#111827'}}>Explore Models</button>
              </div>
            </Reveal>
          </div>
          <Reveal direction="right">
            <div style={{ borderRadius:'8px', overflow:'hidden', minHeight:'280px', background:'linear-gradient(135deg,#1a2e20,#2d4a35)' }} />
          </Reveal>
        </section>

        {/* ── MODELS ── */}
        <section style={{ padding:'4rem 1.5rem', background:'#f8f9fa' }}>
          <div style={{ maxWidth:'1100px', margin:'0 auto' }}>
            <Reveal>
              <div style={{ textAlign:'center', marginBottom:'2.5rem' }}>
                <h2 style={{ fontSize:'1.5rem', fontWeight:800, letterSpacing:'-0.01em', marginBottom:'8px' }}>Strategic Partnership Models</h2>
                <p style={{ fontSize:'14px', color:'#6b7280', maxWidth:'440px', margin:'0 auto' }}>Choose the model that best fits your organizational goals, from infrastructure sponsorship to direct workforce training.</p>
              </div>
            </Reveal>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.25rem' }} className="lms-g2">
              {MODELS.map((m,i)=>(
                <Reveal key={m.title} delay={i*100}>
                  <div className="cn-card" style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1.75rem', background:'#fff' }}>
                    <div style={{ width:'40px', height:'40px', background:m.solid?'#f3f4f6':'#e8f5ee', borderRadius:'6px', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'1rem' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={m.solid?'#374151':'#1a6b3a'} strokeWidth="2"><path d={m.icon}/></svg>
                    </div>
                    <h3 style={{ fontSize:'1rem', fontWeight:800, marginBottom:'8px' }}>{m.title}</h3>
                    <p style={{ fontSize:'13px', color:'#6b7280', lineHeight:1.6, marginBottom:'1rem' }}>{m.desc}</p>
                    {m.features.map(f=>(
                      <div key={f} style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'13px', color:'#374151', marginBottom:'6px' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a6b3a" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="9 12 12 15 16 9"/></svg>{f}
                      </div>
                    ))}
                    <button className="cn-btn" style={{ marginTop:'1.25rem', width:'100%', padding:'10px', border:`1px solid ${m.solid?'#374151':'#e5e7eb'}`, borderRadius:'6px', background:m.solid?'#374151':'#fff', color:m.solid?'#fff':'#374151', fontSize:'13px', fontWeight:600, cursor:'pointer' }}
                      onMouseOver={e=>{(e.currentTarget as HTMLElement).style.background=m.solid?'#1f2937':'#f9fafb'}} onMouseOut={e=>{(e.currentTarget as HTMLElement).style.background=m.solid?'#374151':'#fff'}}>
                      {m.cta}
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHY ── */}
        <section style={{ padding:'4rem 1.5rem', maxWidth:'1100px', margin:'0 auto' }}>
          <Reveal>
            <h2 style={{ fontSize:'1.5rem', fontWeight:800, letterSpacing:'-0.01em', marginBottom:'8px' }}>Why Organizations Choose Code Nation</h2>
            <p style={{ fontSize:'14px', color:'#6b7280', marginBottom:'6px' }}>We deliver measurable impact through technical rigor and a focus on industry-ready skills.</p>
            <div style={{ fontSize:'12px', fontWeight:700, color:'#1a6b3a', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:'2rem' }}>PARTNER BENEFITS</div>
          </Reveal>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }} className="lms-g2">
            {WHY.map((w,i)=>(
              <Reveal key={w.title} delay={i*80}>
                <div className="cn-card" style={{ background:w.bg, border:w.dark?'none':'1px solid #e5e7eb', borderRadius:'8px', padding:'1.75rem', minHeight:'160px', display:'flex', flexDirection:'column', justifyContent:'flex-end' }}>
                  {w.dark ? (
                    <>
                      <div style={{ width:'32px', height:'32px', background:'rgba(255,255,255,0.2)', borderRadius:'6px', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'10px' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                      </div>
                      <h3 style={{ fontSize:'1rem', fontWeight:800, color:'#fff', marginBottom:'6px' }}>{w.title}</h3>
                      <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.75)', lineHeight:1.55 }}>{w.desc}</p>
                    </>
                  ) : (
                    <>
                      <h3 style={{ fontSize:'1rem', fontWeight:700, color:'#111827', marginBottom:'6px' }}>{w.title}</h3>
                      <p style={{ fontSize:'13px', color:'#6b7280', lineHeight:1.55, marginBottom: w.tags ? '10px' : 0 }}>{w.desc}</p>
                      {w.tags && (
                        <div style={{ display:'flex', gap:'6px' }}>
                          {w.tags.map(t=>(
                            <span key={t} style={{ fontSize:'10px', fontWeight:700, background:'#e8f5ee', color:'#166534', padding:'3px 8px', borderRadius:'3px', letterSpacing:'0.04em' }}>{t}</span>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── CONTACT FORM ── */}
        <section id="contact" style={{ padding:'4rem 1.5rem', background:'#f8f9fa' }}>
          <div style={{ maxWidth:'1100px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'3rem', alignItems:'start' }} className="lms-g2">
            <Reveal direction="left">
              <div>
                <h2 style={{ fontSize:'1.6rem', fontWeight:800, letterSpacing:'-0.01em', marginBottom:'1rem' }}>Let's Build the Future Together</h2>
                <p style={{ fontSize:'14px', color:'#6b7280', lineHeight:1.65, marginBottom:'1.5rem' }}>Our partnership leads are ready to design a custom engagement strategy for your organization. Share a few details and we'll reach out within one business day.</p>
                {[
                  { icon:'M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z', label:'Direct Communication', val:'partnerships@codenation.org' },
                  { icon:'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z', label:'Global Headquarters', val:'Tech Plaza, Building 4, Austin, TX' },
                ].map(c=>(
                  <div key={c.label} style={{ display:'flex', gap:'12px', marginBottom:'1rem', alignItems:'flex-start' }}>
                    <div style={{ width:'32px', height:'32px', background:'#e8f5ee', borderRadius:'6px', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1a6b3a" strokeWidth="2"><path d={c.icon}/></svg>
                    </div>
                    <div>
                      <div style={{ fontSize:'12px', fontWeight:700, marginBottom:'2px' }}>{c.label}</div>
                      <div style={{ fontSize:'13px', color:'#6b7280' }}>{c.val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal direction="right">
              <div style={{ background:'#fff', border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1.75rem' }}>
                {submitted ? (
                  <div style={{ textAlign:'center', padding:'2rem 0' }}>
                    <div style={{ width:'48px', height:'48px', background:'#e8f5ee', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1rem' }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a6b3a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <h3 style={{ fontSize:'16px', fontWeight:700, marginBottom:'6px' }}>Inquiry submitted!</h3>
                    <p style={{ fontSize:'13px', color:'#6b7280' }}>Our partnership team will reach out within one business day.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                      <div>
                        <label style={{ fontSize:'10px', fontWeight:700, letterSpacing:'0.06em', color:'#374151', textTransform:'uppercase', display:'block', marginBottom:'5px' }}>FIRST NAME</label>
                        <input type="text" required placeholder="Jane" value={form.firstName} onChange={e=>setForm(f=>({...f,firstName:e.target.value}))} style={inp} onFocus={e=>e.currentTarget.style.borderColor='#1a6b3a'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                      </div>
                      <div>
                        <label style={{ fontSize:'10px', fontWeight:700, letterSpacing:'0.06em', color:'#374151', textTransform:'uppercase', display:'block', marginBottom:'5px' }}>LAST NAME</label>
                        <input type="text" required placeholder="Doe" value={form.lastName} onChange={e=>setForm(f=>({...f,lastName:e.target.value}))} style={inp} onFocus={e=>e.currentTarget.style.borderColor='#1a6b3a'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize:'10px', fontWeight:700, letterSpacing:'0.06em', color:'#374151', textTransform:'uppercase', display:'block', marginBottom:'5px' }}>WORK EMAIL</label>
                      <input type="email" required placeholder="jane@company.com" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} style={inp} onFocus={e=>e.currentTarget.style.borderColor='#1a6b3a'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                    </div>
                    <div>
                      <label style={{ fontSize:'10px', fontWeight:700, letterSpacing:'0.06em', color:'#374151', textTransform:'uppercase', display:'block', marginBottom:'5px' }}>ORGANIZATION</label>
                      <input type="text" required placeholder="Tech Global Inc." value={form.org} onChange={e=>setForm(f=>({...f,org:e.target.value}))} style={inp} onFocus={e=>e.currentTarget.style.borderColor='#1a6b3a'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                    </div>
                    <div>
                      <label style={{ fontSize:'10px', fontWeight:700, letterSpacing:'0.06em', color:'#374151', textTransform:'uppercase', display:'block', marginBottom:'5px' }}>PARTNERSHIP TYPE</label>
                      <select value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))} style={{ ...inp, appearance:'none' as any }}>
                        <option>Sponsorship &amp; CSR</option>
                        <option>Corporate Upskilling</option>
                        <option>Talent Pipeline</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize:'10px', fontWeight:700, letterSpacing:'0.06em', color:'#374151', textTransform:'uppercase', display:'block', marginBottom:'5px' }}>MESSAGE</label>
                      <textarea rows={3} placeholder="How can we help you scale your technical talent?" value={form.message} onChange={e=>setForm(f=>({...f,message:e.target.value}))}
                        style={{ ...inp, resize:'vertical', lineHeight:1.6 }} onFocus={e=>e.currentTarget.style.borderColor='#1a6b3a'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                    </div>
                    <button type="submit" className="cn-btn" style={{ padding:'13px', background:'#1a6b3a', color:'#fff', fontSize:'14px', fontWeight:700, borderRadius:'6px', border:'none', cursor:'pointer' }}
                      onMouseOver={e=>(e.currentTarget as HTMLElement).style.background='#155a30'} onMouseOut={e=>(e.currentTarget as HTMLElement).style.background='#1a6b3a'}>
                      {loading ? 'Submitting…' : 'Submit Partnership Inquiry'}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </section>

      </main>
      <LmsFooter />
      <style>{`.lms-g2{grid-template-columns:1fr 1fr}@media(max-width:900px){.lms-g2{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}

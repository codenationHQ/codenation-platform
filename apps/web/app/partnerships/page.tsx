'use client'
import { Navbar }   from '@codenation/ui'
import { Footer }   from '@codenation/ui'
import { Reveal }   from '@codenation/ui'
import { useState } from 'react'

export default function PartnershipsPage() {
  const [form, setForm]       = useState({ name:'', org:'', email:'', objectives:'' })
  const [submitted, setSub]   = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await fetch('/api/partnerships', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ orgName:form.org, contactName:form.name, contactEmail:form.email, goals:form.objectives }) })
    setLoading(false); setSub(true)
  }

  const inp: React.CSSProperties = { width:'100%', padding:'10px 12px', border:'1px solid #e5e7eb', borderRadius:'4px', fontSize:'13px', color:'#0a0a0a', outline:'none', fontFamily:'inherit', boxSizing:'border-box', transition:'border-color .15s' }

  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#0a0a0a' }}>
      <Navbar activePath="/partnerships" />
      <main style={{ paddingTop:'60px' }}>
        <section style={{ maxWidth:'1100px', margin:'0 auto', padding:'5rem 1.5rem' }}>

          <Reveal>
            <h1 style={{ fontSize:'clamp(2rem,3.5vw,2.5rem)', fontWeight:800, letterSpacing:'-0.02em', marginBottom:'10px' }}>Partner with Code Nation.</h1>
            <p style={{ fontSize:'14px', color:'#6b7280', lineHeight:1.65, maxWidth:'500px', marginBottom:'3rem' }}>Establishing strategic alliances to drive engineering excellence and digital transformation for institutions worldwide.</p>
          </Reveal>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 360px', gap:'2rem', alignItems:'start' }} className="cn-pg">

            {/* ── FORM ── */}
            <Reveal direction="left">
              <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'2rem' }}>
                <h2 style={{ fontSize:'1.3rem', fontWeight:800, marginBottom:'1.5rem' }}>Partnership Inquiry</h2>
                {submitted ? (
                  <div style={{ textAlign:'center', padding:'2rem 0' }}>
                    <div style={{ width:'48px', height:'48px', background:'#e6f4ec', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1rem' }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1d7a3e" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <h3 style={{ fontSize:'16px', fontWeight:700, marginBottom:'6px' }}>Proposal submitted!</h3>
                    <p style={{ fontSize:'13px', color:'#6b7280' }}>Our partnerships team will reach out within 2 business days.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem' }}>
                      <div>
                        <label style={{ fontSize:'11px', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', display:'block', marginBottom:'6px' }}>REPRESENTATIVE NAME</label>
                        <input type="text" placeholder="Full Name" required value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} style={inp}
                          onFocus={e=>e.currentTarget.style.borderColor='#1d7a3e'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                      </div>
                      <div>
                        <label style={{ fontSize:'11px', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', display:'block', marginBottom:'6px' }}>INSTITUTION / ORGANIZATION</label>
                        <input type="text" placeholder="Company Name" required value={form.org} onChange={e=>setForm(f=>({...f,org:e.target.value}))} style={inp}
                          onFocus={e=>e.currentTarget.style.borderColor='#1d7a3e'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                      </div>
                    </div>
                    <div style={{ marginBottom:'1rem' }}>
                      <label style={{ fontSize:'11px', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', display:'block', marginBottom:'6px' }}>PROFESSIONAL EMAIL</label>
                      <input type="email" placeholder="email@organization.com" required value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} style={inp}
                        onFocus={e=>e.currentTarget.style.borderColor='#1d7a3e'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                    </div>
                    <div style={{ marginBottom:'1.5rem' }}>
                      <label style={{ fontSize:'11px', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', display:'block', marginBottom:'6px' }}>COLLABORATION OBJECTIVES</label>
                      <textarea rows={4} placeholder="Briefly describe your institutional goals and how our partnership can support them." required value={form.objectives} onChange={e=>setForm(f=>({...f,objectives:e.target.value}))}
                        style={{ ...inp, resize:'vertical', lineHeight:1.6 }}
                        onFocus={e=>e.currentTarget.style.borderColor='#1d7a3e'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                    </div>
                    <button type="submit" className="cn-btn" style={{ width:'100%', padding:'13px', background:'#1d7a3e', color:'#fff', fontSize:'14px', fontWeight:600, borderRadius:'4px', border:'none', cursor:'pointer' }}
                      onMouseOver={e=>(e.currentTarget as HTMLElement).style.background='#2a9d52'} onMouseOut={e=>(e.currentTarget as HTMLElement).style.background='#1d7a3e'}>
                      {loading ? 'Submitting…' : 'Submit Proposal'}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>

            {/* ── SIDEBAR ── */}
            <div style={{ display:'flex', flexDirection:'column', gap:'1.25rem' }}>
              <Reveal direction="right">
                <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1.5rem' }}>
                  <h2 style={{ fontSize:'1.1rem', fontWeight:800, marginBottom:'1.25rem' }}>Institutional Relations</h2>
                  {[
                    { icon:'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 7v.01M12 11a2 2 0 0 0 2 2h1', label:'Global Headquarters', val:'Level 24, The Shard\n32 London Bridge St, London SE1 9SG' },
                    { icon:'M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z', label:'Partnership Desk', val:'+44 (0) 20 7946 0123' },
                    { icon:'M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z', label:'Strategic Inquiries', val:'partnerships@codenation.com' },
                  ].map(item=>(
                    <div key={item.label} style={{ display:'flex', gap:'10px', marginBottom:'14px' }}>
                      <div style={{ width:'32px', height:'32px', background:'#e6f4ec', borderRadius:'4px', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1d7a3e" strokeWidth="2"><path d={item.icon}/></svg>
                      </div>
                      <div>
                        <div style={{ fontSize:'12px', fontWeight:700, marginBottom:'2px' }}>{item.label}</div>
                        <div style={{ fontSize:'12px', color:'#6b7280', whiteSpace:'pre-line' }}>{item.val}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal direction="right" delay={100}>
                <div style={{ borderRadius:'8px', background:'#0a1f14', padding:'1.5rem' }}>
                  <h2 style={{ fontSize:'1.1rem', fontWeight:800, color:'#fff', marginBottom:'8px' }}>Partner With Us</h2>
                  <p style={{ fontSize:'13px', color:'#2a9d52', lineHeight:1.55, marginBottom:'1.25rem' }}>Initiate a formal discovery session with our Director of Strategic Partnerships.</p>
                  <button className="cn-btn" style={{ padding:'9px 18px', background:'#2a9d52', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'4px', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:'6px' }}
                    onMouseOver={e=>(e.currentTarget as HTMLElement).style.background='#1d7a3e'} onMouseOut={e=>(e.currentTarget as HTMLElement).style.background='#2a9d52'}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    Schedule Briefing
                  </button>
                </div>
              </Reveal>

              <Reveal direction="right" delay={180}>
                <div style={{ display:'flex', gap:'1rem', padding:'0.5rem 0' }}>
                  {['LinkedIn','GitHub','Twitter'].map(s=>(
                    <a key={s} href="#" style={{ fontSize:'13px', color:'#6b7280', textDecoration:'none', display:'flex', alignItems:'center', gap:'4px', transition:'color .15s' }}
                      onMouseOver={e=>e.currentTarget.style.color='#1d7a3e'} onMouseOut={e=>e.currentTarget.style.color='#6b7280'}>
                      {s}
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Map placeholder */}
          <Reveal>
            <div style={{ marginTop:'2rem', borderRadius:'8px', overflow:'hidden', border:'1px solid #e5e7eb', position:'relative', minHeight:'280px', background:'#e8e8e8' }}>
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,#d0d0d0 25%,#c0c0c0 50%,#d0d0d0 75%)', backgroundSize:'400% 400%' }} />
              <div style={{ position:'absolute', bottom:'16px', left:'16px', background:'#fff', borderRadius:'4px', padding:'8px 12px', display:'flex', alignItems:'center', gap:'6px', boxShadow:'0 2px 8px rgba(0,0,0,.1)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1d7a3e" strokeWidth="2"><circle cx="12" cy="10" r="3"/><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/></svg>
                <span style={{ fontSize:'12px', fontWeight:600 }}>Code Nation Global HQ</span>
              </div>
            </div>
          </Reveal>

        </section>
      </main>
      <Footer />
      <style>{`.cn-pg{grid-template-columns:1fr 360px}@media(max-width:900px){.cn-pg{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}

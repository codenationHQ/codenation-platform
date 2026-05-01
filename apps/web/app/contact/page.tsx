'use client'
import { Navbar }   from '@codenation/ui'
import { Footer }   from '@codenation/ui'
import { Reveal }   from '@codenation/ui'
import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm]     = useState({ name:'', email:'', org:'', message:'' })
  const [done, setDone]     = useState(false)
  const [loading, setLoad]  = useState(false)

  const inp: React.CSSProperties = {
    width:'100%', padding:'10px 12px', border:'1px solid #e5e7eb', borderRadius:'4px',
    fontSize:'13px', color:'#0a0a0a', outline:'none', fontFamily:'inherit',
    boxSizing:'border-box', transition:'border-color .15s',
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setLoad(true)
    await new Promise(r => setTimeout(r, 800))
    setLoad(false); setDone(true)
  }

  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#0a0a0a' }}>
      <Navbar activePath="/contact" />
      <main style={{ paddingTop:'60px' }}>
        <section style={{ maxWidth:'900px', margin:'0 auto', padding:'5rem 1.5rem' }}>

          <Reveal>
            <h1 style={{ fontSize:'clamp(2rem,3.5vw,2.5rem)', fontWeight:800, letterSpacing:'-0.02em', marginBottom:'8px' }}>Work With Us.</h1>
            <p style={{ fontSize:'14px', color:'#6b7280', lineHeight:1.65, maxWidth:'480px', marginBottom:'3rem' }}>Tell us about your project or institution. Our team will get back to you within one business day.</p>
          </Reveal>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 320px', gap:'2.5rem', alignItems:'start' }} className="cn-cg">
            <Reveal direction="left">
              <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'2rem' }}>
                {done ? (
                  <div style={{ textAlign:'center', padding:'3rem 0' }}>
                    <div style={{ width:'56px', height:'56px', background:'#e6f4ec', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1rem' }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1d7a3e" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <h3 style={{ fontSize:'18px', fontWeight:800, marginBottom:'8px' }}>Message received!</h3>
                    <p style={{ fontSize:'14px', color:'#6b7280' }}>We'll be in touch within one business day.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                      <div>
                        <label style={{ fontSize:'11px', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', display:'block', marginBottom:'6px' }}>YOUR NAME</label>
                        <input type="text" required placeholder="Full name" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} style={inp}
                          onFocus={e=>e.currentTarget.style.borderColor='#1d7a3e'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                      </div>
                      <div>
                        <label style={{ fontSize:'11px', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', display:'block', marginBottom:'6px' }}>ORGANIZATION</label>
                        <input type="text" placeholder="Company / Institution" value={form.org} onChange={e=>setForm(f=>({...f,org:e.target.value}))} style={inp}
                          onFocus={e=>e.currentTarget.style.borderColor='#1d7a3e'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize:'11px', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', display:'block', marginBottom:'6px' }}>EMAIL</label>
                      <input type="email" required placeholder="email@organization.com" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} style={inp}
                        onFocus={e=>e.currentTarget.style.borderColor='#1d7a3e'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                    </div>
                    <div>
                      <label style={{ fontSize:'11px', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase', display:'block', marginBottom:'6px' }}>MESSAGE</label>
                      <textarea rows={5} required placeholder="Tell us about your goals and how we can help..." value={form.message} onChange={e=>setForm(f=>({...f,message:e.target.value}))}
                        style={{ ...inp, resize:'vertical', lineHeight:1.6 }}
                        onFocus={e=>e.currentTarget.style.borderColor='#1d7a3e'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
                    </div>
                    <button type="submit" className="cn-btn" style={{ padding:'13px', background:'#1d7a3e', color:'#fff', fontSize:'14px', fontWeight:600, borderRadius:'4px', border:'none', cursor:'pointer' }}
                      onMouseOver={e=>(e.currentTarget as HTMLElement).style.background='#2a9d52'} onMouseOut={e=>(e.currentTarget as HTMLElement).style.background='#1d7a3e'}>
                      {loading ? 'Sending…' : 'Send Message'}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>

            <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
              <Reveal direction="right">
                <div style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1.5rem' }}>
                  <h3 style={{ fontSize:'14px', fontWeight:700, marginBottom:'1rem' }}>Get in Touch</h3>
                  {[
                    { label:'Email',    val:'hello@codenation.com' },
                    { label:'Phone',    val:'+234 800 000 0000'    },
                    { label:'Location', val:'Lagos, Nigeria'       },
                  ].map(i=>(
                    <div key={i.label} style={{ marginBottom:'10px' }}>
                      <div style={{ fontSize:'11px', fontWeight:700, color:'#6b7280', letterSpacing:'0.06em', textTransform:'uppercase', marginBottom:'2px' }}>{i.label}</div>
                      <div style={{ fontSize:'13px', fontWeight:500 }}>{i.val}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal direction="right" delay={80}>
                <div style={{ background:'#0a1f14', borderRadius:'8px', padding:'1.5rem' }}>
                  <h3 style={{ fontSize:'14px', fontWeight:700, color:'#fff', marginBottom:'8px' }}>Schedule a Call</h3>
                  <p style={{ fontSize:'13px', color:'rgba(255,255,255,0.6)', lineHeight:1.55, marginBottom:'1rem' }}>Book a 30-min discovery session with one of our leads.</p>
                  <button className="cn-btn" style={{ padding:'9px 16px', background:'#2a9d52', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'4px', border:'none', cursor:'pointer' }}
                    onMouseOver={e=>(e.currentTarget as HTMLElement).style.background='#1d7a3e'} onMouseOut={e=>(e.currentTarget as HTMLElement).style.background='#2a9d52'}>
                    Book a Session
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <style>{`.cn-cg{grid-template-columns:1fr 320px}@media(max-width:900px){.cn-cg{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}

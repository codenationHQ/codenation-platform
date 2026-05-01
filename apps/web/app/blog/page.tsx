'use client'
import { Navbar }   from '@codenation/ui'
import { Footer }   from '@codenation/ui'
import { Reveal }   from '@codenation/ui'
import Link         from 'next/link'
import { useState } from 'react'

const CATS   = ['All Insights','Training','Tech Trends','Digital Transformation','Engineering Excellence']
const POSTS  = [
  { cat:'TECH TRENDS',           date:'May 20, 2024', title:'Microservices vs. Monoliths: The 2024 Verdict',       excerpt:'Evaluating the true cost of architectural complexity in the era of serverless and containerization. When to pivot and when to stay.', author:'David Chen',    grad:'linear-gradient(135deg,#0a2a1a,#1a4a2a)' },
  { cat:'TRAINING',              date:'May 15, 2024', title:'Building a Culture of Continuous Upskilling',         excerpt:'How Code Nation\'s internal curriculum increased developer retention by 40% and accelerated delivery cycles across three enterprise clients.',       author:'Sarah Jenkins', grad:'linear-gradient(135deg,#0a1a2e,#1a3a5a)' },
  { cat:'DIGITAL TRANSFORMATION',date:'May 12, 2024', title:'Legacy Migration: A Case Study in Finance',           excerpt:'A deep dive into migrating a 30-year-old COBOL system to a cloud-native AWS architecture without a single minute of unplanned downtime.',      author:'Marcus Thorne', grad:'linear-gradient(135deg,#1a1a0a,#3a3a1a)' },
]
const NEWS   = [
  { num:'01', title:'Major Security Patch Issued for Kubernetes clusters.', source:'TechCrunch', ago:'2 hours ago' },
  { num:'02', title:'NVIDIA announces next-generation Blackwell chips for LLM training.', source:'The Verge', ago:'5 hours ago' },
]

export default function BlogPage() {
  const [activeCat, setActiveCat] = useState('All Insights')
  const [search,    setSearch]    = useState('')
  const [email,     setEmail]     = useState('')
  const [subbed,    setSubbed]    = useState(false)

  const shown = POSTS.filter(p => {
    const catMatch = activeCat === 'All Insights' || p.cat === activeCat.toUpperCase()
    const srchMatch = !search || p.title.toLowerCase().includes(search.toLowerCase())
    return catMatch && srchMatch
  })

  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#0a0a0a' }}>
      <Navbar activePath="/blog" />
      <main style={{ paddingTop:'60px' }}>

        {/* ── FEATURED HEADER ── */}
        <section style={{ maxWidth:'1100px', margin:'0 auto', padding:'5rem 1.5rem 3rem', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'3rem', alignItems:'center' }} className="cn-g2">
          <div>
            <Reveal><span style={{ fontSize:'11px', fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', background:'#f5f5f5', border:'1px solid #e5e7eb', padding:'4px 10px', borderRadius:'3px', display:'inline-block', marginBottom:'1rem' }}>FEATURED WHITE PAPER</span></Reveal>
            <Reveal delay={80}><h1 style={{ fontSize:'clamp(1.75rem,3.5vw,2.5rem)', fontWeight:800, lineHeight:1.1, letterSpacing:'-0.02em', marginBottom:'1rem' }}>The Future of AI in Enterprise Engineering</h1></Reveal>
            <Reveal delay={160}><p style={{ fontSize:'14px', color:'#6b7280', lineHeight:1.65, marginBottom:'1.5rem' }}>Discover how Large Language Models are reshaping the software development lifecycle for Fortune 500 companies in 2024.</p></Reveal>
            <Reveal delay={240}>
              <div style={{ display:'flex', alignItems:'center', gap:'1.5rem', flexWrap:'wrap' }}>
                <Link href="#" className="cn-btn" style={{ display:'inline-flex', alignItems:'center', gap:'6px', padding:'10px 20px', background:'#1d7a3e', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'4px', textDecoration:'none' }}
                  onMouseOver={e=>e.currentTarget.style.background='#2a9d52'} onMouseOut={e=>e.currentTarget.style.background='#1d7a3e'}>
                  Read Now →
                </Link>
                <span style={{ fontSize:'12px', color:'#6b7280' }}>12 Min Read · May 24, 2024</span>
              </div>
            </Reveal>
          </div>
          <Reveal direction="right">
            <div style={{ borderRadius:'8px', overflow:'hidden', minHeight:'280px', background:'linear-gradient(135deg,#0a1f14,#1a3825)' }} />
          </Reveal>
        </section>

        {/* ── FILTER + SEARCH ── */}
        <div style={{ borderTop:'1px solid #e5e7eb', borderBottom:'1px solid #e5e7eb', padding:'1rem 1.5rem' }}>
          <div style={{ maxWidth:'1100px', margin:'0 auto', display:'flex', alignItems:'center', gap:'1rem', flexWrap:'wrap', justifyContent:'space-between' }}>
            <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
              {CATS.map(c=>(
                <button key={c} onClick={()=>setActiveCat(c)} className="cn-btn"
                  style={{ padding:'6px 14px', fontSize:'12px', fontWeight:600, borderRadius:'4px', border:`1px solid ${activeCat===c?'#1d7a3e':'#e5e7eb'}`, background:activeCat===c?'#1d7a3e':'#fff', color:activeCat===c?'#fff':'#6b7280', cursor:'pointer' }}>
                  {c}
                </button>
              ))}
            </div>
            <div style={{ position:'relative' }}>
              <svg style={{ position:'absolute', left:'10px', top:'50%', transform:'translateY(-50%)' }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Search insights..." value={search} onChange={e=>setSearch(e.target.value)}
                style={{ padding:'7px 12px 7px 32px', border:'1px solid #e5e7eb', borderRadius:'4px', fontSize:'12px', width:'200px', outline:'none', fontFamily:'inherit' }}
                onFocus={e=>e.currentTarget.style.borderColor='#1d7a3e'} onBlur={e=>e.currentTarget.style.borderColor='#e5e7eb'} />
            </div>
          </div>
        </div>

        {/* ── POSTS GRID ── */}
        <section style={{ maxWidth:'1100px', margin:'0 auto', padding:'3rem 1.5rem' }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.5rem', marginBottom:'4rem' }} className="cn-g3">
            {shown.map((p,i)=>(
              <Reveal key={p.title} delay={i*80}>
                <div className="cn-card" style={{ border:'1px solid #e5e7eb', borderRadius:'8px', overflow:'hidden' }}>
                  <div style={{ height:'160px', background:p.grad }} />
                  <div style={{ padding:'1.25rem' }}>
                    <div style={{ display:'flex', gap:'8px', alignItems:'center', marginBottom:'10px' }}>
                      <span style={{ fontSize:'10px', fontWeight:700, letterSpacing:'0.08em', color:'#1d7a3e', textTransform:'uppercase' }}>{p.cat}</span>
                      <span style={{ fontSize:'11px', color:'#9ca3af' }}>· {p.date}</span>
                    </div>
                    <h3 style={{ fontSize:'15px', fontWeight:800, lineHeight:1.25, marginBottom:'8px', letterSpacing:'-0.01em' }}>{p.title}</h3>
                    <p style={{ fontSize:'12.5px', color:'#6b7280', lineHeight:1.55, marginBottom:'1rem' }}>{p.excerpt}</p>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                      <div style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                        <div style={{ width:'24px', height:'24px', borderRadius:'50%', background:'#e6f4ec', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'10px', fontWeight:700, color:'#1d7a3e' }}>
                          {p.author[0]}
                        </div>
                        <span style={{ fontSize:'12px', color:'#6b7280' }}>{p.author}</span>
                      </div>
                      <Link href="#" style={{ fontSize:'12px', fontWeight:600, color:'#1d7a3e', textDecoration:'none' }}
                        onMouseOver={e=>e.currentTarget.style.textDecoration='underline'} onMouseOut={e=>e.currentTarget.style.textDecoration='none'}>
                        Read Story →
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Newsletter */}
          <Reveal>
            <div style={{ borderRadius:'8px', background:'#0a1f14', padding:'3rem 2.5rem', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2rem', alignItems:'center', marginBottom:'4rem' }} className="cn-g2">
              <div>
                <p style={{ fontSize:'13px', color:'#2a9d52', fontWeight:600, marginBottom:'6px' }}>Stay ahead of the curve</p>
                <p style={{ fontSize:'14px', color:'rgba(255,255,255,0.8)', lineHeight:1.6 }}>Get the latest engineering insights and tech reports delivered to your inbox every Tuesday.</p>
              </div>
              <div>
                {subbed ? (
                  <p style={{ fontSize:'14px', color:'#2a9d52', fontWeight:600 }}>You're subscribed! ✓</p>
                ) : (
                  <div style={{ display:'flex', gap:'8px' }}>
                    <input type="email" placeholder="Enter your work email" value={email} onChange={e=>setEmail(e.target.value)}
                      style={{ flex:1, padding:'10px 12px', borderRadius:'4px', border:'1px solid rgba(255,255,255,0.15)', background:'rgba(255,255,255,0.08)', color:'#fff', fontSize:'13px', outline:'none', fontFamily:'inherit' }} />
                    <button className="cn-btn" onClick={()=>email&&setSubbed(true)}
                      style={{ padding:'10px 20px', background:'#2a9d52', color:'#fff', fontSize:'13px', fontWeight:600, borderRadius:'4px', border:'none', cursor:'pointer', whiteSpace:'nowrap' }}
                      onMouseOver={e=>(e.currentTarget as HTMLElement).style.background='#1d7a3e'} onMouseOut={e=>(e.currentTarget as HTMLElement).style.background='#2a9d52'}>
                      Subscribe
                    </button>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Latest news */}
          <Reveal>
            <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'1.25rem' }}>
              <div style={{ width:'16px', height:'16px', background:'#1d7a3e', borderRadius:'2px' }} />
              <span style={{ fontSize:'11px', fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase' }}>LATEST INDUSTRY NEWS</span>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }} className="cn-g2">
              {NEWS.map(n=>(
                <div key={n.num} style={{ display:'flex', gap:'1rem', padding:'1rem 0', borderBottom:'1px solid #e5e7eb' }}>
                  <span style={{ fontSize:'1.1rem', fontWeight:800, color:'#e5e7eb', flexShrink:0, lineHeight:1 }}>{n.num}</span>
                  <div>
                    <p style={{ fontSize:'14px', fontWeight:600, lineHeight:1.35, marginBottom:'4px' }}>{n.title}</p>
                    <p style={{ fontSize:'12px', color:'#6b7280' }}>{n.source} · {n.ago}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

      </main>
      <Footer />
      <style>{`.cn-g2{grid-template-columns:1fr 1fr}.cn-g3{grid-template-columns:repeat(3,1fr)}@media(max-width:900px){.cn-g2,.cn-g3{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}

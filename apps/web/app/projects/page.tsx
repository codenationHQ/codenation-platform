'use client'
import { Navbar }        from '@codenation/ui'
import { Footer }        from '@codenation/ui'
import { Reveal }        from '@codenation/ui'
import Link              from 'next/link'
import { useState }      from 'react'

const FILTERS  = ['All Projects','Government','NGO','Enterprise','Healthcare']

const PROJECTS = [
  { cat:'GOVERNMENT', title:'E-Governance Portal 2.0',  desc:'Modernizing a national portal serving 40 million citizens, implementing high-availability cloud infrastructure and secure systems.',   grad:'linear-gradient(135deg,#0a2a3a,#1a4a5a)' },
  { cat:'NGO',        title:'Global Health Tracker',    desc:'A real-time data visualization engine for a leading global health organization to track vaccine distribution across developing nations.',  grad:'linear-gradient(135deg,#0a1f14,#1a3825)' },
  { cat:'ENTERPRISE', title:'Capital Flow Analysis',    desc:'Developing an AI-driven predictive modeling tool for a Fortune 500 financial institution to optimize global asset allocation.',               grad:'linear-gradient(135deg,#1a1a2e,#2a2a4a)' },
  { cat:'ENTERPRISE', title:'DevOps Orchestration',     desc:'Streamlining the software delivery lifecycle for a multi-national retail group, reducing deployment times by 70%.',                          grad:'linear-gradient(135deg,#2a1a0a,#4a3a2a)' },
  { cat:'GOVERNMENT', title:'Emergency Comms Network',  desc:'Engineering a resilient, encrypted communication backbone for regional disaster response teams and federal agencies.',                        grad:'linear-gradient(135deg,#0a1a2e,#1a3a5a)' },
  { cat:'NGO',        title:'EduReach Platform',        desc:'Building an offline-first learning management system to bring digital education to remote schools with limited connectivity.',                grad:'linear-gradient(135deg,#0a2e1a,#1a5a3a)' },
]

export default function ProjectsPage() {
  const [active, setActive] = useState('All Projects')
  const shown = active === 'All Projects' ? PROJECTS : PROJECTS.filter(p => p.cat === active.toUpperCase())

  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#0a0a0a' }}>
      <Navbar activePath="/projects" />
      <main style={{ paddingTop:'60px' }}>
        <section style={{ maxWidth:'1100px', margin:'0 auto', padding:'5rem 1.5rem' }}>

          <Reveal>
            <h1 style={{ fontSize:'clamp(2rem,4vw,2.8rem)', fontWeight:800, letterSpacing:'-0.025em', marginBottom:'1rem' }}>Our Impact</h1>
            <p style={{ fontSize:'14px', color:'#6b7280', lineHeight:1.65, maxWidth:'520px', marginBottom:'2.5rem' }}>Code Nation partners with institutional leaders to solve complex engineering challenges. From national infrastructure to global NGOs, discover how we build the systems of tomorrow.</p>
          </Reveal>

          {/* Filter pills */}
          <Reveal delay={80}>
            <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', marginBottom:'2.5rem' }}>
              {FILTERS.map(f => (
                <button
                  key={f}
                  onClick={() => setActive(f)}
                  className="cn-btn"
                  style={{
                    padding:      '7px 16px',
                    fontSize:     '12px',
                    fontWeight:   600,
                    borderRadius: '4px',
                    border:       `1px solid ${active === f ? '#1d7a3e' : '#e5e7eb'}`,
                    background:   active === f ? '#1d7a3e' : '#fff',
                    color:        active === f ? '#fff'    : '#6b7280',
                    cursor:       'pointer',
                    transition:   'all .18s ease',
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Project grid */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.25rem', marginBottom:'3rem' }} className="cn-g3">
            {shown.map((p,i) => (
              <Reveal key={p.title} delay={i * 70}>
                <div className="cn-card" style={{ border:'1px solid #e5e7eb', borderRadius:'8px', overflow:'hidden', cursor:'pointer' }}>
                  <div style={{ height:'180px', background:p.grad }} />
                  <div style={{ padding:'1.25rem' }}>
                    <span style={{ fontSize:'10px', fontWeight:700, letterSpacing:'0.1em', color:'#1d7a3e', textTransform:'uppercase', display:'block', marginBottom:'6px' }}>{p.cat}</span>
                    <h3 style={{ fontSize:'1.1rem', fontWeight:800, letterSpacing:'-0.01em', lineHeight:1.2, marginBottom:'8px', transition:'color .2s' }}
                      onMouseOver={e=>(e.currentTarget as HTMLElement).style.color='#1d7a3e'}
                      onMouseOut={e =>(e.currentTarget as HTMLElement).style.color='#0a0a0a'}>
                      {p.title}
                    </h3>
                    <p style={{ fontSize:'12.5px', color:'#6b7280', lineHeight:1.55, marginBottom:'1rem' }}>{p.desc}</p>
                    <Link href="#" style={{ fontSize:'13px', fontWeight:600, color:'#0a0a0a', textDecoration:'none', transition:'color .15s' }}
                      onMouseOver={e=>e.currentTarget.style.color='#1d7a3e'}
                      onMouseOut={e =>e.currentTarget.style.color='#0a0a0a'}>
                      View Case Study →
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div style={{ textAlign:'center' }}>
              <button className="cn-btn" style={{ padding:'12px 36px', border:'1px solid #e5e7eb', borderRadius:'4px', fontSize:'13px', fontWeight:600, background:'#fff', cursor:'pointer' }}
                onMouseOver={e=>{(e.currentTarget as HTMLElement).style.borderColor='#1d7a3e';(e.currentTarget as HTMLElement).style.color='#1d7a3e'}}
                onMouseOut={e=>{(e.currentTarget as HTMLElement).style.borderColor='#e5e7eb';(e.currentTarget as HTMLElement).style.color='#0a0a0a'}}>
                Load More Projects
              </button>
            </div>
          </Reveal>

        </section>
      </main>
      <Footer />
      <style>{`.cn-g3{grid-template-columns:repeat(3,1fr)}@media(max-width:900px){.cn-g3{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:600px){.cn-g3{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}

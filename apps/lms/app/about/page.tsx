/**
 * apps/lms/app/about/page.tsx
 * FIXED: Was linked in LMS navbar but didn't exist (404).
 * Lightweight about page focused on the LMS platform specifically.
 */
import { LmsNavbar } from '@codenation/ui/lms'
import { LmsFooter } from '@codenation/ui/lms'
import Link          from 'next/link'
import Image         from 'next/image'

export const metadata = { title: 'About — Code Nation LMS' }

const STATS = [
  { num:'2,400+', label:'Professionals Trained' },
  { num:'38+',    label:'Corporate Partners'    },
  { num:'96%',    label:'Satisfaction Rate'     },
  { num:'15+',    label:'Active Programs'        },
]

export default function LmsAboutPage() {
  return (
    <div style={{ fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', color:'#111827' }}>
      <LmsNavbar activePath="/lms/about" />
      <main style={{ paddingTop:'56px' }}>

        {/* Hero */}
        <section style={{ maxWidth:'900px', margin:'0 auto', padding:'4rem 1.5rem 3rem' }}>
          <span style={{ fontSize:'11px', fontWeight:700, letterSpacing:'0.1em', color:'#1a6b3a', textTransform:'uppercase', display:'block', marginBottom:'1rem' }}>
            ABOUT THE PLATFORM
          </span>
          <h1 style={{ fontSize:'clamp(1.75rem,3.5vw,2.6rem)', fontWeight:800, letterSpacing:'-0.02em', lineHeight:1.1, marginBottom:'1.25rem' }}>
            Technical Precision in Learning.
          </h1>
          <p style={{ fontSize:'14px', color:'#6b7280', lineHeight:1.7, maxWidth:'600px', marginBottom:'2.5rem' }}>
            The Code Nation LMS powers structured training programs for organizations, governments, and individuals.
            From fully-funded government scholarships to paid professional certifications, our platform connects
            learners to real-world technical education designed by engineers, for engineers.
          </p>

          {/* Stats */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1.25rem', marginBottom:'3rem' }} className="about-stats">
            {STATS.map(s => (
              <div key={s.label} style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1.25rem', textAlign:'center' }}>
                <div style={{ fontSize:'1.6rem', fontWeight:800, color:'#1a6b3a', marginBottom:'4px' }}>{s.num}</div>
                <div style={{ fontSize:'12px', color:'#6b7280', fontWeight:500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section style={{ background:'#f8f9fa', padding:'4rem 1.5rem' }}>
          <div style={{ maxWidth:'900px', margin:'0 auto' }}>
            <h2 style={{ fontSize:'1.5rem', fontWeight:800, letterSpacing:'-0.01em', marginBottom:'2.5rem', textAlign:'center' }}>
              Three Ways to Learn
            </h2>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.25rem' }} className="about-tracks">
              {[
                { type:'SPONSORED', color:'#dcfce7', textColor:'#166534', title:'Sponsored Programs', desc:'Fully funded by governments, NGOs, and corporates. Students apply and are selected based on merit. No payment required.', cta:'View Sponsored Programs', href:'/lms/programs?type=SPONSORED' },
                { type:'PAID',      color:'#dbeafe', textColor:'#1e40af', title:'Paid Courses',        desc:'Enroll directly and pay securely via Paystack. Immediate access upon payment confirmation.', cta:'View Paid Programs', href:'/lms/programs?type=PAID' },
                { type:'CORPORATE', color:'#f3f4f6', textColor:'#374151', title:'Corporate Training',  desc:'Custom cohorts for organizations. Contact your HR department or have your organization partner with us.', cta:'For Organizations', href:'/lms/sponsors' },
              ].map(t => (
                <div key={t.type} style={{ border:'1px solid #e5e7eb', borderRadius:'8px', padding:'1.5rem', background:'#fff' }}>
                  <span style={{ background:t.color, color:t.textColor, fontSize:'10px', fontWeight:700, padding:'3px 10px', borderRadius:'3px', letterSpacing:'0.05em', textTransform:'uppercase', display:'inline-block', marginBottom:'12px' }}>{t.type}</span>
                  <h3 style={{ fontSize:'15px', fontWeight:700, marginBottom:'8px' }}>{t.title}</h3>
                  <p style={{ fontSize:'13px', color:'#6b7280', lineHeight:1.6, marginBottom:'1rem' }}>{t.desc}</p>
                  <Link href={t.href} style={{ fontSize:'13px', fontWeight:600, color:'#1a6b3a', textDecoration:'none' }}>
                    {t.cta} →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ background:'#0a1f14', padding:'4rem 1.5rem', textAlign:'center' }}>
          <h2 style={{ fontSize:'1.6rem', fontWeight:800, color:'#fff', marginBottom:'1rem', letterSpacing:'-0.01em' }}>Ready to start learning?</h2>
          <p style={{ fontSize:'14px', color:'rgba(255,255,255,0.65)', marginBottom:'2rem' }}>Browse programs or apply for a sponsored scholarship today.</p>
          <div style={{ display:'flex', gap:'12px', justifyContent:'center', flexWrap:'wrap' }}>
            <Link href="/lms/programs" style={{ padding:'12px 28px', background:'#1a6b3a', color:'#fff', fontSize:'14px', fontWeight:700, borderRadius:'6px', textDecoration:'none' }}>
              Browse Programs
            </Link>
            <Link href="/lms/auth/register" style={{ padding:'12px 28px', background:'rgba(255,255,255,0.1)', color:'#fff', fontSize:'14px', fontWeight:600, borderRadius:'6px', textDecoration:'none', border:'1px solid rgba(255,255,255,0.2)' }}>
              Create Account
            </Link>
          </div>
        </section>

      </main>
      <LmsFooter />
      <style>{`.about-stats{grid-template-columns:repeat(4,1fr)}.about-tracks{grid-template-columns:repeat(3,1fr)}@media(max-width:900px){.about-stats,.about-tracks{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}

'use client'
/**
 * LMS Homepage — apps/lms/app/page.tsx
 * Matches: Image 2 & Image 11
 *
 * Sections:
 * 1. Hero: "Learn Digital Skills That Actually Matter"
 * 2. Tailored Learning Paths (Sponsored / Professional / Corporate)
 * 3. Featured Programs (3 cards)
 * 4. Pathway to Mastery (4 steps) — dark band
 * 5. Industry logos band
 * 6. Success Stories
 * 7. CTA banner — "Ready to Start Your Journey?"
 */
import { LmsNavbar } from '@codenation/ui/lms'
import { LmsFooter } from '@codenation/ui/lms'
import { Reveal }    from '@codenation/ui'
import Link          from 'next/link'
import Image         from 'next/image'

const PATHS = [
  {
    icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10',
    title: 'Sponsored',
    desc: 'Fully funded programs supported by industry partners for high-potential candidates entering the tech workforce.',
    features: ['100% Tuition Free', 'Mentorship Access'],
    cta: 'Learn eligibility',
    bg: '#fff',
    border: '#e5e7eb',
    active: false,
  },
  {
    icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 3.138 3.138 3.42 3.42 0 0 0 .806 1.946 3.42 3.42 0 0 1 0 4.438 3.42 3.42 0 0 0-.806 1.946 3.42 3.42 0 0 1-3.138 3.138 3.42 3.42 0 0 0-1.946.806 3.42 3.42 0 0 1-4.438 0 3.42 3.42 0 0 0-1.946-.806 3.42 3.42 0 0 1-3.138-3.138 3.42 3.42 0 0 0-.806-1.946 3.42 3.42 0 0 1 0-4.438 3.42 3.42 0 0 0 .806-1.946 3.42 3.42 0 0 1 3.138-3.138z',
    title: 'Professional',
    desc: 'Self-paced and cohort-based professional certifications for individuals looking to upskill in specific technologies.',
    features: ['Career Sessions', 'Industry Credentials'],
    cta: 'View curriculum',
    bg: '#fff',
    border: '#e5e7eb',
    active: false,
  },
  {
    icon: 'M2 3h20v14H2zM8 21h8M12 17v4',
    title: 'Corporate',
    desc: 'Customized training solutions for engineering teams looking to master modern architecture and deep security practices.',
    features: ['Scaled Enrollment', 'Team Analytics'],
    cta: 'Request a demo',
    bg: '#1a2e20',
    border: '#1a2e20',
    active: true,
  },
]

const FEATURED = [
  { tags: ['FULL-STACK', 'SPONSORED'], title: 'Modern Web Architecture', desc: 'Master React, Nodejs, and Cloud Deployment in our intensive 12-week fellowship program.', enrolled: '80%', info: '6 Days Left', grad: 'linear-gradient(135deg,#0a1f14,#1a3825)' },
  { tags: ['DATA SCIENCE', 'T2D PATH'], title: 'Advanced Data Engineering', desc: 'Scale data pipelines and master big data tools like Spark and Kafka for modern enterprises.', enrolled: '60%', info: 'Starts Aug 15', grad: 'linear-gradient(135deg,#0a2a1a,#1a5a3a)' },
  { tags: ['SECURITY', 'SPONSORED'],   title: 'Cybersecurity Fundamentals', desc: 'Defend digital assets and learn ethical hacking from veterans in the cybersecurity industry.', enrolled: '90%', info: '2 Spots Left', grad: 'linear-gradient(135deg,#0d1a2e,#1a2e4a)' },
]

const STEPS = [
  { num: '1', title: 'Apply', desc: 'Submit your interest and complete our foundational logic and coding assessment.', active: true },
  { num: '2', title: 'Get Selected', desc: 'Attend an interview and join a cohort that matches your skill level and career goals.', active: false },
  { num: '3', title: 'Learn', desc: 'Engage in daily live instruction, peer coding, and intensive labs with industry experts.', active: false },
  { num: '4', title: 'Build Projects', desc: 'Graduate by delivering a production-ready application to a panel of engineering leaders.', active: false },
]

const f = '-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif'

export default function LmsHomePage() {
  return (
    <div style={{ fontFamily: f, color: '#111827' }}>
      <LmsNavbar activePath="/lms" />
      <main style={{ paddingTop: '56px' }}>

        {/* ── HERO ── */}
        <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '4rem 1.5rem 3rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }} className="lms-g2">
          <div>
            <Reveal>
              <span style={{ display: 'inline-block', background: '#1a6b3a', color: '#fff', fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '4px', marginBottom: '1.25rem' }}>
                REAL-WORLD EDUCATION
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 style={{ fontSize: 'clamp(1.75rem,3.5vw,2.6rem)', fontWeight: 800, color: '#111827', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '1rem' }}>
                Learn Digital Skills That Actually Matter
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: 1.65, maxWidth: '420px', marginBottom: '2rem' }}>
                Join structured training programs designed for real-world application. Some programs are fully sponsored for eligible candidates.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link href="/lms/programs" className="cn-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '11px 22px', background: '#1a6b3a', color: '#fff', fontSize: '14px', fontWeight: 600, borderRadius: '6px', textDecoration: 'none' }}
                  onMouseOver={e => e.currentTarget.style.background='#155a30'} onMouseOut={e => e.currentTarget.style.background='#1a6b3a'}>
                  Explore Programs →
                </Link>
                <Link href="/lms/auth/register" className="cn-btn" style={{ display: 'inline-block', padding: '11px 22px', background: '#fff', color: '#111827', fontSize: '14px', fontWeight: 600, borderRadius: '6px', border: '1px solid #e5e7eb', textDecoration: 'none' }}
                  onMouseOver={e => { e.currentTarget.style.borderColor='#1a6b3a'; e.currentTarget.style.color='#1a6b3a' }} onMouseOut={e => { e.currentTarget.style.borderColor='#e5e7eb'; e.currentTarget.style.color='#111827' }}>
                  Apply Now
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal direction="right">
            <div style={{ borderRadius: '8px', overflow: 'hidden', minHeight: '280px', background: '#f3f4f6', position: 'relative' }}>
              <div style={{ width: '100%', height: '100%', minHeight: '280px', background: 'linear-gradient(135deg,#1a2e20,#2d4a35)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── LEARNING PATHS ── */}
        <section style={{ background: '#f8f9fa', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <Reveal>
              <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#111827', marginBottom: '8px', letterSpacing: '-0.01em' }}>Tailored Learning Paths</h2>
                <p style={{ fontSize: '14px', color: '#6b7280', maxWidth: '360px', margin: '0 auto', lineHeight: 1.6 }}>Choose the track that fits your career goals, from foundational skill-building to corporate leadership training.</p>
              </div>
            </Reveal>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.25rem' }} className="lms-g3">
              {PATHS.map((p, i) => (
                <Reveal key={p.title} delay={i * 90}>
                  <div className="cn-card" style={{ background: p.bg, border: `1px solid ${p.border}`, borderRadius: '8px', padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div style={{ width: '36px', height: '36px', background: p.active ? 'rgba(255,255,255,0.15)' : '#e8f5ee', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={p.active ? '#fff' : '#1a6b3a'} strokeWidth="2"><path d={p.icon}/></svg>
                    </div>
                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: p.active ? '#fff' : '#111827', marginBottom: '8px' }}>{p.title}</h3>
                    <p style={{ fontSize: '13px', color: p.active ? 'rgba(255,255,255,0.75)' : '#6b7280', lineHeight: 1.6, marginBottom: '1rem', flex: 1 }}>{p.desc}</p>
                    {p.features.map(feat => (
                      <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: p.active ? 'rgba(255,255,255,0.8)' : '#6b7280', marginBottom: '4px' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={p.active ? 'rgba(255,255,255,0.7)' : '#1a6b3a'} strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><polyline points="9 12 12 15 16 9"/></svg>
                        {feat}
                      </div>
                    ))}
                    <Link href="/lms/programs" style={{ display: 'block', marginTop: '1rem', fontSize: '13px', fontWeight: 600, color: p.active ? '#4aba6a' : '#1a6b3a', textDecoration: 'none' }}
                      onMouseOver={e => e.currentTarget.style.textDecoration='underline'} onMouseOut={e => e.currentTarget.style.textDecoration='none'}>
                      {p.cta} →
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURED PROGRAMS ── */}
        <section style={{ padding: '4rem 1.5rem', maxWidth: '1100px', margin: '0 auto' }}>
          <Reveal>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#111827', marginBottom: '4px', letterSpacing: '-0.01em' }}>Featured Programs</h2>
                <p style={{ fontSize: '13px', color: '#6b7280' }}>Our most popular paths enrolling this month.</p>
              </div>
              <button style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', fontWeight: 500, color: '#374151', background: 'none', border: '1px solid #e5e7eb', borderRadius: '6px', padding: '6px 12px', cursor: 'pointer' }}>
                All Programs <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.25rem' }} className="lms-g3">
            {FEATURED.map((prog, i) => (
              <Reveal key={prog.title} delay={i * 90}>
                <div className="cn-card" style={{ border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
                  <div style={{ height: '150px', background: prog.grad }} />
                  <div style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
                      {prog.tags.map(tag => (
                        <span key={tag} style={{ fontSize: '10px', fontWeight: 700, background: tag === 'SPONSORED' ? '#dcfce7' : '#f3f4f6', color: tag === 'SPONSORED' ? '#166534' : '#374151', padding: '2px 8px', borderRadius: '3px', letterSpacing: '0.04em' }}>{tag}</span>
                      ))}
                    </div>
                    <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#111827', marginBottom: '6px', lineHeight: 1.3 }}>{prog.title}</h3>
                    <p style={{ fontSize: '12px', color: '#6b7280', lineHeight: 1.55, marginBottom: '12px' }}>{prog.desc}</p>
                    <div style={{ height: '4px', background: '#f3f4f6', borderRadius: '99px', marginBottom: '6px' }}>
                      <div style={{ height: '100%', width: prog.enrolled, background: '#1a6b3a', borderRadius: '99px' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#9ca3af' }}>
                      <span>{prog.enrolled} Enrolled</span><span>{prog.info}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── PATHWAY TO MASTERY ── */}
        <section style={{ background: '#111827', padding: '4rem 1.5rem' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <Reveal>
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>The Pathway to Mastery</h2>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', maxWidth: '400px', margin: '0 auto' }}>A rigorous, structured journey designed to take you from a curious beginner to a professional engineer.</p>
              </div>
            </Reveal>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.5rem' }} className="lms-g4">
              {STEPS.map((step, i) => (
                <Reveal key={step.num} delay={i * 80}>
                  <div>
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: step.active ? '#1a6b3a' : 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>
                      {step.num}
                    </div>
                    <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{step.title}</h3>
                    <p style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{step.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── INDUSTRY LOGOS ── */}
        <div style={{ padding: '2.5rem 1.5rem', borderBottom: '1px solid #e5e7eb' }}>
          <Reveal>
            <p style={{ textAlign: 'center', fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', color: '#9ca3af', textTransform: 'uppercase', marginBottom: '1.5rem' }}>EMPOWERED BY INDUSTRY LEADERS</p>
            <div style={{ display: 'flex', gap: '3rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              {['MICROSOFT', 'GOOGLE', 'AMAZON', 'STRIPE', 'SALESFORCE'].map(name => (
                <span key={name} style={{ fontSize: '13px', fontWeight: 700, color: '#9ca3af', letterSpacing: '0.05em' }}>{name}</span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* ── SUCCESS STORIES ── */}
        <section style={{ padding: '4rem 1.5rem', maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }} className="lms-g2">
          <Reveal direction="left">
            <div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#111827', marginBottom: '2rem', letterSpacing: '-0.01em' }}>Success Stories</h2>
              <div style={{ fontSize: '3rem', fontWeight: 800, color: '#111827', lineHeight: 1, marginBottom: '1rem' }}>99</div>
              {[
                { quote: '"Code Nation didn\'t just teach me how to write code; they taught me how to think like an engineer. The sponsored fellowship was a life-changing opportunity."', name: 'Sarah Jenkins', role: 'Software Engineer @ Stripe' },
                { quote: '"The corporate training module transformed our engineering culture. Our velocity increased by 40% after implementing the architecture patterns we learned."', name: 'David Chen', role: 'VP Engineering @ Fintech Corp' },
              ].map((t, i) => (
                <div key={i} style={{ marginBottom: '1.5rem' }}>
                  <p style={{ fontSize: '13.5px', color: '#374151', lineHeight: 1.65, fontStyle: 'italic', marginBottom: '8px' }}>{t.quote}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#e8f5ee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: '#1a6b3a' }}>{t.name[0]}</div>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: '#111827' }}>{t.name}</div>
                      <div style={{ fontSize: '11px', color: '#9ca3af' }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal direction="right">
            <div style={{ borderRadius: '8px', overflow: 'hidden', minHeight: '320px', background: 'linear-gradient(135deg,#1a2e20,#2d4a35)', position: 'relative' }}>
              <div style={{ position: 'absolute', bottom: '16px', right: '16px', background: '#fff', borderRadius: '8px', padding: '10px 14px' }}>
                <div style={{ display: 'flex', gap: '2px', marginBottom: '4px' }}>
                  {[1,2,3,4,5].map(s => <span key={s} style={{ color: '#f59e0b', fontSize: '12px' }}>★</span>)}
                </div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#111827' }}>4.9/5 Student Rating</div>
                <div style={{ fontSize: '10px', color: '#9ca3af' }}>Based on 500+ genuine reviews from 3500 alumni</div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── BOTTOM CTA ── */}
        <Reveal>
          <section style={{ background: '#1a2e20', padding: '4rem 1.5rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff', marginBottom: '10px', letterSpacing: '-0.01em' }}>Ready to Start Your Journey?</h2>
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', marginBottom: '2rem' }}>Applications for our Fall 2024 cohorts are now open. Secure your spot or apply for sponsorship today.</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/lms/programs" className="cn-btn" style={{ display: 'inline-block', padding: '12px 28px', background: '#fff', color: '#1a2e20', fontSize: '14px', fontWeight: 700, borderRadius: '6px', textDecoration: 'none' }}
                onMouseOver={e => e.currentTarget.style.background='#f0fdf4'} onMouseOut={e => e.currentTarget.style.background='#fff'}>
                Apply for Sponsorship
              </Link>
              <Link href="/lms/programs" className="cn-btn" style={{ display: 'inline-block', padding: '12px 28px', background: '#1a6b3a', color: '#fff', fontSize: '14px', fontWeight: 700, borderRadius: '6px', textDecoration: 'none' }}
                onMouseOver={e => e.currentTarget.style.background='#155a30'} onMouseOut={e => e.currentTarget.style.background='#1a6b3a'}>
                View All Programs
              </Link>
            </div>
          </section>
        </Reveal>

      </main>
      <LmsFooter />
      <style>{`
        .lms-g2{grid-template-columns:1fr 1fr}
        .lms-g3{grid-template-columns:repeat(3,1fr)}
        .lms-g4{grid-template-columns:repeat(4,1fr)}
        @media(max-width:900px){.lms-g2,.lms-g3,.lms-g4{grid-template-columns:1fr!important}}
        @media(min-width:600px) and (max-width:900px){.lms-g3{grid-template-columns:repeat(2,1fr)!important}.lms-g4{grid-template-columns:repeat(2,1fr)!important}}
      `}</style>
    </div>
  )
}

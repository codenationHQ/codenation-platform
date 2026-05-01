'use client'
/**
 * Navbar.tsx — Code Nation shared navigation
 *
 * LOGO: Uses the real PNG at /images/logo.png
 * Place the uploaded logo.png at:
 *   apps/web/public/images/logo.png
 *   apps/lms/public/images/logo.png
 *
 * Design spec (from Figma):
 * - White bg, 1px bottom border #e5e7eb, h-[60px]
 * - Nav links: uppercase, 11px, tracking-[0.06em], near-black
 * - Active link: green underline slide animation
 * - "EXPLORE PROGRAMS" → outlined button
 * - "WORK WITH US"     → dark green solid button #0f2d1e
 */
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const NAV_LINKS = [
  { label: 'HOME',         href: '/'             },
  { label: 'ABOUT',        href: '/about'         },
  { label: 'SERVICES',     href: '/services'      },
  { label: 'SOLUTIONS',    href: '/solutions'     },
  { label: 'PROJECTS',     href: '/projects'      },
  { label: 'PARTNERSHIPS', href: '/partnerships'  },
  { label: 'INSIGHTS',     href: '/blog'          },
]

interface NavbarProps {
  activePath?: string
  lmsMode?:    boolean   // swap CTA labels for LMS context
}

export function Navbar({ activePath = '/', lmsMode = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      style={{
        position:    'fixed',
        top: 0, left: 0, right: 0,
        zIndex:      1000,
        background:  '#ffffff',
        borderBottom: '1px solid #e5e7eb',
        boxShadow:   scrolled ? '0 1px 12px rgba(0,0,0,0.06)' : 'none',
        transition:  'box-shadow 0.2s ease',
      }}
    >
      <nav
        style={{
          maxWidth:      '1200px',
          margin:        '0 auto',
          padding:       '0 1.5rem',
          height:        '60px',
          display:       'flex',
          alignItems:    'center',
          justifyContent:'space-between',
          gap:           '1rem',
        }}
      >
        {/* ── LOGO: actual PNG — never an SVG approximation ── */}
        <Link href="/" style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>
          <Image
            src="/images/logo.png"
            alt="Code Nation"
            width={152}
            height={34}
            priority
            style={{ height: '34px', width: 'auto', objectFit: 'contain' }}
          />
        </Link>

        {/* ── Desktop nav links ── */}
        <ul
          style={{
            display:    'flex',
            listStyle:  'none',
            margin: 0, padding: 0,
            alignItems: 'center',
          }}
          className="cn-nav-list"
        >
          {NAV_LINKS.map(link => {
            const isActive = activePath === link.href
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`nav-link${isActive ? ' active' : ''}`}
                  style={{
                    display:        'block',
                    padding:        '0 10px',
                    fontSize:       '11px',
                    fontWeight:     600,
                    letterSpacing:  '0.06em',
                    lineHeight:     '60px',
                    color:          isActive ? '#1d7a3e' : '#0a0a0a',
                    textDecoration: 'none',
                    whiteSpace:     'nowrap',
                  }}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* ── CTA Buttons ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <Link
            href="/lms"
            className="cn-btn"
            style={{
              padding:       '7px 14px',
              fontSize:      '11px',
              fontWeight:    600,
              letterSpacing: '0.04em',
              border:        '1px solid #e5e7eb',
              borderRadius:  '4px',
              color:         '#0a0a0a',
              background:    '#fff',
              textDecoration:'none',
              whiteSpace:    'nowrap',
              display:       'inline-block',
            }}
            onMouseOver={e => {
              e.currentTarget.style.borderColor = '#1d7a3e'
              e.currentTarget.style.color       = '#1d7a3e'
            }}
            onMouseOut={e => {
              e.currentTarget.style.borderColor = '#e5e7eb'
              e.currentTarget.style.color       = '#0a0a0a'
            }}
          >
            EXPLORE PROGRAMS
          </Link>
          <Link
            href="/contact"
            className="cn-btn"
            style={{
              padding:       '8px 16px',
              fontSize:      '11px',
              fontWeight:    600,
              letterSpacing: '0.04em',
              border:        'none',
              borderRadius:  '4px',
              color:         '#fff',
              background:    '#0f2d1e',
              textDecoration:'none',
              whiteSpace:    'nowrap',
              display:       'inline-block',
            }}
            onMouseOver={e => e.currentTarget.style.background = '#0a1f14'}
            onMouseOut={e  => e.currentTarget.style.background = '#0f2d1e'}
          >
            WORK WITH US
          </Link>
        </div>

        {/* ── Mobile hamburger ── */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          style={{
            display:    'none',
            padding:    '8px',
            background: 'none',
            border:     'none',
            cursor:     'pointer',
            flexDirection:'column',
            gap:        '4px',
          }}
          className="cn-hamburger"
        >
          <span style={{ display:'block', width:'20px', height:'2px', background:'#0a0a0a', transition:'transform .2s', transform: open ? 'rotate(45deg) translate(4px,4px)' : 'none' }} />
          <span style={{ display:'block', width:'20px', height:'2px', background:'#0a0a0a', opacity: open ? 0 : 1, transition:'opacity .2s' }} />
          <span style={{ display:'block', width:'20px', height:'2px', background:'#0a0a0a', transition:'transform .2s', transform: open ? 'rotate(-45deg) translate(4px,-4px)' : 'none' }} />
        </button>
      </nav>

      {/* ── Mobile drawer ── */}
      {open && (
        <div style={{ background:'#fff', borderTop:'1px solid #e5e7eb', padding:'0.5rem 1.5rem 1rem' }}>
          {NAV_LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{
                display:       'block',
                padding:       '12px 0',
                fontSize:      '12px',
                fontWeight:    600,
                letterSpacing: '0.05em',
                color:         activePath === link.href ? '#1d7a3e' : '#0a0a0a',
                borderBottom:  '1px solid #f5f5f5',
                textDecoration:'none',
              }}
            >
              {link.label}
            </Link>
          ))}
          <div style={{ display:'flex', flexDirection:'column', gap:'8px', paddingTop:'12px' }}>
            <Link href="/lms"     style={{ textAlign:'center', padding:'10px', border:'1px solid #e5e7eb', borderRadius:'4px', fontSize:'12px', fontWeight:600, color:'#0a0a0a', textDecoration:'none' }}>EXPLORE PROGRAMS</Link>
            <Link href="/contact" style={{ textAlign:'center', padding:'10px', background:'#0f2d1e', borderRadius:'4px', fontSize:'12px', fontWeight:600, color:'#fff', textDecoration:'none' }}>WORK WITH US</Link>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .cn-nav-list { display: none !important }
          .cn-hamburger { display: flex !important }
        }
        @media (max-width: 768px) {
          .cn-nav-btns { display: none !important }
        }
      `}</style>
    </header>
  )
}

'use client'
/**
 * LmsNavbar.tsx — Code Nation LMS top navigation
 *
 * LOGO: <Image src="/images/logo.png" /> — ALWAYS the real PNG.
 * Never text, never SVG circles.
 *
 * Design spec (from LMS Figma):
 * - White bg, 1px bottom border #e5e7eb
 * - Nav: Programs | Sponsors | About | Dashboard (active = green underline)
 * - Right: Search bar | Bell | Profile icon | "Apply Now" green pill
 * - "Apply Now" bg: #1a6b3a, text white, border-radius: 6px
 */
import { useState } from 'react'
import Link         from 'next/link'
import Image        from 'next/image'

interface LmsNavbarProps {
  activePath?: string
}

const NAV = [
  { label: 'Programs',  href: '/lms/programs'  },
  { label: 'Sponsors',  href: '/lms/sponsors'  },
  { label: 'About',     href: '/lms/about'     },
  { label: 'Dashboard', href: '/lms/dashboard' },
]

export function LmsNavbar({ activePath = '' }: LmsNavbarProps) {
  const [search, setSearch] = useState('')

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: '#fff', borderBottom: '1px solid #e5e7eb',
      height: '56px', display: 'flex', alignItems: 'center',
      fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem',
        width: '100%', display: 'flex', alignItems: 'center', gap: '2rem',
      }}>

        {/* ── LOGO — real PNG ── */}
        <Link href="/lms" style={{ flexShrink: 0 }}>
          <Image
            src="/images/logo.png"
            alt="Code Nation"
            width={130}
            height={30}
            priority
            style={{ height: '30px', width: 'auto', objectFit: 'contain' }}
          />
        </Link>

        {/* ── Nav links ── */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
          {NAV.map(link => {
            const active = activePath === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: '0 14px',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: active ? '#1a6b3a' : '#374151',
                  textDecoration: 'none',
                  lineHeight: '56px',
                  position: 'relative',
                  borderBottom: active ? '2px solid #1a6b3a' : '2px solid transparent',
                  transition: 'color .15s, border-color .15s',
                }}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* ── Search ── */}
        <div style={{ flex: 1, maxWidth: '320px', position: 'relative' }}>
          <svg style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}
            width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search resources..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: '100%', padding: '7px 12px 7px 32px',
              border: '1px solid #e5e7eb', borderRadius: '6px',
              fontSize: '13px', color: '#374151', outline: 'none',
              fontFamily: 'inherit', background: '#f9fafb',
              transition: 'border-color .15s',
              boxSizing: 'border-box',
            }}
            onFocus={e => e.currentTarget.style.borderColor = '#1a6b3a'}
            onBlur={e  => e.currentTarget.style.borderColor = '#e5e7eb'}
          />
        </div>

        {/* ── Right icons ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: 'auto' }}>
          {/* Bell */}
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: '#6b7280', position: 'relative' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
          </button>

          {/* Profile */}
          <Link href="/lms/dashboard" style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#e8f5ee', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a6b3a" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
          </Link>

          {/* Apply Now CTA */}
          <Link
            href="/lms/programs"
            style={{
              padding: '8px 16px', background: '#1a6b3a', color: '#fff',
              fontSize: '13px', fontWeight: 600, borderRadius: '6px',
              textDecoration: 'none', whiteSpace: 'nowrap',
              transition: 'background .18s',
            }}
            onMouseOver={e => e.currentTarget.style.background = '#155a30'}
            onMouseOut={e  => e.currentTarget.style.background = '#1a6b3a'}
          >
            Apply Now
          </Link>
        </div>
      </div>
    </header>
  )
}

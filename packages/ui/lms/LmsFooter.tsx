/**
 * LmsFooter.tsx — Code Nation LMS footer
 *
 * LOGO: Uses real PNG at /images/logo.png — never text/SVG.
 *
 * Design spec (from LMS Figma):
 * - White bg, border-top #e5e7eb
 * - Left: "Code Nation" logo + copyright
 * - Right: PRIVACY POLICY | TERMS OF SERVICE | CONTACT | SPONSORSHIP
 */
"use client"

import Link  from 'next/link'
import Image from 'next/image'

export function LmsFooter() {
  return (
    <footer style={{
      background: '#fff',
      borderTop: '1px solid #e5e7eb',
      padding: '1.5rem',
      fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '1rem',
      }}>
        {/* Logo + copyright */}
        <div>
          <Link href="/lms" style={{ display: 'inline-block', marginBottom: '4px' }}>
            <Image
              src="/images/logo.png"
              alt="Code Nation"
              width={110}
              height={24}
              style={{ height: '24px', width: 'auto', objectFit: 'contain' }}
            />
          </Link>
          <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>
            © 2024 CODE NATION. EMPOWERING THE NEXT GENERATION OF ENGINEERS.
          </p>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          {['Privacy Policy', 'Terms of Service', 'Contact', 'Sponsorship'].map(l => (
            <Link key={l} href="#"
              style={{ fontSize: '11px', fontWeight: 600, color: '#6b7280', textDecoration: 'none', letterSpacing: '0.03em', textTransform: 'uppercase', transition: 'color .15s' }}
              onMouseOver={e => e.currentTarget.style.color = '#1a6b3a'}
              onMouseOut={e  => e.currentTarget.style.color = '#6b7280'}
            >
              {l}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}

'use client'
/**
 * Footer.tsx — Code Nation shared footer
 *
 * LOGO: Uses real PNG at /images/logo.png — never a text/SVG approximation.
 *
 * Design spec (from Figma):
 * - Background: #f5f5f5, border-top: 1px solid #e5e7eb
 * - 4 columns: Brand (1.5fr) + 3x Explore columns (1fr each)
 * - Footer tagline: "Engineering excellence for the modern enterprise."
 * - Copyright: "© 2024 Code Nation. Engineering excellence for the modern enterprise."
 */
import Link  from 'next/link'
import Image from 'next/image'

const COL_1 = [
  { label: 'Solutions',    href: '/solutions',  bold: false },
  { label: 'Case Studies', href: '/projects',   bold: false },
  { label: 'Insights',     href: '/blog',       bold: true  },
  { label: 'Careers',      href: '/careers',    bold: false },
]
const COL_2 = [
  { label: 'Tech Trends',             href: '/blog?cat=tech-trends'            },
  { label: 'Digital Transformation',  href: '/blog?cat=digital-transformation' },
  { label: 'Training',                href: '/blog?cat=training'               },
  { label: 'White Papers',            href: '/blog?cat=white-papers'           },
]
const COL_3 = [
  { label: 'Privacy Policy',   href: '/privacy'       },
  { label: 'Terms of Service', href: '/terms'         },
  { label: 'Cookie Policy',    href: '/cookies'       },
  { label: 'Accessibility',    href: '/accessibility' },
]

const linkStyle: React.CSSProperties = {
  fontSize:      '12.5px',
  color:         '#6b7280',
  textDecoration:'none',
  display:       'block',
  marginBottom:  '8px',
  transition:    'color .15s ease',
}

export function Footer() {
  return (
    <footer
      style={{
        background:  '#f5f5f5',
        borderTop:   '1px solid #e5e7eb',
        fontFamily:  '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          margin:   '0 auto',
          padding:  '3rem 1.5rem 1.5rem',
        }}
      >
        {/* ── 4-column grid ── */}
        <div
          style={{
            display:             'grid',
            gridTemplateColumns: '1.5fr 1fr 1fr 1fr',
            gap:                 '2.5rem',
            marginBottom:        '2.5rem',
          }}
          className="cn-footer-grid"
        >
          {/* Brand column — REAL LOGO */}
          <div>
            <Link href="/" style={{ display:'inline-block', marginBottom:'12px' }}>
              <Image
                src="/images/logo.png"
                alt="Code Nation"
                width={130}
                height={30}
                style={{ height:'30px', width:'auto', objectFit:'contain' }}
              />
            </Link>
            <p style={{ fontSize:'12.5px', color:'#6b7280', lineHeight:1.6, maxWidth:'200px' }}>
              Engineering excellence for the modern enterprise. We build the systems that power the world's most ambitious companies.
            </p>
          </div>

          {/* Explore col 1 */}
          <div>
            <h4 style={{ fontSize:'12px', fontWeight:700, color:'#0a0a0a', marginBottom:'14px', letterSpacing:'0.02em' }}>Explore</h4>
            {COL_1.map(l => (
              <Link
                key={l.href}
                href={l.href}
                style={{ ...linkStyle, fontWeight: l.bold ? 600 : 400, color: l.bold ? '#0a0a0a' : '#6b7280' }}
                onMouseOver={e => e.currentTarget.style.color = '#1d7a3e'}
                onMouseOut={e  => e.currentTarget.style.color = l.bold ? '#0a0a0a' : '#6b7280'}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Explore col 2 */}
          <div>
            <h4 style={{ fontSize:'12px', fontWeight:700, color:'#0a0a0a', marginBottom:'14px', letterSpacing:'0.02em' }}>Explore</h4>
            {COL_2.map(l => (
              <Link
                key={l.href}
                href={l.href}
                style={linkStyle}
                onMouseOver={e => e.currentTarget.style.color = '#1d7a3e'}
                onMouseOut={e  => e.currentTarget.style.color = '#6b7280'}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Explore col 3 */}
          <div>
            <h4 style={{ fontSize:'12px', fontWeight:700, color:'#0a0a0a', marginBottom:'14px', letterSpacing:'0.02em' }}>Explore</h4>
            {COL_3.map(l => (
              <Link
                key={l.href}
                href={l.href}
                style={linkStyle}
                onMouseOver={e => e.currentTarget.style.color = '#1d7a3e'}
                onMouseOut={e  => e.currentTarget.style.color = '#6b7280'}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* ── Copyright ── */}
        <div style={{ borderTop:'1px solid #e5e7eb', paddingTop:'1.25rem' }}>
          <p style={{ fontSize:'11.5px', color:'#6b7280' }}>
            © 2024 Code Nation. Engineering excellence for the modern enterprise.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cn-footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .cn-footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}

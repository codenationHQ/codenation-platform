/**
 * apps/lms/app/layout.tsx
 * FIXED: AuthProvider wraps all pages, global styles imported,
 * favicon uses real logo, metadata correctly set.
 */
import type { Metadata } from 'next'
import { AuthProvider }  from '@/lib/auth/AuthContext'

export const metadata: Metadata = {
  title:       { default: 'Code Nation LMS', template: '%s — Code Nation' },
  description: 'Technical Precision in Learning. Sponsored programs, paid courses, and corporate training.',
  icons:       { icon: '/images/logo.png', apple: '/images/logo.png' },
  openGraph: {
    title:       'Code Nation LMS',
    description: 'Technical Precision in Learning',
    siteName:    'Code Nation',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin:0, padding:0, fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif', background:'#fff', color:'#111827' }}>
        <AuthProvider>
          {children}
        </AuthProvider>

        {/* Global styles — motion system + design tokens */}
        <style>{`
          *, *::before, *::after { box-sizing: border-box }
          html { scroll-behavior: smooth }
          img  { max-width: 100%; display: block }
          a    { color: inherit }
          :root { accent-color: #1a6b3a }
          ::-webkit-scrollbar        { width: 6px; height: 6px }
          ::-webkit-scrollbar-track  { background: transparent }
          ::-webkit-scrollbar-thumb  { background: #e5e7eb; border-radius: 99px }

          /* Motion — scroll reveal */
          .reveal { opacity:0; transform:translateY(22px); transition:opacity .55s cubic-bezier(.16,1,.3,1),transform .55s cubic-bezier(.16,1,.3,1); will-change:transform,opacity }
          .reveal.visible { opacity:1; transform:translateY(0) }

          /* Card hover */
          .cn-card { transition:transform .22s cubic-bezier(.16,1,.3,1),box-shadow .22s cubic-bezier(.16,1,.3,1),border-color .22s ease }
          .cn-card:hover { transform:translateY(-3px); box-shadow:0 10px 30px rgba(0,0,0,.08); border-color:#c8e6d4 !important }

          /* Button micro-interactions */
          .cn-btn { transition:background .18s ease,transform .15s ease,color .18s ease,border-color .18s ease; cursor:pointer }
          .cn-btn:hover  { transform:translateY(-1px) }
          .cn-btn:active { transform:scale(0.98) }

          /* Skeleton pulse */
          @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }

          /* Reduced motion */
          @media (prefers-reduced-motion: reduce) {
            .reveal,.cn-card,.cn-btn { transition:none !important }
            .reveal { opacity:1 !important; transform:none !important }
          }
        `}</style>
      </body>
    </html>
  )
}

/**
 * apps/web/app/layout.tsx
 * FIXED: Global styles imported inline (no missing CSS file dependency),
 * metadata, favicon, motion system all present.
 */
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title:       { default: 'Code Nation — Helping Organizations Build Digital Capacity', template: '%s — Code Nation' },
  description: 'Corporate tech training, software development, and digital transformation for organizations, governments, and institutions.',
  icons:       { icon: '/images/logo.png', apple: '/images/logo.png' },
  openGraph: {
    title:       'Code Nation',
    description: 'Corporate tech training and technology solutions',
    siteName:    'Code Nation',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin:0, padding:0, fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif', background:'#fff', color:'#0a0a0a' }}>
        {children}

        <style>{`
          *, *::before, *::after { box-sizing: border-box }
          html { scroll-behavior: smooth }
          img  { max-width: 100%; display: block }
          a    { color: inherit }
          :root { accent-color: #1d7a3e }
          ::-webkit-scrollbar        { width: 6px }
          ::-webkit-scrollbar-track  { background: transparent }
          ::-webkit-scrollbar-thumb  { background: #e5e7eb; border-radius: 99px }

          /* Motion */
          .reveal { opacity:0; transform:translateY(22px); transition:opacity .55s cubic-bezier(.16,1,.3,1),transform .55s cubic-bezier(.16,1,.3,1); will-change:transform,opacity }
          .reveal.visible { opacity:1; transform:translateY(0) }
          .cn-card { transition:transform .22s cubic-bezier(.16,1,.3,1),box-shadow .22s cubic-bezier(.16,1,.3,1),border-color .22s ease }
          .cn-card:hover { transform:translateY(-3px); box-shadow:0 10px 30px rgba(0,0,0,.08); border-color:#c8e6d4 !important }
          .cn-btn { transition:background .18s ease,transform .15s ease,color .18s ease,border-color .18s ease; cursor:pointer }
          .cn-btn:hover { transform:translateY(-1px) }
          .cn-btn:active { transform:scale(0.98) }
          .nav-link { position:relative }
          .nav-link::after { content:''; position:absolute; bottom:-2px; left:0; width:0; height:2px; background:#1d7a3e; transition:width .22s cubic-bezier(.16,1,.3,1) }
          .nav-link:hover::after, .nav-link.active::after { width:100% }

          @media (prefers-reduced-motion: reduce) {
            .reveal,.cn-card,.cn-btn { transition:none !important }
            .reveal { opacity:1 !important; transform:none !important }
          }
        `}</style>
      </body>
    </html>
  )
}

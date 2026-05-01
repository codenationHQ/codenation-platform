# Code Nation Platform

Corporate website + LMS platform for Code Nation — a corporate training and technology solutions company.

## Structure

```
codenation-platform/
├── apps/
│   ├── web/          → Corporate website  (Next.js, port 3000)
│   └── lms/          → LMS platform       (Next.js, port 3001)
├── packages/
│   ├── ui/           → Shared components  (Navbar, Footer, Reveal, LmsNavbar, LmsFooter)
│   ├── lib/          → Shared logic       (Prisma, API client, types)
│   └── config/       → Shared TypeScript config
├── docs/
│   └── SETUP_AND_DEPLOYMENT.md
├── turbo.json
├── pnpm-workspace.yaml
└── package.json
```

## Quick Start

### 1. Prerequisites
- Node.js 20+
- pnpm 9+  
- PostgreSQL 15+

### 2. Install
```bash
pnpm install
```

### 3. Logo — REQUIRED
Place the Code Nation logo PNG in both apps:
```bash
cp your-logo.png apps/web/public/images/logo.png
cp your-logo.png apps/lms/public/images/logo.png
```

### 4. Environment variables
```bash
cp apps/lms/.env.example apps/lms/.env.local
cp apps/web/.env.example apps/web/.env.local
# Fill in DATABASE_URL and JWT_SECRET at minimum
```

### 5. Database setup
```bash
cd packages/lib
npx prisma migrate dev --name init
npx prisma db seed
```

### 6. Run
```bash
pnpm dev
```
- Corporate site: http://localhost:3000
- LMS platform:   http://localhost:3001

## Test Accounts
| Role    | Email                    | Password     |
|---------|--------------------------|--------------|
| Admin   | admin@codenation.ng      | admin1234    |
| Student | ada@example.com          | student1234  |

## Tech Stack
- **Frontend:** Next.js 14 (App Router), TypeScript, inline styles + motion CSS
- **Backend:** Next.js API Routes, Prisma ORM, PostgreSQL
- **Auth:** Custom JWT (jose library)
- **Payments:** Paystack (NGN)
- **Monorepo:** Turborepo + pnpm workspaces

## See Also
`docs/SETUP_AND_DEPLOYMENT.md` — full deployment guide including Vercel + Neon + Paystack webhook setup.

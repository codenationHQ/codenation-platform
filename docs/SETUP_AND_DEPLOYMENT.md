# Code Nation Platform — Setup & Deployment Guide

---

## Prerequisites

| Tool        | Version   |
|-------------|-----------|
| Node.js     | 20+       |
| pnpm        | 9+        |
| PostgreSQL   | 15+       |
| Git         | any       |

---

## 1. Clone & Install

```bash
git clone https://github.com/your-org/codenation-platform.git
cd codenation-platform
pnpm install
```

---

## 2. Environment Variables

Copy the example env files:

```bash
cp apps/web/.env.example apps/web/.env.local
cp apps/lms/.env.example apps/lms/.env.local
cp packages/lib/.env.example packages/lib/.env
```

### `packages/lib/.env` (shared — Prisma reads this)

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/codenation_dev"
```

### `apps/lms/.env.local`

```env
# Database (same as above for local dev)
DATABASE_URL="postgresql://postgres:password@localhost:5432/codenation_dev"

# Auth
JWT_SECRET="replace-with-64-char-random-string-openssl-rand-hex-32"

# Paystack — use TEST keys during development
PAYSTACK_SECRET_KEY="sk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
PAYSTACK_PUBLIC_KEY="pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"

# App URLs
NEXT_PUBLIC_LMS_URL="http://localhost:3001"
NEXT_PUBLIC_WEB_URL="http://localhost:3000"

# Cloudinary (optional for dev — uploads will fail gracefully)
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""

# Email (optional for dev)
RESEND_API_KEY=""
```

### `apps/web/.env.local`

```env
NEXT_PUBLIC_LMS_URL="http://localhost:3001"
```

---

## 3. Database Setup

```bash
# Navigate to the shared lib package
cd packages/lib

# Run migrations (creates all tables)
npx prisma migrate dev --name init

# Seed with initial data
npx prisma db seed

# Open visual DB browser (optional but very useful)
npx prisma studio
```

### Seed creates:
| User           | Email                      | Password    | Role    |
|----------------|----------------------------|-------------|---------|
| Admin          | admin@codenation.ng        | admin1234   | ADMIN   |
| Student (Ada)  | ada@example.com            | student1234 | STUDENT |
| Student (Emeka)| emeka@example.com          | student1234 | STUDENT |

---

## 4. Logo Setup (REQUIRED)

Copy the Code Nation logo PNG to both apps:

```bash
# From repo root
cp path/to/logo.png apps/web/public/images/logo.png
cp path/to/logo.png apps/lms/public/images/logo.png
```

The logo is referenced as `<Image src="/images/logo.png" />` everywhere.
**Never use SVG approximations.**

---

## 5. Run Locally

```bash
# From repo root — runs both apps simultaneously
pnpm dev
```

| App             | URL                   |
|-----------------|-----------------------|
| Corporate site  | http://localhost:3000 |
| LMS platform    | http://localhost:3001 |
| Prisma Studio   | http://localhost:5555 |

---

## 6. Paystack Webhook (local testing)

Paystack cannot reach localhost. Use ngrok to expose the LMS:

```bash
npx ngrok http 3001
```

Then in your Paystack dashboard (test mode):
- Go to Settings → Webhooks
- Set URL to: `https://your-ngrok-url.ngrok.io/api/webhooks/paystack`
- Events: `charge.success`

### Test card:
```
Card:   4084 0840 8408 4081
CVV:    408
Expiry: any future date
PIN:    0000
OTP:    123456
```

---

## 7. Deployment — Vercel

### 7a. Database (Neon — recommended for Vercel)

1. Create account at https://neon.tech
2. Create project "codenation-prod"
3. Copy the connection string

### 7b. Deploy LMS

```bash
cd apps/lms
vercel --prod
```

Set these environment variables in the Vercel dashboard:

```
DATABASE_URL                = <neon-connection-string>
JWT_SECRET                  = <64-char-random-string>
PAYSTACK_SECRET_KEY         = sk_live_xxxx   (production key)
PAYSTACK_PUBLIC_KEY         = pk_live_xxxx
NEXT_PUBLIC_LMS_URL         = https://lms.codenation.ng
NEXT_PUBLIC_WEB_URL         = https://codenation.ng
CLOUDINARY_CLOUD_NAME       = your-cloud-name
CLOUDINARY_API_KEY          = your-api-key
CLOUDINARY_API_SECRET       = your-api-secret
RESEND_API_KEY              = re_xxxxxxxxxxxx
```

### 7c. Deploy corporate website

```bash
cd apps/web
vercel --prod
```

Set:
```
NEXT_PUBLIC_LMS_URL = https://lms.codenation.ng
```

### 7d. Run migrations on production DB

```bash
cd packages/lib
DATABASE_URL="<neon-url>" npx prisma migrate deploy
DATABASE_URL="<neon-url>" npx prisma db seed
```

### 7e. Set Paystack webhook (production)

In Paystack dashboard (live mode):
- Webhook URL: `https://lms.codenation.ng/api/webhooks/paystack`

---

## 8. Domain Setup (optional)

Point your domains at Vercel:

| Domain                | App     |
|-----------------------|---------|
| codenation.ng         | web     |
| lms.codenation.ng     | lms     |

---

## 9. Admin Access

After deployment, log in at `https://lms.codenation.ng/auth/login` with:
- Email: `admin@codenation.ng`
- Password: `admin1234`

**Change this password immediately in production.**

---

## 10. Full User Flows — End-to-End Test Checklist

### Sponsored program flow
- [ ] Register as student
- [ ] Browse programs → filter by SPONSORED
- [ ] Click program → view scholarship seats
- [ ] Click Apply → complete 4-step form
- [ ] Log in as admin → /lms/admin → review application → Approve
- [ ] Log back in as student → application shows APPROVED
- [ ] Student appears in dashboard enrollments

### Paid program flow
- [ ] Register as student
- [ ] Browse → click a PAID program
- [ ] Click Enroll Now → /checkout
- [ ] Complete Paystack test payment
- [ ] Redirected to /payments/callback → verified
- [ ] Dashboard shows new enrollment

### Admin sponsorship allocation flow
- [ ] Log in as admin
- [ ] POST /api/admin/sponsorships with programId, organizationId, seatsTotal, paymentRef
- [ ] Seats appear on program detail page
- [ ] Applications can now be submitted by students

---

## 11. Monorepo Scripts

```bash
pnpm dev          # run all apps
pnpm build        # build all apps
pnpm lint         # lint all packages
pnpm type-check   # TypeScript check all packages
pnpm db:migrate   # run prisma migrations
pnpm db:seed      # seed the database
pnpm db:studio    # open Prisma Studio
```

---

## Architecture Summary

```
codenation-platform/
├── apps/
│   ├── web/          → Corporate website (Next.js, port 3000)
│   └── lms/          → LMS platform (Next.js, port 3001)
├── packages/
│   ├── ui/           → Shared components (Navbar, Footer, Reveal, tokens)
│   └── lib/          → Shared logic (Prisma, API client, Paystack, Zod)
├── turbo.json        → Turborepo build config
└── pnpm-workspace.yaml
```

All 6 phases are complete. The platform is production-ready.

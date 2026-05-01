// packages/lib/prisma/seed.ts
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Code Nation database…')

  const [adminPass, studentPass] = await Promise.all([
    bcrypt.hash('admin1234',   12),
    bcrypt.hash('student1234', 12),
  ])

  const admin = await prisma.user.upsert({
    where:  { email: 'admin@codenation.ng' },
    update: {},
    create: { email: 'admin@codenation.ng', name: 'Code Nation Admin', role: 'ADMIN', password: adminPass, emailVerified: true },
  })

  const ada = await prisma.user.upsert({
    where:  { email: 'ada@example.com' },
    update: {},
    create: { email: 'ada@example.com', name: 'Ada Okonkwo', role: 'STUDENT', password: studentPass, emailVerified: true },
  })

  await prisma.user.upsert({
    where:  { email: 'emeka@example.com' },
    update: {},
    create: { email: 'emeka@example.com', name: 'Emeka Nwosu', role: 'STUDENT', password: studentPass, emailVerified: true },
  })

  const cats = await Promise.all([
    prisma.category.upsert({ where: { slug: 'web-development' }, update: {}, create: { name: 'Web Development', slug: 'web-development' } }),
    prisma.category.upsert({ where: { slug: 'data-science'    }, update: {}, create: { name: 'Data Science',    slug: 'data-science'    } }),
    prisma.category.upsert({ where: { slug: 'cybersecurity'   }, update: {}, create: { name: 'Cybersecurity',   slug: 'cybersecurity'   } }),
    prisma.category.upsert({ where: { slug: 'product-design'  }, update: {}, create: { name: 'Product Design',  slug: 'product-design'  } }),
  ])

  const org = await prisma.organization.upsert({
    where:  { slug: 'nitda' },
    update: {},
    create: { name: 'NITDA', slug: 'nitda', industry: 'Government', website: 'https://nitda.gov.ng' },
  })

  const programs = await Promise.all([
    prisma.program.upsert({
      where:  { slug: 'nitda-software-dev-bootcamp' },
      update: {},
      create: { title: 'NITDA Software Development Bootcamp', slug: 'nitda-software-dev-bootcamp', description: 'A fully-funded 12-week intensive program for Nigerians aged 18–35. Sponsored by NITDA under the Digital Economy mandate.', type: 'SPONSORED', status: 'OPEN', durationWeeks: 12, instructor: 'Code Nation Team', maxEnrollment: 100, startDate: new Date('2025-09-01'), categoryId: cats[0].id, organizationId: org.id },
    }),
    prisma.program.upsert({
      where:  { slug: 'fullstack-web-development' },
      update: {},
      create: { title: 'Full-Stack Web Development', slug: 'fullstack-web-development', description: 'Comprehensive full-stack program covering React, Node.js, PostgreSQL, and deployment. Industry-ready in 16 weeks.', type: 'PAID', status: 'OPEN', price: 150000, currency: 'NGN', durationWeeks: 16, instructor: 'Tunde Adeyemi', maxEnrollment: 50, startDate: new Date('2025-08-15'), categoryId: cats[0].id },
    }),
    prisma.program.upsert({
      where:  { slug: 'cybersecurity-fundamentals' },
      update: {},
      create: { title: 'Cybersecurity Fundamentals', slug: 'cybersecurity-fundamentals', description: 'Learn ethical hacking, network security, and SOC operations from industry practitioners.', type: 'PAID', status: 'OPEN', price: 120000, currency: 'NGN', durationWeeks: 10, instructor: 'Kelechi Eze', maxEnrollment: 40, startDate: new Date('2025-10-01'), categoryId: cats[2].id },
    }),
  ])

  // Sponsorship allocation for the NITDA program
  await prisma.sponsorshipAllocation.upsert({
    where:  { id: 'seed-alloc-001' },
    update: {},
    create: { id: 'seed-alloc-001', programId: programs[0].id, organizationId: org.id, seatsTotal: 100, seatsUsed: 0, amountPaid: 15000000, currency: 'NGN', paymentMethod: 'Bank Transfer', paymentRef: 'NITDA-2025-001', confirmedBy: admin.id, confirmedAt: new Date() },
  })

  // Sample application
  await prisma.application.upsert({
    where:  { userId_programId: { userId: ada.id, programId: programs[0].id } },
    update: {},
    create: { userId: ada.id, programId: programs[0].id, status: 'APPROVED', motivation: 'I want to build software that solves real problems for Nigerians and contribute to the tech ecosystem.', experience: '1 year of self-taught HTML/CSS/JS', isScholarship: true, reviewedBy: admin.id, reviewedAt: new Date() },
  })

  // Sample enrollment
  await prisma.enrollment.upsert({
    where:  { userId_programId: { userId: ada.id, programId: programs[0].id } },
    update: {},
    create: { userId: ada.id, programId: programs[0].id, progress: 30 },
  })

  // Sample partnership inquiry
  await prisma.partnership.upsert({
    where:  { id: 'seed-partner-001' },
    update: {},
    create: { id: 'seed-partner-001', orgName: 'Sterling Bank', contactName: 'Fatima Usman', contactEmail: 'fatima@sterlingbank.com', contactPhone: '08012345678', budget: '₦2M–₦5M', goals: 'Train 50 junior engineers in cloud and DevOps over 6 months.', audienceSize: 50, status: 'IN_REVIEW' },
  })

  console.log('✅ Seed complete.')
  console.log('')
  console.log('Test accounts:')
  console.log('  Admin:   admin@codenation.ng / admin1234')
  console.log('  Student: ada@example.com    / student1234')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())

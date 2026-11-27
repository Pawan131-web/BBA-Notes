// backend/scripts/seedTestDb.js
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import bcrypt from 'bcryptjs'
import pkg from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const { PrismaClient } = pkg

const envTestPath = fs.existsSync('.env.test') ? '.env.test' : 'backend/.env.test'
if (!fs.existsSync(envTestPath)) {
  console.error(`[test:seed] Error: ${envTestPath} not found.`)
  process.exit(1)
}

const envConfig = dotenv.parse(fs.readFileSync(envTestPath, 'utf8'))
const adapter = new PrismaPg({ connectionString: envConfig.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('[test:seed] Seeding test database with deterministic fixtures...')

  // Clean existing data in reverse dependency order
  try {
    await prisma.paperPage.deleteMany()
    await prisma.paper.deleteMany()
  } catch {}
  await prisma.resource.deleteMany()
  await prisma.unit.deleteMany()
  await prisma.subject.deleteMany()
  await prisma.university.deleteMany()
  await prisma.notice.deleteMany()
  await prisma.message.deleteMany()
  await prisma.user.deleteMany()
  await prisma.siteSetting.deleteMany()
  await prisma.analyticsEvent.deleteMany()

  // 1. Site Settings
  await prisma.siteSetting.createMany({
    data: [
      {
        key: 'featureFlags',
        value: { allowPaperDownload: false, maintenanceMode: false },
      },
      {
        key: 'announcement',
        value: { text: 'Welcome to BBA Easy Notes E2E Test Suite', enabled: true },
      },
      {
        key: 'contact',
        value: { email: 'test@bbaeasynotes.com' },
      },
    ],
  })

  // 2. Admin User
  const adminEmail = envConfig.TEST_ADMIN_EMAIL || 'admin@test.com'
  const adminPassword = envConfig.TEST_ADMIN_PASSWORD || 'TestAdminPassword123!'
  const passwordHash = bcrypt.hashSync(adminPassword, 10)

  try {
    await prisma.$executeRawUnsafe('ALTER SEQUENCE users_id_seq RESTART WITH 1;')
  } catch {}

  await prisma.user.create({
    data: {
      id: 1,
      name: 'Test Administrator',
      email: adminEmail,
      passwordHash,
      role: 'admin',
      tokenVersion: 1,
    },
  })

  // 3. Universities (2)
  const tu = await prisma.university.create({
    data: {
      name: 'Tribhuvan University',
      shortName: 'TU',
      slug: 'tribhuvan-university',
      type: 'university',
      description: 'Tribhuvan University BBA Program',
      logoUrl: '/tu-logo.svg',
    },
  })

  const pu = await prisma.university.create({
    data: {
      name: 'Pokhara University',
      shortName: 'PU',
      slug: 'pokhara-university',
      type: 'university',
      description: 'Pokhara University BBA Program',
      logoUrl: '/pu-logo.jpg',
    },
  })

  // 4. Subjects (6 total)
  // Subject 1: tu-business-mathematics-i (4 published units with table, formula, SVG figure)
  const sub1 = await prisma.subject.create({
    data: {
      universityId: tu.id,
      semester: 1,
      name: 'Business Mathematics I',
      slug: 'tu-business-mathematics-i',
      courseCode: 'MTH 201',
      creditHours: 3,
      domain: 'finance',
      description: 'Matrix algebra, calculus, coordinate geometry, and financial mathematics.',
      coverImageUrl: '/subjects/math-calculus.jpg',
      coverStyle: 'B',
      sortOrder: 1,
      isPublished: true,
      outline: [
        { unitNumber: 1, title: 'Functions, Limits & Continuity', hours: 8 },
        { unitNumber: 2, title: 'Differential Calculus', hours: 10 },
        { unitNumber: 3, title: 'Integral Calculus & Applications', hours: 10 },
        { unitNumber: 4, title: 'Matrix Algebra & Systems of Equations', hours: 10 },
      ],
    },
  })

  // 4 Published units for Subject 1
  await prisma.unit.create({
    data: {
      subjectId: sub1.id,
      unitNumber: 1,
      title: 'Functions, Limits & Continuity',
      summary: 'Mathematical functions, limits, continuity, and cost-revenue optimization models.',
      isPublished: true,
      content: `## Functions and Economic Models

Mathematical modeling provides quantitative foundations for business decision making.

### Cost and Revenue Analysis

| Component | Cost Category | Fixed / Variable | Unit Cost ($) |
| :--- | :--- | :---: | :--- |
| Direct Materials | Production | Variable | 45.00 |
| Direct Labor | Production | Variable | 30.00 |
| Factory Rent | Overhead | Fixed | 12,000.00 |
| Equipment Depreciation | Capital | Fixed | 5,500.00 |

### Mathematical Formulation

The standard economic production frontier and total revenue function can be expressed as:

$$\\frac{dC}{dq} = \\lim_{\\Delta q \\to 0} \\frac{C(q + \\Delta q) - C(q)}{\\Delta q}$$

Where $C(q)$ represents total operational cost and $q$ denotes total output quantity.

### System Architecture Flow

The following figure illustrates the input-process-output transaction cycle:

![System Architecture](/notes-media/_test/test-diagram.svg)

### Key Takeaways

> [!NOTE]
> Marginal revenue equals marginal cost at optimal production volume.
`,
    },
  })

  await prisma.unit.create({
    data: {
      subjectId: sub1.id,
      unitNumber: 2,
      title: 'Differential Calculus',
      summary: 'Rules of differentiation, higher order derivatives, and elasticity of demand.',
      isPublished: true,
      content: `## Differential Calculus in Commerce

Differentiation measures the rate of change of economic variables.

### Rules of Differentiation

Given production function $f(x) = x^n$, the first derivative is:

$$\\frac{d}{dx} x^n = n x^{n-1}$$
`,
    },
  })

  await prisma.unit.create({
    data: {
      subjectId: sub1.id,
      unitNumber: 3,
      title: 'Integral Calculus & Applications',
      summary: 'Indefinite and definite integrals, consumer surplus, and producer surplus.',
      isPublished: true,
      content: `## Integral Calculus

Integration calculates total area, cumulative values, and consumer/producer economic surplus.

$$\\int (ax + b) dx = \\frac{a x^2}{2} + bx + C$$
`,
    },
  })

  await prisma.unit.create({
    data: {
      subjectId: sub1.id,
      unitNumber: 4,
      title: 'Matrix Algebra & Systems of Equations',
      summary: 'Matrix operations, determinants, inverses, and Cramer rule for market equilibria.',
      isPublished: true,
      content: `## Matrix Algebra

Linear systems enable simultaneous clearing of multi-market economic goods.

$$\\det(A) = ad - bc$$
`,
    },
  })

  // Subject 2: tu-foundation-of-business-management (2 published, 1 draft unit)
  const sub2 = await prisma.subject.create({
    data: {
      universityId: tu.id,
      semester: 1,
      name: 'Foundation of Business Management',
      slug: 'tu-foundation-of-business-management',
      courseCode: 'MGT 201',
      creditHours: 3,
      domain: 'management',
      description: 'Principles and functions of management, organizational structure and leadership.',
      coverImageUrl: '/subjects/pom.jpg',
      coverStyle: 'A',
      sortOrder: 2,
      isPublished: true,
      outline: [
        { unitNumber: 1, title: 'Introduction to Management', hours: 8 },
        { unitNumber: 2, title: 'Planning and Strategic Goal Setting', hours: 10 },
        { unitNumber: 3, title: 'Organizing and Work Design', hours: 10 },
      ],
    },
  })

  await prisma.unit.create({
    data: {
      subjectId: sub2.id,
      unitNumber: 1,
      title: 'Introduction to Management',
      summary: 'Concepts of management, managerial levels, roles, and historical evolution.',
      isPublished: true,
      content: `## Introduction to Management

Management is the process of coordinating resources to achieve organizational objectives effectively.
`,
    },
  })

  await prisma.unit.create({
    data: {
      subjectId: sub2.id,
      unitNumber: 2,
      title: 'Planning and Strategic Goal Setting',
      summary: 'Types of plans, SMART goal formulation, and SWOT analysis.',
      isPublished: true,
      content: `## Planning in Modern Organizations

Planning forms the foundational prerequisite for organizing, leading, and controlling.
`,
    },
  })

  // Draft Unit (isPublished: false)
  await prisma.unit.create({
    data: {
      subjectId: sub2.id,
      unitNumber: 3,
      title: 'Organizing and Work Design',
      summary: 'Organizational hierarchy, authority delegation, and departmental structures.',
      isPublished: false,
      content: `## Organizing Work Design (DRAFT)

This draft unit is strictly unpublished and undergoing editorial review.
`,
    },
  })

  // Subject 3: tu-micro-economics-for-business (5th of the five original TU books, published)
  const sub3 = await prisma.subject.create({
    data: {
      universityId: tu.id,
      semester: 1,
      name: 'Micro Economics for Business',
      slug: 'tu-micro-economics-for-business',
      courseCode: 'ECO 201',
      creditHours: 3,
      domain: 'economics',
      description: 'Consumer choice, demand elasticity, market structures, and price determination.',
      coverImageUrl: '/subjects/micro.jpg',
      coverStyle: 'B',
      sortOrder: 3,
      isPublished: true,
      outline: [
        { unitNumber: 1, title: 'Theory of Consumer Behavior', hours: 10 },
      ],
    },
  })

  await prisma.unit.create({
    data: {
      subjectId: sub3.id,
      unitNumber: 1,
      title: 'Theory of Consumer Behavior',
      summary: 'Cardinal and ordinal utility analysis, indifference curves, and budget constraints.',
      isPublished: true,
      content: `## Theory of Consumer Behavior

Consumer choice and utility maximization in commercial markets.
`,
    },
  })

  // Subject 4: tu-english-i (published with NO units)
  await prisma.subject.create({
    data: {
      universityId: tu.id,
      semester: 1,
      name: 'English I',
      slug: 'tu-english-i',
      courseCode: 'ENG 201',
      creditHours: 3,
      domain: 'management',
      description: 'Academic reading, critical analysis, and composition skills.',
      coverImageUrl: '/subjects/bc.jpg',
      coverStyle: 'A',
      sortOrder: 4,
      isPublished: true,
      outline: [
        { unitNumber: 1, title: 'Critical Reading', hours: 8 },
        { unitNumber: 2, title: 'Academic Essay Composition', hours: 10 },
      ],
    },
  })

  // Subject 5: tu-it-and-applications (published with outline only, no units)
  await prisma.subject.create({
    data: {
      universityId: tu.id,
      semester: 1,
      name: 'IT and Applications',
      slug: 'tu-it-and-applications',
      courseCode: 'ITC 201',
      creditHours: 3,
      domain: 'information technology',
      description: 'Computer architectures, operating systems, and business software tools.',
      coverImageUrl: '/subjects/digital-tech.jpg',
      coverStyle: 'D',
      sortOrder: 5,
      isPublished: true,
      outline: [
        { unitNumber: 1, title: 'Computer Hardware & Architecture', hours: 8 },
        { unitNumber: 2, title: 'Operating Systems & System Software', hours: 8 },
        { unitNumber: 3, title: 'Networking Fundamentals & Internet Protocols', hours: 10 },
        { unitNumber: 4, title: 'Database Concepts & Cloud Computing', hours: 10 },
      ],
    },
  })

  // Subject 6: pu-intro-to-business (Pokhara University subject: has units but UNPUBLISHED)
  const sub6 = await prisma.subject.create({
    data: {
      universityId: pu.id,
      semester: 1,
      name: 'Introduction to Business',
      slug: 'pu-intro-to-business',
      courseCode: 'BUS 101',
      creditHours: 3,
      domain: 'management',
      description: 'Pokhara University Introduction to Business (draft syllabus).',
      coverImageUrl: '/subjects/pom.jpg',
      coverStyle: 'A',
      sortOrder: 1,
      isPublished: false, // Unpublished subject with units!
      outline: [
        { unitNumber: 1, title: 'Business Fundamentals', hours: 8 },
      ],
    },
  })

  await prisma.unit.create({
    data: {
      subjectId: sub6.id,
      unitNumber: 1,
      title: 'Business Fundamentals',
      summary: 'Scope of business, forms of ownership, and business ethics.',
      isPublished: true,
      content: `## Business Fundamentals

This unit belongs to an unpublished Pokhara University subject.
`,
    },
  })

  // 5. Resources (approved & unapproved)
  await prisma.resource.create({
    data: {
      subjectId: sub1.id,
      type: 'syllabus',
      title: 'TU Business Mathematics I Curriculum 2024',
      url: 'https://example.com/syllabus-math-1.pdf',
      year: 2024,
      sharedBy: 'TU Faculty of Management',
      isApproved: true,
    },
  })

  await prisma.resource.create({
    data: {
      subjectId: sub1.id,
      type: 'past_paper',
      title: 'TU 2023 Board Examination Question Paper',
      url: 'https://bbaeasynotes.com/papers/tu/sem1/math1-2023.jpg',
      year: 2023,
      sharedBy: 'Student Contributor',
      isApproved: true,
    },
  })

  // Unapproved resource
  await prisma.resource.create({
    data: {
      subjectId: sub1.id,
      type: 'model_paper',
      title: 'Draft Model Paper 2025 (Pending Moderation)',
      url: 'https://example.com/draft-model-paper.pdf',
      year: 2025,
      sharedBy: 'Anonymous User',
      isApproved: false,
    },
  })

  // Resource for PU subject
  await prisma.resource.create({
    data: {
      subjectId: sub6.id,
      type: 'syllabus',
      title: 'PU Business Communication Syllabus 2023',
      url: 'https://example.com/pu-syllabus.pdf',
      year: 2023,
      sharedBy: 'PU Academic Desk',
      isApproved: true,
    },
  })

  // 6. Notices (3: one pinned, one draft, one story)
  await prisma.notice.create({
    data: {
      title: 'BBA First Semester Examination Routine Announced',
      body: 'Tribhuvan University Examination Controller Office has published the official routine for 2026.',
      type: 'notice',
      isPinned: true,
      isPublished: true,
      publishedAt: new Date(),
    },
  })

  await prisma.notice.create({
    data: {
      title: 'Internal Faculty Development Workshop (Draft Notice)',
      body: 'Faculty training schedule for spring semester curriculum updates.',
      type: 'notice',
      isPinned: false,
      isPublished: false, // Draft notice
      publishedAt: null,
    },
  })

  await prisma.notice.create({
    data: {
      title: 'From Struggling with Calculus to BBA Merit List: A Student Story',
      body: 'Read how consistent problem-solving helped a second-year BBA student master quantitative courses.',
      type: 'story',
      isPinned: false,
      isPublished: true,
      publishedAt: new Date(),
    },
  })

  // 7. Messages (2)
  await prisma.message.create({
    data: {
      type: 'contact',
      name: 'Alice Sharma',
      email: 'alice@example.com',
      message: 'Hello, could you please add more solved examples for Business Statistics?',
      status: 'new',
    },
  })

  await prisma.message.create({
    data: {
      type: 'request',
      name: 'Bikash Thapa',
      email: 'bikash@example.com',
      message: 'Requesting past question solutions for Pokhara University Semester 2.',
      status: 'read',
    },
  })

  console.log('[test:seed] Database seeded successfully with 2 universities, 6 subjects, 3 notices, 2 messages, resources, and admin user.')
}

main()
  .catch((err) => {
    console.error('[test:seed] Error during seed:', err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

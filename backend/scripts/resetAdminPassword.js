// scripts/resetAdminPassword.js
// Resets an admin user's password directly in the database.
// Usage: node scripts/resetAdminPassword.js <email> <newPassword>
// Or without args to list existing users: node scripts/resetAdminPassword.js

import 'dotenv/config'
import bcrypt from 'bcryptjs'
import prisma from '../src/lib/prisma.js'

async function main() {
  const email = process.argv[2]
  const newPassword = process.argv[3]

  if (!email || !newPassword) {
    console.log('\n=== Existing Users in Database ===')
    const users = await prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true },
    })
    console.table(users)
    console.log('\nUsage to reset password:')
    console.log('  node scripts/resetAdminPassword.js <email> <new_password>\n')
    process.exit(0)
  }

  const user = await prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
  })

  if (!user) {
    console.error(`User with email "${email}" not found.`)
    process.exit(1)
  }

  const hash = await bcrypt.hash(newPassword, 12)
  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash: hash,
      tokenVersion: { increment: 1 },
    },
  })

  console.log(`\n✓ Password for ${user.email} (${user.role}) has been reset successfully!`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

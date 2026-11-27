#!/usr/bin/env node
// scripts/createAdmin.js
// Interactive CLI to create an admin user.
// Run with: npm run create-admin
//
// Security rules:
//   - Password is read from an interactive TTY prompt (hidden input), never from
//     command-line arguments or environment variables
//   - Password is never printed or logged
//   - Minimum password length: 12 characters
//   - Passwords must match (asked twice)
//   - Refuses if the email already exists
//   - Hash cost: bcrypt 12

import 'dotenv/config'
import readline from 'readline'
import bcrypt from 'bcryptjs'
import prisma from '../src/lib/prisma.js'

// ─── Helpers ──────────────────────────────────────────────────────────────────

function ask(rl, question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()))
  })
}

/** Prompts for a password with hidden input (no echo). */
function askPassword(question) {
  return new Promise((resolve) => {
    if (!process.stdin.isTTY) {
      console.error('[create-admin] stdin is not a TTY — cannot prompt securely.')
      process.exit(1)
    }

    process.stdout.write(question)

    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true,
    })

    // Disable echoing by writing a custom prompt and capturing input directly
    // We use the readline 'line' event with the output muted
    let password = ''

    // Mute stdout so characters are not echoed
    rl.on('line', (line) => {
      password = line
      rl.close()
    })

    // Override _writeToOutput to suppress echoing
    rl._writeToOutput = () => {}

    rl.on('close', () => {
      process.stdout.write('\n')
      resolve(password)
    })
  })
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })

  console.log('\n=== Create Admin User ===\n')

  const name = await ask(rl, 'Full name: ')
  if (!name) {
    console.error('Name is required.')
    rl.close()
    process.exit(1)
  }

  const email = (await ask(rl, 'Email address: ')).toLowerCase()
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    console.error('A valid email address is required.')
    rl.close()
    process.exit(1)
  }

  rl.close() // close the echoing readline before password prompts

  const password1 = await askPassword('Password (min 12 chars, hidden): ')

  if (password1.length < 12) {
    console.error('Password must be at least 12 characters.')
    process.exit(1)
  }

  const password2 = await askPassword('Confirm password: ')

  if (password1 !== password2) {
    console.error('Passwords do not match.')
    // Explicitly clear references — JS has no guaranteed memory zeroing,
    // but we avoid keeping them in scope any longer than necessary.
    process.exit(1)
  }

  // Check for existing email
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    console.error('A user with that email already exists.')
    process.exit(1)
  }

  console.log('\nHashing password…')
  const passwordHash = await bcrypt.hash(password1, 12)

  const user = await prisma.user.create({
    data: { name, email, passwordHash, role: 'admin' },
    select: { id: true, name: true, role: true, createdAt: true },
  })

  console.log('\n✓ Admin user created successfully:')
  console.log(`  ID:   ${user.id}`)
  console.log(`  Name: ${user.name}`)
  console.log(`  Role: ${user.role}`)

  await prisma.$disconnect()
  process.exit(0)
}

main().catch((err) => {
  const errorLabel =
    typeof err?.code === 'string' && /^P\d{4}$/.test(err.code)
      ? err.code
      : (err?.name || 'Error')
  console.error(`[${new Date().toISOString()}] [create-admin] ${errorLabel}`)
  process.exit(1)
})

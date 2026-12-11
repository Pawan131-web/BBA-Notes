// lib/email.js
// Handles sending email verification codes and security alerts via Gmail SMTP.

import nodemailer from 'nodemailer'

const SMTP_USER = process.env.SMTP_USER
const SMTP_PASS = process.env.SMTP_PASS

const transporter =
  SMTP_USER && SMTP_PASS
    ? nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: SMTP_USER,
          pass: SMTP_PASS,
        },
      })
    : null

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Sends a 6-digit verification code for Step 1 or Step 2 of the two-tier verification flow.
 *
 * @param {Object} params
 * @param {string} params.recipientEmail - The specific email address receiving this code.
 * @param {string} params.accountEmail - The administrator account being logged into.
 * @param {string} params.code - The 6-digit OTP code.
 * @param {number} params.step - 1 (Primary Account) or 2 (Master Authorization).
 * @param {string} [params.ip] - IP address of the requester.
 * @param {string} [params.userAgent] - Browser / User-Agent of the requester.
 */
export async function sendAdminLoginOtp({
  recipientEmail,
  accountEmail,
  code,
  step = 1,
  ip = 'Unknown',
  userAgent = 'Unknown',
}) {
  if (!transporter) {
    throw new Error('SMTP credentials (SMTP_USER, SMTP_PASS) are not configured')
  }

  const targetRecipient = (recipientEmail || accountEmail).trim().toLowerCase()
  const safeAccountEmail = escapeHtml(accountEmail)
  const safeTargetRecipient = escapeHtml(targetRecipient)
  const safeCode = escapeHtml(code)
  const safeIp = escapeHtml(ip)

  const formattedTime = new Date().toLocaleString('en-US', {
    timeZone: 'Asia/Kathmandu',
    dateStyle: 'medium',
    timeStyle: 'medium',
  })
  const safeFormattedTime = escapeHtml(formattedTime)

  const isStep1 = step === 1
  const stepTitle = isStep1
    ? '🔐 Step 1 of 2: Primary Account Verification'
    : '🛡️ Step 2 of 2: Master Security Authorization'
  const stepBadge = isStep1 ? 'STEP 1 OF 2 • PRIMARY VERIFICATION' : 'STEP 2 OF 2 • MASTER AUTHORIZATION'
  const stepDesc = isStep1
    ? `A sign-in attempt was initiated for administrator account <strong>${safeAccountEmail}</strong>. Enter the 6-digit code below to complete Step 1:`
    : `Primary authentication for <strong>${safeAccountEmail}</strong> was approved. To grant console access, enter the master security authorization code below dispatched to <strong>${safeTargetRecipient}</strong>:`

  const subject = isStep1
    ? `🔐 [Step 1 of 2] Code: ${code} - Primary Account Verification`
    : `🛡️ [Step 2 of 2] Code: ${code} - Master Security Authorization`
  const safeSubject = escapeHtml(subject)

  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${safeSubject}</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #F8FAFC; color: #0F172A; margin: 0; padding: 24px; }
        .card { max-width: 520px; margin: 0 auto; background: #FFFFFF; border-radius: 20px; border: 1px solid #E2E8F0; padding: 36px 32px; box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.08); }
        .badge { display: inline-block; padding: 5px 12px; background: ${isStep1 ? '#FFF7ED' : '#F0FDF4'}; color: ${isStep1 ? '#EA580C' : '#16A34A'}; border: 1px solid ${isStep1 ? '#FED7AA' : '#BBF7D0'}; border-radius: 9999px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; }
        h1 { font-size: 22px; font-weight: 800; color: #0F172A; margin: 18px 0 8px; letter-spacing: -0.02em; }
        p { font-size: 14px; line-height: 1.6; color: #475569; margin: 0 0 20px; }
        .code-box { background: #0F172A; color: #FFFFFF; border-radius: 14px; padding: 22px; text-align: center; margin: 24px 0; letter-spacing: 0.28em; font-size: 34px; font-weight: 900; font-family: 'Courier New', monospace; box-shadow: inset 0 2px 4px rgba(0,0,0,0.2); }
        .info-table { width: 100%; border-collapse: collapse; font-size: 12px; margin-top: 20px; border-top: 1px solid #F1F5F9; padding-top: 14px; }
        .info-table td { padding: 6px 0; color: #64748B; }
        .info-table td.val { text-align: right; color: #0F172A; font-weight: 600; }
        .alert-box { background: #FEF2F2; border: 1px solid #FEE2E2; border-radius: 12px; padding: 14px; margin-top: 24px; font-size: 12px; color: #991B1B; line-height: 1.5; }
        .footer { text-align: center; font-size: 11px; color: #94A3B8; margin-top: 24px; }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="badge">${stepBadge}</div>
        <h1>${stepTitle}</h1>
        <p>${stepDesc}</p>
        
        <div class="code-box">${safeCode}</div>

        <p style="font-size: 13px; text-align: center; color: #64748B; margin-bottom: 24px;">
          ⏱️ This code expires in <strong>10 minutes</strong>.
        </p>

        <table class="info-table">
          <tr>
            <td>Target Account:</td>
            <td class="val">${safeAccountEmail}</td>
          </tr>
          <tr>
            <td>Code Dispatched To:</td>
            <td class="val">${safeTargetRecipient}</td>
          </tr>
          <tr>
            <td>Time (Nepal Standard Time):</td>
            <td class="val">${safeFormattedTime}</td>
          </tr>
          <tr>
            <td>Client IP:</td>
            <td class="val">${safeIp}</td>
          </tr>
        </table>

        <div class="alert-box">
          <strong>⚠️ Did not initiate this sign-in?</strong> If you or an administrator did not request this, your console remains protected because all sign-ins require sequential approval through both registered emails.
        </div>
      </div>
      <div class="footer">
        BBA Easy Notes Management & Administration Console • Two-Tier Verification Dispatch
      </div>
    </body>
    </html>
  `

  const mailOptions = {
    from: `"BBA Easy Notes Security" <${SMTP_USER}>`,
    to: targetRecipient,
    subject,
    text: `Your BBA Easy Notes admin login verification code (${stepTitle}) is: ${code}\n\nAccount: ${accountEmail}\nRecipient: ${targetRecipient}\nExpires in 10 minutes.\nTime: ${formattedTime}\nIP: ${ip}`,
    html,
  }

  return transporter.sendMail(mailOptions)
}

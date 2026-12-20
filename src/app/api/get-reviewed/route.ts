import { NextRequest, NextResponse } from 'next/server'

// Same delivery setup as the sponsored-posts form on pieterborremans.com:
// Resend, RESEND_API_KEY, optional RESEND_FROM_EMAIL, in-memory per-IP limit,
// honeypot, plain-text email only.

export const dynamic = 'force-dynamic'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const ACCESS = ['Yes, full access', 'Yes, a free plan is enough', 'No']

const REQUEST_INBOX = 'p@point7.be'

// Default sender, unless RESEND_FROM_EMAIL overrides it.
const DEFAULT_FROM = 'Pieter Borremans <request@pieterborremans.com>'

// Per-IP limit. In-memory, so it resets on cold starts and isn't shared
// between serverless instances: a basic brake, not a hard guarantee.
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 60 * 60 * 1000
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  // Keep the map from growing forever.
  if (hits.size > 5000) {
    for (const [key, times] of Array.from(hits)) {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key)
    }
  }
  return false
}

// Remove HTML tags and control characters from every user value. The email is
// plain text only (no HTML body), so nothing is ever rendered as markup.
function clean(value: string): string {
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
}

// Same as clean, and also removes line breaks (names, subjects, headers).
function cleanLine(value: string): string {
  return clean(value).replace(/[\r\n\u2028\u2029]+/g, ' ').replace(/\s+/g, ' ').trim()
}

function str(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function fail(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status })
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown> = {}
  try {
    body = await request.json()
  } catch {
    return fail('Invalid request body', 400)
  }

  // Honeypot: humans never fill this. Pretend success and send nothing.
  if (str(body.company_website).trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (rateLimited(ip)) {
    return fail('Too many requests. Please try again later.', 429)
  }

  const name = cleanLine(str(body.name))
  const email = str(body.email).trim()
  const product = cleanLine(str(body.product))
  const websiteRaw = str(body.website).trim()
  const access = str(body.access).trim()
  const about = clean(str(body.about))

  if (name.length < 1 || name.length > 100) {
    return fail('Name must be 1 to 100 characters', 400)
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254 || /[\r\n]/.test(email)) {
    return fail('A valid email is required', 400)
  }
  if (product.length < 1 || product.length > 100) {
    return fail('Product must be 1 to 100 characters', 400)
  }

  let website = ''
  try {
    const url = new URL(websiteRaw)
    if ((url.protocol === 'http:' || url.protocol === 'https:') && websiteRaw.length <= 300) {
      website = cleanLine(url.toString())
    }
  } catch {
    // falls through to the error below
  }
  if (!website) {
    return fail('A valid website URL is required', 400)
  }

  if (!ACCESS.includes(access)) {
    return fail('Choose one of the listed access options', 400)
  }
  if (about.length < 1 || about.length > 2000) {
    return fail('Tell me what it does (1 to 2000 characters)', 400)
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('Get reviewed: email service is not configured')
    return fail('Something went wrong', 500)
  }

  // Imported here so a missing key returns the 500 above instead of failing at module load.
  const { resend } = await import('../../lib/resend')

  const submittedAt = new Date().toISOString().replace('T', ' ').replace(/\.\d+Z$/, ' UTC')

  const text = [
    'Form: get-reviewed',
    `Name: ${name}`,
    `Email: ${email}`,
    `Product: ${product}`,
    `Website: ${website}`,
    `Free access for a week: ${access}`,
    `Submitted: ${submittedAt}`,
    '',
    'What does it do, and who is it for?',
    about,
  ].join('\n')

  try {
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || DEFAULT_FROM,
      to: REQUEST_INBOX,
      replyTo: email,
      subject: `[get-reviewed] ${product}`,
      text,
    })
    if (error) {
      console.error('Get reviewed: failed to send email:', error)
      return fail('Something went wrong', 500)
    }
  } catch (error) {
    console.error('Get reviewed: failed to send email:', error)
    return fail('Something went wrong', 500)
  }

  return NextResponse.json({ ok: true })
}

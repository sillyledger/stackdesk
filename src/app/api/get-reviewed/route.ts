import { NextRequest, NextResponse } from 'next/server'
import { isValidEmail } from '../../lib/email'
import { CONTACT_EMAIL } from '../../lib/site'

export const dynamic = 'force-dynamic'

const RESEND_URL = 'https://api.resend.com/emails'
const DEFAULT_FROM = 'Stackdesk <onboarding@resend.dev>'
const ACCESS_OPTIONS = ['Yes, full access', 'Yes, a free plan is enough', 'No']
const MAX_BODY_BYTES = 20_000
const ALLOWED_ORIGINS = ['https://stackdesk.work']
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 60 * 60 * 1000

// In-memory per-IP limiter. Per server instance, resets on cold start.
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS)
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [k, v] of Array.from(hits)) {
      if (v.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k)
    }
  }
  return false
}

function originAllowed(origin: string | null): boolean {
  if (!origin) return false
  if (ALLOWED_ORIGINS.includes(origin)) return true
  try {
    const h = new URL(origin).hostname
    if (process.env.NODE_ENV === 'development') return h === 'localhost' || h === '127.0.0.1'
    // Vercel preview deployments
    return process.env.VERCEL_ENV === 'preview' && h.endsWith('.vercel.app')
  } catch {
    return false
  }
}

const fail = (error: string, status: number) =>
  NextResponse.json({ ok: false, error }, { status })

function str(v: unknown): string {
  return typeof v === 'string' ? v.trim() : ''
}

function isHttpUrl(value: string): boolean {
  try {
    const u = new URL(value)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}

export async function POST(request: NextRequest) {
  if (!originAllowed(request.headers.get('origin'))) return fail('Forbidden.', 403)

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
  if (rateLimited(ip)) return fail('Too many requests. Please try again later.', 429)

  const raw = await request.text().catch(() => '')
  if (raw.length > MAX_BODY_BYTES) return fail('Request too large.', 413)

  let body: Record<string, unknown>
  try {
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error()
    body = parsed
  } catch {
    return fail('Invalid request body.', 400)
  }

  // Honeypot: real users never fill this. Pretend success, send nothing.
  if (str(body.company_website)) return NextResponse.json({ ok: true })

  const name = str(body.name)
  const email = str(body.email)
  const product = str(body.product)
  const website = str(body.website)
  const access = str(body.access)
  const about = str(body.about)

  if (!name || !product || !about) return fail('Please fill in all required fields.', 400)
  if (name.length > 200 || product.length > 200) return fail('A field is too long.', 400)
  if (about.length > 2000) return fail('The description is too long.', 400)
  if (!isValidEmail(email)) return fail('Enter a valid email address.', 400)
  if (website.length > 2000 || !isHttpUrl(website)) {
    return fail('Website must be a valid http(s) URL.', 400)
  }
  if (!ACCESS_OPTIONS.includes(access)) return fail('Invalid access option.', 400)

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[get-reviewed] RESEND_API_KEY is not set; cannot send email.')
    return fail('Email delivery is not configured.', 500)
  }

  // Header values must not contain line breaks.
  const subject = `[get-reviewed] ${product}`.replace(/[\r\n]+/g, ' ')
  const text = [
    'Form: get-reviewed',
    `Your name: ${name}`,
    `Email: ${email}`,
    `Product name: ${product}`,
    `Website: ${website}`,
    `Can you give me free access for a week?: ${access}`,
    `What does it do, and who is it for?: ${about}`,
  ].join('\n')

  try {
    const res = await fetch(RESEND_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || DEFAULT_FROM,
        to: [CONTACT_EMAIL],
        reply_to: email,
        subject,
        text,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) {
      console.error('[get-reviewed] Resend error', res.status, await res.text().catch(() => ''))
      return fail('Could not send the request.', 502)
    }
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[get-reviewed] Resend request failed', err)
    return fail('Could not send the request.', 502)
  }
}

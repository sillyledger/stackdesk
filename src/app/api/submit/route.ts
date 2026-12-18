import { NextRequest, NextResponse } from 'next/server'
import { isValidEmail } from '../../lib/email'

export const dynamic = 'force-dynamic'

const UPSTREAM_URL = 'https://client.ryoka.xyz/api/public/submit'
const SHORT_DESCRIPTION_LIMIT = 100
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
  if (process.env.NODE_ENV === 'development') {
    try {
      const h = new URL(origin).hostname
      return h === 'localhost' || h === '127.0.0.1'
    } catch {
      return false
    }
  }
  return false
}

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status })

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
  if (rateLimited(ip)) return fail('Too many submissions. Please try again later.', 429)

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

  // Honeypot: real users never fill this. Pretend success, forward nothing.
  if (str(body.company_website)) return NextResponse.json({ ok: true })

  const name = str(body.name)
  const oneLiner = str(body.one_liner)
  const longDescription = str(body.long_description)
  const url = str(body.url)
  const contactEmail = str(body.contact_email)
  const categories = Array.isArray(body.categories)
    ? body.categories.filter((c): c is string => typeof c === 'string' && c.trim() !== '')
    : []

  if (!name || !oneLiner || !url) {
    return fail('Brand name, short description, and website URL are required.', 400)
  }
  if (name.length > 200) return fail('Brand name is too long.', 400)
  if (oneLiner.length > SHORT_DESCRIPTION_LIMIT) {
    return fail(`Short description must be ${SHORT_DESCRIPTION_LIMIT} characters or fewer.`, 400)
  }
  if (longDescription.length > 5000) return fail('Long description is too long.', 400)
  if (url.length > 2000 || !isHttpUrl(url)) {
    return fail('Website URL must be a valid http(s) URL.', 400)
  }
  if (!isValidEmail(contactEmail)) {
    return fail('Enter a valid email address.', 400)
  }
  if (categories.length < 1 || categories.length > 3) {
    return fail('Pick between 1 and 3 categories.', 400)
  }

  try {
    const upstream = await fetch(UPSTREAM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        one_liner: oneLiner,
        long_description: longDescription,
        url,
        contact_email: contactEmail,
        categories,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    })

    if (!upstream.ok) {
      const data = await upstream.json().catch(() => null)
      return fail(
        typeof data?.error === 'string' ? data.error : 'Something went wrong. Please try again.',
        upstream.status
      )
    }
    return NextResponse.json({ ok: true }, { status: upstream.status })
  } catch {
    return fail('Could not reach the server. Please try again.', 502)
  }
}

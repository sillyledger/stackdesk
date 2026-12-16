import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'
import { createHash, timingSafeEqual } from 'crypto'

export const dynamic = 'force-dynamic'

function sha(value: string) {
  return createHash('sha256').update(value).digest()
}

export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET
  if (!secret) {
    return NextResponse.json({ ok: false, error: 'not configured' }, { status: 500 })
  }

  const header = request.headers.get('authorization') || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : ''
  // Hash both sides so the comparison is constant-time regardless of length.
  if (!token || !timingSafeEqual(sha(token), sha(secret))) {
    return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 })
  }

  revalidateTag('directory')
  revalidatePath('/', 'layout')
  return NextResponse.json({ ok: true })
}

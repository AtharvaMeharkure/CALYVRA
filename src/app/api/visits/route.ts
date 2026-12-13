import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/auth';
import { sanitizeText } from '@/lib/sanitize';
import { recordVisit } from '@/lib/store';

export async function POST(req: NextRequest) {
  const key = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (!checkRateLimit(`visit:${key}`, 60, 60_000)) {
    return NextResponse.json({ ok: true });
  }

  try {
    const body = await req.json();
    const sessionId = sanitizeText(body.sessionId || 'anon', {
      maxLength: 64,
      fieldName: 'sessionId',
    }).replace(/[^a-zA-Z0-9_-]/g, '');
    const visitPath = sanitizeText(body.path || '/', {
      maxLength: 128,
      fieldName: 'path',
    });

    await recordVisit(sessionId || 'anon', visitPath.startsWith('/') ? visitPath : '/');
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}

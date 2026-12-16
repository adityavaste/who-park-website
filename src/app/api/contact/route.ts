import { NextRequest, NextResponse } from 'next/server';

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const ipRequests = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const cfIp = req.headers.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp.slice(0, 64);

  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp.slice(0, 64);

  const forwarded = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded ? forwarded.slice(0, 64) : 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipRequests.get(ip);

  if (!entry || entry.resetAt <= now) {
    ipRequests.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a few minutes and try again.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : 'General Enquiry';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!fullName || !email || !message) {
      return NextResponse.json(
        { error: 'Full name, email, and message are required.' },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (fullName.length > 120 || phone.length > 30 || subject.length > 160 || message.length > 3000) {
      return NextResponse.json(
        { error: 'Submitted fields exceed maximum allowed length.' },
        { status: 400 }
      );
    }

    const receivedAt = new Date().toISOString();
    const webhookUrl =
      process.env.CONTACT_WEBHOOK_URL || process.env.GOOGLE_SHEETS_ORDER_WEBHOOK_URL;

    if (webhookUrl) {
      const upstream = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'whopark.in/contact',
          orderId: `WEB-${Date.now()}`,
          receiverName: fullName,
          fullName,
          email,
          mobileNumber: phone || 'N/A',
          phone: phone || 'N/A',
          plan: subject,
          subject,
          address: message,
          message,
          receivedAt,
        }),
      });

      if (!upstream.ok) {
        console.error('[WHO PARK CONTACT] Webhook failed with status:', upstream.status);
        return NextResponse.json(
          { error: 'Unable to submit enquiry right now. Please email whoparkindia@gmail.com.' },
          { status: 502 }
        );
      }
    } else {
      console.warn('[WHO PARK CONTACT] CONTACT_WEBHOOK_URL / GOOGLE_SHEETS_ORDER_WEBHOOK_URL not configured', {
        fullName,
        email,
        subject,
        receivedAt,
      });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}

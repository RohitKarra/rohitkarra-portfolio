import { NextResponse } from 'next/server';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const honeypot = typeof body?.company === 'string' ? body.company.trim() : '';

    // Silently accept bot submissions without processing
    if (honeypot) {
      return NextResponse.json({ ok: true });
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    if (message.length < 5 || message.length > 4096) {
      return NextResponse.json(
        { error: 'Please enter a message between 5 and 4096 characters.' },
        { status: 400 }
      );
    }

    // Optional Resend integration when RESEND_API_KEY is configured in Vercel env vars
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const toEmail = process.env.CONTACT_TO_EMAIL || 'rohitreddy637@gmail.com';
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: email,
          subject: `Portfolio inquiry from ${email}`,
          text: message,
        }),
      });
    } else {
      console.info('[contact]', { from: email, length: message.length, at: new Date().toISOString() });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}

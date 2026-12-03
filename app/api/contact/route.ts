import { NextResponse } from 'next/server';
import { appendLead } from '@/lib/leads';

export const runtime = 'nodejs';
export const maxDuration = 30;

const clean = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max);
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend success.
  if (clean(body.nl_trap, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const company = clean(body.company, 160);
  const times = clean(body.times, 200);
  const rawMessage = clean(body.message, 4000);
  const message = rawMessage + (rawMessage && times ? `\n\nPreferred times for a call: ${times}` : '');

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please fill in your name, a valid email and a message.' }, { status: 400 });
  }

  const saved = await appendLead({ source: 'Contact form', name, email, company, message });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    if (saved) return NextResponse.json({ ok: true });
    return NextResponse.json(
      { error: 'The form is not set up yet. Please email info@northlineoperations.com directly.' },
      { status: 503 },
    );
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Website enquiry from ${name}${company ? ` (${company})` : ''}`,
      html: `<p><strong>Name:</strong> ${esc(name)}</p><p><strong>Email:</strong> ${esc(email)}</p><p><strong>Company:</strong> ${esc(company)}</p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: 'Could not send your message. Please email me directly.' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

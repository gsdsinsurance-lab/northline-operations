import { NextResponse } from 'next/server';
import { checklists } from '@/lib/checklists';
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

  // If a browser autofilled the hidden trap field, still show the checklists but do not record a lead.
  if (clean(body.nl_trap, 200)) return NextResponse.json({ ok: true, checklists });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const company = clean(body.company, 160);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please enter your name and a valid work email.' }, { status: 400 });
  }

  const saved = await appendLead({ source: 'Checklist download', name, email, company });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (apiKey && to && from) {
    // Notify the owner of the lead. The visitor still gets the checklists if this fails.
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Checklist download: ${name}${company ? ` (${company})` : ''}`,
        html: `<p><strong>Name:</strong> ${esc(name)}</p><p><strong>Email:</strong> ${esc(email)}</p><p><strong>Company:</strong> ${esc(company)}</p><p>Requested the D365 readiness checklists.</p>`,
      }),
    }).catch(() => undefined);
  } else if (!saved) {
    // Email and sheet are not configured yet: keep the lead in the server logs so it is not lost.
    console.log(`[checklist-lead] ${new Date().toISOString()} | ${name} | ${email} | ${company}`);
  }

  return NextResponse.json({ ok: true, checklists });
}

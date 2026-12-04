'use client';

import { useState } from 'react';
import { track } from '@vercel/analytics';
import type { Checklist } from '@/lib/checklists';

function toMd(lists: Checklist[]) {
  return (
    '# D365 readiness checklists (sample)\n\nFrom Northline Operations, https://northlineoperations.com\n\n' +
    lists
      .map(
        (c) =>
          `## ${c.title}\n\n${c.question}\n\n` +
          c.items.map((i) => `- [ ] ${i.text}${i.critical ? ' (critical)' : ''}`).join('\n'),
      )
      .join('\n\n') +
    '\n\nThis is a generic sample. A tailored review adapts every milestone to your modules, integrations and customizations.\n'
  );
}

export default function ChecklistGate() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
  const [error, setError] = useState('');
  const [lists, setLists] = useState<Checklist[]>([]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch('/api/checklist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong. Please try again.');
      const got: Checklist[] = json.checklists || [];
      if (got.length === 0) throw new Error('Something went wrong. Please try again, or email info@northlineoperations.com.');
      setLists(got);
      setStatus('ok');
      track('checklist_requested');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('err');
    }
  }

  function download() {
    const blob = new Blob([toMd(lists)], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'northline-d365-readiness-checklists.md';
    a.click();
    URL.revokeObjectURL(url);
  }

  if (status === 'ok') {
    return (
      <div className="gate-open">
        <div className="notice ok">Here are your checklists. Tick items as you go, print or download a copy.</div>
        <div className="gate-actions">
          <button className="btn" type="button" onClick={() => window.print()}>Print</button>
          <button className="btn secondary" type="button" onClick={download}>Download (.md)</button>
        </div>
        {lists.map((c) => (
          <section key={c.id} className="cl">
            <h3>{c.title}</h3>
            <p className="meta">{c.question}</p>
            <ul>
              {c.items.map((i) => (
                <li key={i.text}>
                  <label>
                    <input type="checkbox" /> <span>{i.text}</span>
                    {i.critical && <em className="crit">critical</em>}
                  </label>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="meta">
          This is a generic sample. A tailored review scores your real state and adds written comments and a go or no-go
          recommendation. <a href="/contact">Request a call</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="contact gate-form" onSubmit={onSubmit}>
      <h3>Get the full UAT and release-planning checklists, free</h3>
      <label>
        Name
        <input name="name" required maxLength={120} autoComplete="name" />
      </label>
      <label>
        Work email
        <input name="email" type="email" required maxLength={200} autoComplete="email" />
      </label>
      <label>
        Company (optional)
        <input name="company" maxLength={160} autoComplete="organization" />
      </label>
      <input className="hp" name="nl_trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'One moment...' : 'Show me the checklists'}
      </button>
      <p className="meta">
        You get the checklists on this page straight away. I may follow up once by email about them. No newsletter, and
        you can ask me to stop at any time.
      </p>
      {status === 'err' && <div className="notice err">{error}</div>}
    </form>
  );
}

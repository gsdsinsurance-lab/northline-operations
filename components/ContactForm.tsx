'use client';

import { useState } from 'react';
import { track } from '@vercel/analytics';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong. Please email me directly.');
      form.reset();
      setStatus('ok');
      track('contact_submitted');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('err');
    }
  }

  return (
    <form className="contact" onSubmit={onSubmit}>
      <label>
        Name
        <input name="name" required maxLength={120} autoComplete="name" />
      </label>
      <label>
        Work email
        <input name="email" type="email" required maxLength={200} autoComplete="email" />
      </label>
      <label>
        Company
        <input name="company" maxLength={160} autoComplete="organization" />
      </label>
      <label>
        What would you like help with?
        <textarea name="message" required maxLength={4000} />
      </label>
      <label>
        Preferred times for a call (optional)
        <input name="times" maxLength={200} placeholder="For example: weekdays after 4 pm Eastern" />
      </label>
      <input className="hp" name="nl_trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : 'Send message'}
      </button>
      {status === 'ok' && <div className="notice ok">Thanks. I will reply within one business day.</div>}
      {status === 'err' && <div className="notice err">{error}</div>}
    </form>
  );
}

'use client';

import { useState } from 'react';

const fmt = (n: number) => '$' + Math.round(n / 1000).toLocaleString('en-CA') + 'K';

export default function SavingsEstimator() {
  const [spend, setSpend] = useState('');
  const n = parseFloat(spend.replace(/[^0-9.]/g, ''));
  const valid = Number.isFinite(n) && n > 0;
  return (
    <div className="estimator">
      <label htmlFor="spend">Your annual integration platform cost (CAD or USD)</label>
      <input
        id="spend"
        inputMode="numeric"
        placeholder="e.g. 150000"
        value={spend}
        onChange={(e) => setSpend(e.target.value)}
      />
      {valid && n < 25000 ? (
        <p className="est-result" aria-live="polite">
          At this size the savings may not justify a full assessment. Send me a note and I will tell you honestly.
        </p>
      ) : valid ? (
        <p className="est-result" aria-live="polite">
          A typical review finds an estimated <strong>{fmt(n * 0.3)} to {fmt(n * 0.5)}</strong> a year in avoidable cost
          (30% to 50% of spend).
        </p>
      ) : (
        <p className="est-result" aria-live="polite">Enter your annual spend to see a rough range.</p>
      )}
      <p className="meta">
        How this is calculated: your annual cost multiplied by 30% (low) and 50% (high). The range assumes usage falls
        by matching how often data moves to how often the business needs it. In one engagement I led, usage fell by
        more than half. It applies to platforms priced by usage, and flows that are already low-volume or on demand
        save less.
      </p>
      <p className="meta">
        Illustrative estimate only, not a quote or a guarantee. Actual savings depend on how your flows are built and how
        often the business needs the data. Northline Operations is independent and not affiliated with any platform vendor.
      </p>
    </div>
  );
}

import type { Metadata } from 'next';
import ChecklistGate from '@/components/ChecklistGate';
import CtaBand from '@/components/CtaBand';
import { checklists, lockedTopics } from '@/lib/checklists';

export const metadata: Metadata = {
  title: 'Dynamics 365 UAT & Release Readiness Checklists - Northline',
  description:
    'Free Dynamics 365 readiness checklists: are you ready for UAT, and do you have a plan for D365 releases after go-live? Practical, from hands-on testing leadership.',
  alternates: { canonical: '/readiness-checklists' },
};

export default function Readiness() {
  const uat = checklists[0];
  const rel = checklists[1];
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Dynamics 365 readiness checklists</h1>
          <p className="lead">
            Practical go or no-go questions for each milestone of a Dynamics 365 implementation, from someone who has led
            the testing.
          </p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>A preview</h2>
          <div className="preview-grid">
            {[uat, rel].map((c, idx) => (
              <div className="card" key={c.id}>
                <h3>{c.title}</h3>
                <ul className="ticks">
                  {c.items.slice(0, idx === 0 ? 3 : 2).map((i) => (
                    <li key={i.text}>{i.text}</li>
                  ))}
                </ul>
                <div className="locked" aria-hidden="true">
                  <span /><span /><span />
                </div>
                <p className="meta">The rest of this checklist is below.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap split">
          <ChecklistGate />
          <div>
            <h2>What the free version is, and what it is not</h2>
            <p>
              These are generic checklists, and they are a good starting point for your own review. A tailored review
              goes further. I adapt every milestone to your modules, integrations and customizations, score your real
              state, and write comments and a clear recommendation.
            </p>
            <p>The tailored review also covers:</p>
            <ul>
              {lockedTopics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title="Want a tailored readiness review?" />
    </>
  );
}

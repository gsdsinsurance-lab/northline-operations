import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';
import Testimonials from '@/components/Testimonials';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Dynamics 365 & ERP Assurance, Integration Consulting - Northline Operations',
  description:
    'Independent Dynamics 365 and ERP go-live assurance, plus integration cost reduction. Consulting for operations-heavy companies in Ontario.',
  alternates: { canonical: '/' },
};

const faqs = [
  {
    q: 'What does it cost?',
    a: 'An ERP Readiness Review starts at $7,500 CAD, an Integration Health Snapshot at $2,500 CAD and QA practice setup at $8,000 CAD for the first phase, all fixed-scope with a price and dates agreed up front. Prices are plus applicable taxes. Ongoing support is quoted separately.',
  },
  {
    q: 'Do you replace our implementation partner?',
    a: 'No. I work alongside your partner and your project team as an independent voice for your leadership, and I report to you.',
  },
  {
    q: 'Which integration platforms do you cover?',
    a: 'My hands-on experience is with Workato. The review method, matching how often data moves to how often the business needs it, applies to other usage-based platforms, and I will tell you up front if one is outside my depth.',
  },
  {
    q: 'Can we keep this confidential?',
    a: 'Yes. I am happy to sign a mutual non-disclosure agreement before we discuss specifics.',
  },
];

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function Home() {
  const hasPhoto = fs.existsSync(path.join(process.cwd(), 'public', 'garry-sharma.jpg'));
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>De-risk your ERP rollout. Cut integration costs.</h1>
          <p className="lead">
            Northline Operations gives operations-heavy companies independent, senior assurance on Dynamics 365 and
            other ERP projects, and brings down the cost of unreliable integrations.
          </p>
          <div className="actions">
            <a className="btn" href={site.bookingUrl}>
              Request a 30-minute call
            </a>
            <a className="btn secondary" href="#services">
              See our services
            </a>
          </div>
          <p className="hero-link">
            <Link href="/readiness-checklists">Free: Dynamics 365 readiness checklists &rarr;</Link>
          </p>
        </div>
      </section>

      <section className="proofband">
        <div className="wrap">
          <strong>3 Dynamics 365 / AX implementations delivered or assured.</strong> Also cut integration platform usage from
          600M to 250M tasks a year, with uptime above 99% and an estimated $200K or more a year in avoided licensing
          cost.
        </div>
      </section>

      <section className="block" id="services">
        <div className="wrap">
          <h2>How we help</h2>
          <div className="grid-3">
            <div className="card">
              <h3>D365 &amp; ERP Implementation Assurance</h3>
              <p>
                Large ERP projects need someone who is not the vendor and not the project team to say whether they are
                ready. I set the test strategy, shape UAT, scope test automation, and give leadership a clear go or
                no-go at each milestone.
              </p>
              <Link href="/erp-assurance">Learn more</Link>
            </div>
            <div className="card">
              <h3>Integration Assessment &amp; Optimization</h3>
              <p>
                Integration platform bills grow quietly, and nobody can say which flows still matter. I audit your
                integration landscape, retire what is redundant, redesign the rest around common patterns, and set
                standards so new builds stay clean.
              </p>
              <Link href="/integration-optimization">Learn more</Link>
            </div>
            <div className="card">
              <h3>QA Practice Setup &amp; Vendor Selection</h3>
              <p>
                Starting or fixing a QA function? I build the test strategy, standards, team structure and release gates,
                and help you choose an automation vendor, for ERP projects and any team that ships software.
              </p>
              <Link href="/qa-practice">Learn more</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap">
          <h2>Why clients trust the work</h2>
          <div className="proof">
            <div>
              <strong>15 years</strong>
              <span>running enterprise business systems</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Microsoft Dynamics 365 / AX implementations delivered or assured</span>
            </div>
            <div>
              <strong>250+</strong>
              <span>integrations owned and redesigned</span>
            </div>
            <div>
              <strong>Over 50%</strong>
              <span>integration platform usage cut, with uptime above 99%</span>
            </div>
          </div>
          <p style={{ marginTop: 24 }} className="meta">
            Results come from a US pharmaceutical logistics platform I led in-house, and from a current independent
            test and readiness role on a Dynamics 365 rollout for a provincial Crown corporation.
          </p>
        </div>
      </section>

      <Testimonials where="home" />

      <section className="block">
        <div className="wrap">
          <h2>How an engagement works</h2>
          <div className="cards">
            <div className="mini">
              <h3>A 30-minute call</h3>
              <p>We decide together whether I can help. If not, I will say so.</p>
            </div>
            <div className="mini">
              <h3>A fixed-scope first step</h3>
              <p>An Integration Health Snapshot or an ERP Readiness Review, with a price and dates agreed up front.</p>
            </div>
            <div className="mini">
              <h3>A plain-language plan</h3>
              <p>Findings, costs, risks and a prioritized list of actions your leadership can approve.</p>
            </div>
            <div className="mini">
              <h3>Optional ongoing support</h3>
              <p>A monthly governance or assurance retainer if you want me to stay close.</p>
            </div>
          </div>
          <h3 style={{ marginTop: 32 }}>Who this is for</h3>
          <p>
            Mid-sized companies in distribution, logistics, manufacturing, retail and the public sector that run an ERP
            and an integration platform, and are worried about cost, reliability or an upcoming go-live.
          </p>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap">
          <div className="teaser">
            <div>
              <h2>Free Dynamics 365 readiness checklists</h2>
              <p>
                Practical go or no-go questions for UAT, plus a plan for the Dynamics 365 releases that follow go-live.
                See a preview, then get the full checklists.
              </p>
            </div>
            <Link className="btn" href="/readiness-checklists">
              Preview the checklists
            </Link>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap meet">
          {hasPhoto && (
            <img className="headshot" src="/garry-sharma.jpg" alt={`${site.owner}, ${site.name}`} width={140} height={140} />
          )}
          <div>
            <h2>Meet {site.owner}</h2>
            <p>
              One senior person on your project, from the first call to the final report. No hand-offs to a junior team.{' '}
              <Link href="/about">Read my background</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap prose">
          <h2>Common questions</h2>
          {faqs.map((f) => (
            <details className="faq" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <CtaBand />
    </>
  );
}

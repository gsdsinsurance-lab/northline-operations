import Link from 'next/link';
import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';
import Testimonials from '@/components/Testimonials';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Integration & ERP Consulting - Northline Operations',
  description:
    'Cut integration platform costs and de-risk your Dynamics 365 or ERP rollout. Independent consulting for operations-heavy companies in Ontario.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Cut integration costs. De-risk your ERP rollout.</h1>
          <p className="lead">
            Northline Operations helps operations-heavy companies bring down the cost of fragile integrations and get
            independent, senior assurance on Dynamics 365 and other ERP projects.
          </p>
          <div className="actions">
            <a className="btn" href={site.bookingUrl}>
              Book a 30-minute call
            </a>
            <Link className="btn secondary" href="/integration-optimization">
              See our services
            </Link>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>Two ways we help</h2>
          <div className="grid-2">
            <div className="card">
              <h3>Integration Assessment &amp; Optimization</h3>
              <p>
                Integration platform bills grow quietly, and nobody can say which flows still matter. We audit your
                integration landscape, retire what is redundant, redesign the rest around common patterns, and set
                standards so new builds stay clean. Typical outcome: lower platform cost and fewer failures.
              </p>
              <Link href="/integration-optimization">Learn more</Link>
            </div>
            <div className="card">
              <h3>D365 &amp; ERP Implementation Assurance</h3>
              <p>
                Large ERP projects need someone who is not the vendor and not the project team to say whether they are
                ready. We set the test strategy, shape UAT, scope test automation, and give leadership a clear go or
                no-go at each milestone.
              </p>
              <Link href="/erp-assurance">Learn more</Link>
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
            The result (about 600 million tasks a year down to about 250 million, and an estimated $200K or more a year in avoided licensing cost) came from a US pharmaceutical
            logistics platform I led in-house. I am also the independent test and readiness lead on a current
            Dynamics 365 rollout for a provincial Crown corporation.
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
        <div className="wrap prose">
          <h2>About</h2>
          <p>
            I am {site.owner}. I have spent 15 years implementing, integrating and testing business systems, including
            NetSuite, Dynamics 365 and Workato environments. I have run the delivery teams, owned the platform budget
            and answered to executives, so I can tell your team and your leadership the same thing in plain terms.
          </p>
          <Link href="/about">Read my story</Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

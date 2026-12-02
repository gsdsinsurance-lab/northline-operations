import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Garry Sharma - Northline Operations',
  description:
    '15 years implementing, integrating and testing ERP and integration platforms for logistics, manufacturing and the public sector.',
  alternates: { canonical: '/about' },
};

export default function About() {
  // Drop a photo at public/garry-sharma.jpg and it appears here automatically.
  const hasPhoto = fs.existsSync(path.join(process.cwd(), 'public', 'garry-sharma.jpg'));
  return (
    <>
      <section className="page-head">
        <div className="wrap about-head">
          {hasPhoto && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="headshot" src="/garry-sharma.jpg" alt={`${site.owner}, ${site.name}`} width={180} height={180} />
          )}
          <div>
            <h1>About {site.owner}</h1>
            <p className="lead">Business applications and integration consultant, based in {site.location}.</p>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap split about-intro">
          <div>
            <p>
              I have spent 15 years implementing, integrating and testing the systems that operations-heavy companies run
              on: ERP, warehouse and asset systems, and the integration platforms that connect them. I have worked with
              NetSuite, Microsoft Dynamics 365 and AX, and Workato, for pharmaceutical logistics, manufacturing and
              distribution, retail and e-commerce companies, and a provincial Crown corporation.
            </p>
            <p style={{ marginBottom: 0 }}>
              I have led delivery teams of up to 14 developers and QA analysts, owned platform budgets, run vendor
              selections from RFP to onboarding, and reported to executives on design decisions, cost and delivery. That
              means I can sit with the people who use the systems and then give leadership clear, honest advice.
            </p>
          </div>
          <div className="stat-grid">
            <div><strong>15</strong><span>years in enterprise systems</span></div>
            <div><strong>3</strong><span>Dynamics 365 / AX implementations</span></div>
            <div><strong>250+</strong><span>integrations owned and redesigned</span></div>
            <div><strong>30+</strong><span>releases a year, no critical outages</span></div>
          </div>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap">
          <h2>Selected experience</h2>
          <div className="cards cols3">
            <div className="mini plain">
              <h3>Integration cost reduction</h3>
              <p>Audited and redesigned 250+ business-critical integrations on a pharmaceutical logistics platform, cutting platform usage by more than half with uptime above 99%.</p>
            </div>
            <div className="mini plain">
              <h3>Custom warehouse system</h3>
              <p>Helped define the architecture, requirements and roadmap for a custom warehouse management system, with NetSuite as the source of truth.</p>
            </div>
            <div className="mini plain">
              <h3>Dynamics 365 F&amp;O testing</h3>
              <p>Led end-to-end testing for a full implementation and built an automated regression suite that kept four Microsoft upgrades a year on schedule.</p>
            </div>
            <div className="mini plain">
              <h3>QA practice and vendor selection</h3>
              <p>Built a QA function and ran the automation vendor selection for a Dynamics 365 implementation at a TSX-listed e-commerce company.</p>
            </div>
            <div className="mini plain">
              <h3>Independent test strategy</h3>
              <p>Current test strategy lead on a Dynamics 365 rollout for a provincial Crown corporation, with go or no-go advice at each milestone.</p>
            </div>
            <div className="mini plain">
              <h3>Executive reporting</h3>
              <p>Reported to executives on design decisions, platform budgets and delivery, and ran demos and walkthroughs of finished work.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>Why clients work with me</h2>
          <div className="cards cols3">
            <div className="mini plain"><h3>I have done the work</h3><p>I have owned platforms, integrations and releases day to day, not just advised on them.</p></div>
            <div className="mini plain"><h3>I speak both languages</h3><p>Operations and finance on one side, developers and vendors on the other.</p></div>
            <div className="mini plain"><h3>I measure results</h3><p>Cost, uptime and on-time delivery, reported plainly to leadership.</p></div>
          </div>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap split">
          <div>
            <h2>Industries</h2>
            <div className="chips">
              <span>Pharmaceutical and health logistics</span>
              <span>Manufacturing and distribution</span>
              <span>Warehousing</span>
              <span>Retail and e-commerce</span>
              <span>Public sector and Crown corporations</span>
            </div>
            <h2 style={{ marginTop: 28 }}>Credentials</h2>
            <div className="chips">
              <span>Bachelor&rsquo;s, Computer Science &amp; Engineering</span>
              <span>ISTQB Certified Tester, Foundation Level</span>
              <span>Workato IDE Developer Bootcamp</span>
            </div>
          </div>
          <div>
            <h2>Tools</h2>
            <div className="chips">
              {['NetSuite', 'Dynamics 365 F&O and AX', 'Workato', 'Azure Service Bus', 'RabbitMQ', 'Orderful EDI', 'SFTP', 'HubSpot', 'SQL', 'Snowflake', 'Sigma', 'Azure DevOps', 'Agile (Scrum, Kanban)', 'Selenium', 'Robot Framework'].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="callout">
            <h3 style={{ marginBottom: 8 }}>How I work</h3>
            <p style={{ margin: 0 }}>
              I give a straight answer, a fixed price for each first step, and a plan your leadership can act on. If I am
              not the right person for the problem, I will say so.{' '}
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

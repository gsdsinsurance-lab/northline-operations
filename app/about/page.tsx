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
        <div className="wrap prose">
          <p>
            I have spent 15 years implementing, integrating and testing the systems that operations-heavy companies run
            on: ERP, warehouse and asset systems, and the integration platforms that connect them. I have worked with
            NetSuite, Microsoft Dynamics 365 and AX, and Workato, for pharmaceutical logistics, manufacturing and
            distribution, retail and e-commerce companies, and a provincial Crown corporation.
          </p>
          <p>
            I have led delivery teams of up to 14 developers and QA analysts, owned platform budgets, run vendor
            selections from RFP to onboarding, and reported to executives on design decisions, cost and delivery. That
            means I can sit with the people who use the systems and then give leadership clear, honest advice.
          </p>

          <h2>Selected experience</h2>
          <ul>
            <li>
              Audited and redesigned 250+ business-critical integrations on a pharmaceutical logistics platform, cutting
              platform usage by more than half with uptime above 99%
            </li>
            <li>
              Helped define the architecture, requirements and roadmap for a custom warehouse management system, with
              NetSuite as the source of truth
            </li>
            <li>
              Led end-to-end testing for a full Dynamics 365 F&amp;O implementation, and built an automated regression suite
              that kept four Microsoft upgrades a year on schedule
            </li>
            <li>
              Built a QA function and ran the automation vendor selection for a Dynamics 365 implementation at a
              TSX-listed e-commerce company
            </li>
            <li>
              Independent test strategy lead on a current Dynamics 365 rollout for a provincial Crown corporation
            </li>
          </ul>

          <h2>Why clients work with me</h2>
          <ul>
            <li>I have done the work, not just advised on it: I have owned platforms, integrations and releases day to day.</li>
            <li>I speak both languages: operations and finance on one side, developers and vendors on the other.</li>
            <li>I measure results (cost, uptime and on-time delivery) and report them plainly to leadership.</li>
          </ul>

          <h2>Industries</h2>
          <p>
            Pharmaceutical and health logistics, manufacturing and distribution, warehousing, retail and e-commerce, and
            the public sector, including Crown corporations.
          </p>

          <h2>Credentials and tools</h2>
          <ul>
            <li>Bachelor&rsquo;s degree, Computer Science &amp; Engineering</li>
            <li>ISTQB Certified Tester, Foundation Level</li>
            <li>Workato IDE Developer Bootcamp</li>
            <li>
              Tools: NetSuite, Dynamics 365 F&amp;O and AX, Workato, Azure Service Bus, RabbitMQ, Orderful EDI, SFTP, HubSpot,
              SQL, Snowflake, Sigma, Azure DevOps, Agile (Scrum, Kanban), Selenium, Robot Framework
            </li>
          </ul>

          <h2>How I work</h2>
          <p>
            I give a straight answer, a fixed price for each first step, and a plan your leadership can act on. If I am
            not the right person for the problem, I will say so.
          </p>
          <p>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              Connect on LinkedIn
            </a>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

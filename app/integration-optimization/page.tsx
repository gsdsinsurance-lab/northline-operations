import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';
import UsageChart from '@/components/UsageChart';
import ProcessDiagram from '@/components/ProcessDiagram';
import InventoryMock from '@/components/InventoryMock';
import Testimonials from '@/components/Testimonials';
import SavingsEstimator from '@/components/SavingsEstimator';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Workato Integration Audit & Cost Reduction - Northline',
  description:
    'Audit your integration platform, retire redundant flows and cut usage-based costs. Fixed-scope assessments from $2,500 CAD.',
  alternates: { canonical: '/integration-optimization' },
};

export default function IntegrationOptimization() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Integration Assessment &amp; Optimization</p>
          <h1>Cut Integration Costs Without Cutting Reliability.</h1>
          <p className="lead">
            Independent integration reviews for organizations whose platform bills keep climbing and whose flows keep
            failing.
          </p>
          <p>
            I inventory what is running, measure what it costs, retire what you do not need, and redesign the rest, giving
            leadership a prioritized plan they can approve.
          </p>
          <div className="chips hero-chips">
            <span>Integration audit</span>
            <span>Workato and iPaaS</span>
            <span>Licensing cost reduction</span>
          </div>
          <p className="facts">
            Real result: about 600M &rarr; 250M platform tasks a year, uptime above 99%, an estimated $200K or more a
            year in avoided licensing cost.
          </p>
          <div className="head-actions">
            <a className="btn" href={site.bookingUrl}>Request a 30-minute call</a>
            <a className="btn secondary" href="#pricing">See pricing</a>
            <a className="btn secondary" href="#estimate">Estimate your savings</a>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="prose">
            <h2>The problem</h2>
            <p>
              Integration platforms such as Workato grow one workflow at a time. A few years in, there are hundreds of
              flows, nobody owns most of them, usage-based licensing keeps climbing, and every failure is a surprise.
              Before a renewal or an ERP change, leadership wants to know what is really running.
            </p>
          </div>
          <h2 style={{ marginTop: 24 }}>A real result</h2>
          <div className="split result-row">
            <div className="callout">
              <p style={{ margin: 0 }}>
                On a US pharmaceutical logistics platform I led in-house, an audit and redesign of 250+
                business-critical integrations cut platform usage by more than half, from about 600 million tasks a
                year to about 250 million, while uptime stayed above 99%.
              </p>
            </div>
            <UsageChart />
          </div>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap">
          <h2>What we do</h2>
          <ProcessDiagram />
          <div className="cards">
            <div className="mini"><h3>Inventory</h3><p>Every integration, mapped to the business process it supports.</p></div>
            <div className="mini"><h3>Measure</h3><p>Usage, cost drivers and failure rates, flow by flow.</p></div>
            <div className="mini"><h3>Retire</h3><p>Redundant and dormant flows that cost money and add risk.</p></div>
            <div className="mini"><h3>Redesign</h3><p>The rest, around shared patterns that are cheaper and easier to support.</p></div>
            <div className="mini"><h3>Govern</h3><p>Standards and ownership so new integrations stay clean.</p></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>What you get</h2>
          <p>Every flow, what it costs, who owns it, and what to do with it.</p>
          <InventoryMock />
        </div>
      </section>

      <section className="block" id="pricing">
        <div className="wrap">
          <h2>Ways to work together</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Option</th>
                  <th>What you get</th>
                  <th>Timeline</th>
                  <th>Price (CAD, plus applicable taxes)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Integration Health Snapshot</td>
                  <td>A review of your integration landscape, the top savings and risks, and a short written plan</td>
                  <td>About 1 week</td>
                  <td>$2,500&ndash;4,000</td>
                </tr>
                <tr>
                  <td>Integration Cost &amp; Governance Audit</td>
                  <td>Full audit, a retire and redesign plan, and standards for new builds</td>
                  <td>2&ndash;4 weeks</td>
                  <td>From $9,500, up to about $18,000 for larger estates</td>
                </tr>
                <tr>
                  <td>Integration Governance Retainer</td>
                  <td>Design reviews, standards and cost monitoring after the audit</td>
                  <td>Monthly</td>
                  <td>About $3,500&ndash;6,000 a month</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="meta">
            Final price depends on the number of integrations and the platforms involved, and is fixed after a short
            scoping call.
          </p>
        </div>
      </section>

      <section className="block soft" id="estimate">
        <div className="wrap split">
          <div>
            <h2>Estimate your savings</h2>
            <p>A quick, rough range before we talk.</p>
            <SavingsEstimator />
          </div>
          <div>
            <h2>Common questions</h2>
            <dl className="faq">
              <dt>Do I need to use Workato?</dt>
              <dd>No. The method applies to other integration platforms, and I will tell you where my depth is thinner.</dd>
              <dt>Will you build the new integrations?</dt>
              <dd>
                The audit produces the plan and standards. Your team or partner can build from them, and I can stay on
                as reviewer.
              </dd>
              <dt>Will this disrupt operations?</dt>
              <dd>No. The review is read-only until you approve changes.</dd>
            </dl>
            <h2>Platforms and tools</h2>
            <p>
              Workato, Azure Service Bus, RabbitMQ, Orderful EDI, SFTP, and the ERPs and business systems they connect
              to, including NetSuite and Dynamics 365.
            </p>
          </div>
        </div>
      </section>

      <Testimonials where="integration" />

      <CtaBand title="Want to know what your integrations really cost?" />
    </>
  );
}

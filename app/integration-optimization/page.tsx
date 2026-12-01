import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';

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
          <h1>Integration Assessment &amp; Optimization</h1>
          <p className="lead">
            Find out which integrations you are paying for, which ones are failing, and how to cut the cost without
            cutting reliability.
          </p>
        </div>
      </section>

      <section className="block">
        <div className="wrap prose">
          <h2>The problem</h2>
          <p>
            Integration platforms such as Workato grow one workflow at a time. A few years in, there are hundreds of
            flows, nobody owns most of them, usage-based licensing keeps climbing, and every failure is a surprise.
            Before a renewal or an ERP change, leadership wants to know what is really running.
          </p>

          <h2>What we do</h2>
          <ul>
            <li>Inventory every integration and map it to the business process it supports</li>
            <li>Measure usage, cost drivers and failure rates flow by flow</li>
            <li>Retire redundant and dormant flows</li>
            <li>Redesign the rest around shared patterns so they are cheaper and easier to support</li>
            <li>Set standards and ownership so new integrations stay clean</li>
          </ul>

          <h2>A real result</h2>
          <p>
            On a US pharmaceutical logistics platform I led in-house, an audit and redesign of 250+ business-critical
            integrations cut platform usage by 50%, from about 600 million tasks a year to under 300 million, while
            uptime stayed above 99%.
          </p>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap">
          <h2>Ways to work together</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Option</th>
                  <th>What you get</th>
                  <th>Timeline</th>
                  <th>Price (CAD)</th>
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

      <section className="block">
        <div className="wrap prose">
          <h2>Platforms and tools</h2>
          <p>
            Workato, Azure Service Bus, RabbitMQ, Orderful EDI, SFTP, and the ERPs and business systems they connect
            to, including NetSuite and Dynamics 365.
          </p>

          <h2>Common questions</h2>
          <dl className="faq">
            <dt>Do I need to use Workato?</dt>
            <dd>No. The method applies to other integration platforms, and I will tell you where my depth is thinner.</dd>
            <dt>Will you build the new integrations?</dt>
            <dd>
              The audit produces the plan and standards. Your team or partner can build from them, and I can stay on as
              reviewer.
            </dd>
            <dt>Will this disrupt operations?</dt>
            <dd>No. The review is read-only until you approve changes.</dd>
          </dl>
        </div>
      </section>

      <CtaBand title="Want to know what your integrations really cost?" />
    </>
  );
}

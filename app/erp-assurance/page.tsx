import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';

export const metadata: Metadata = {
  title: 'Dynamics 365 Testing & Go-Live Assurance - Northline',
  description:
    'Independent test strategy, UAT and go or no-go advice for Dynamics 365 and ERP rollouts. Readiness reviews from $7,500 CAD.',
  alternates: { canonical: '/erp-assurance' },
};

export default function ErpAssurance() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Dynamics 365 &amp; ERP Implementation Assurance</h1>
          <p className="lead">
            Independent test strategy, UAT and go or no-go advice, so your leadership knows whether the rollout is ready
            before it goes live.
          </p>
        </div>
      </section>

      <section className="block">
        <div className="wrap prose">
          <h2>The problem</h2>
          <p>
            ERP projects are usually judged by the team and the vendor who run them. When testing is thin or late,
            problems surface after go-live, when they cost the most. Internal teams often lack specialist Dynamics 365
            testing experience, and nobody independent is accountable for saying &ldquo;not yet.&rdquo;
          </p>

          <h2>What we do</h2>
          <ul>
            <li>Build the test strategy and derive end-to-end test cases from your business processes</li>
            <li>Plan and coordinate UAT with the business, internal IT and the implementation partner</li>
            <li>Scope performance testing and test automation, and manage the automation vendor</li>
            <li>Track defects and readiness across every test cycle</li>
            <li>Give leadership a clear go or no-go recommendation at each milestone</li>
          </ul>

          <h2>Experience behind it</h2>
          <ul>
            <li>
              Led the complete end-to-end test effort for a full Dynamics 365 F&amp;O implementation, across every phase:
              build-phase testing, SIT cycles 1, 2 and 3, UAT, performance testing and test automation
            </li>
            <li>Built a fully automated regression suite that kept four Microsoft version upgrades a year on schedule</li>
            <li>
              Built a QA practice from scratch for a Dynamics 365 rollout, including the RFP and selection of the
              automation vendor
            </li>
            <li>
              Currently the independent test strategy lead on a Dynamics 365 rollout for a provincial Crown corporation
            </li>
          </ul>

          <h2>The full testing lifecycle</h2>
          <p>I have led testing through every stage of a Dynamics 365 project, so I can step in at whichever stage you are at.</p>
          <ul>
            <li>
              <strong>Build-phase testing.</strong> Catching defects while configuration and development are still under
              way, before they reach integrated testing.
            </li>
            <li>
              <strong>SIT 1, 2 and 3.</strong> Designing each system integration test cycle, setting entry and exit
              criteria, and deriving end-to-end test cases from your business processes.
            </li>
            <li>
              <strong>UAT.</strong> Planning and coordinating acceptance testing with the business so sign-off reflects
              real operational scenarios.
            </li>
            <li>
              <strong>Performance testing.</strong> Owning the performance test plans and checking that the system holds
              up under realistic load.
            </li>
            <li>
              <strong>Test automation.</strong> Scoping what to automate, working with the automation vendor, and
              building regression coverage that survives version upgrades.
            </li>
          </ul>

          <h2>Independent review of your implementation partner&rsquo;s testing</h2>
          <p>
            If an implementation partner is already testing, you can still get a second opinion. On a recent Dynamics 365
            rollout for a provincial Crown corporation, I reviewed the functional and performance testing carried out by
            the implementation partner and gave independent feedback to the client. That review covers whether the test
            coverage matches your business processes, whether the results support a go-live decision, and where the risks
            are that the partner&rsquo;s reports do not show.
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
                  <td>ERP Readiness / Go-No-Go Review</td>
                  <td>
                    An independent review of test coverage, defects and readiness before a milestone, with a written
                    recommendation
                  </td>
                  <td>2&ndash;3 weeks</td>
                  <td>$7,500&ndash;12,000</td>
                </tr>
                <tr>
                  <td>Assurance Retainer</td>
                  <td>Ongoing test strategy, UAT, automation scope and milestone advice</td>
                  <td>Monthly</td>
                  <td>
                    From $150/hr in monthly packages: 10&ndash;15 hours a week (about 40&ndash;60 hours a month), roughly
                    $6,000&ndash;9,000 a month
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="meta">Final price depends on project size and how many milestones you want covered.</p>
        </div>
      </section>

      <section className="block">
        <div className="wrap prose">
          <h2>Who this fits</h2>
          <p>
            Organizations preparing for a Dynamics 365 or other ERP go-live, or already mid-project and concerned about
            test coverage, schedule or vendor reporting.
          </p>

          <h2>Common questions</h2>
          <dl className="faq">
            <dt>Will you replace our QA team?</dt>
            <dd>No. I set the strategy and standards, work with your team, and advise leadership.</dd>
            <dt>Do you only work on Dynamics 365?</dt>
            <dd>
              It is my deepest area. I also work on other ERP projects and will tell you where I would bring in a
              specialist.
            </dd>
            <dt>When should we start?</dt>
            <dd>
              Earlier is cheaper. A review before the first test cycle is more useful than one after UAT has already
              slipped.
            </dd>
          </dl>
        </div>
      </section>

      <CtaBand title="Is your ERP go-live ready?" />
    </>
  );
}

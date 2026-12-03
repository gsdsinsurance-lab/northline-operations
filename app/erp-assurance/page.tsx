import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';
import Testimonials from '@/components/Testimonials';
import { site } from '@/lib/site';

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
          <p className="eyebrow">Dynamics 365 &amp; ERP Implementation Assurance</p>
          <h1>Know Your ERP Is Ready Before You Go Live.</h1>
          <p className="lead">
            Independent Dynamics 365 and ERP assurance for organizations that cannot afford a failed implementation.
          </p>
          <p>
            I independently assess testing, UAT, integrations, performance and operational readiness, giving leadership
            a clear, evidence-based go/no-go recommendation.
          </p>
          <div className="chips hero-chips">
            <span>Independent assurance</span>
            <span>D365 F&amp;O</span>
            <span>ERP go-live readiness</span>
          </div>
          <div className="head-actions">
            <a className="btn" href={site.bookingUrl}>Request a 30-minute readiness call</a>
            <a className="btn secondary" href="#pricing">See pricing</a>
          </div>
        </div>
      </section>

      <div className="stripe">
        <div className="wrap">
          <span>
            <strong>Free:</strong> the UAT-readiness and release-planning checklists I use on Dynamics 365 projects.
          </span>
          <a className="go" href="/readiness-checklists">Preview and get the checklists &rarr;</a>
        </div>
      </div>

      <section className="block">
        <div className="wrap split">
          <div>
            <h2>The problem</h2>
            <p>
              ERP projects are usually judged by the team and the vendor who run them. When testing is thin or late,
              problems surface after go-live, when they cost the most. Internal teams often lack specialist Dynamics 365
              testing experience, and nobody independent is accountable for saying &ldquo;not yet.&rdquo;
            </p>
          </div>
          <div>
            <h2>Who this fits</h2>
            <p>
              Organizations preparing for a Dynamics 365 or other ERP go-live, or already mid-project and concerned about
              test coverage, schedule or vendor reporting.
            </p>
          </div>
        </div>
      </section>

      <Testimonials where="erp" />

      <section className="block soft">
        <div className="wrap">
          <h2>What we do</h2>
          <div className="cards cols3">
            <div className="mini"><h3>Test strategy</h3><p>End-to-end test cases derived from your business processes.</p></div>
            <div className="mini"><h3>UAT</h3><p>Planned and coordinated with the business, internal IT and the implementation partner.</p></div>
            <div className="mini"><h3>Performance and automation</h3><p>Scoped, planned and managed, including the automation vendor.</p></div>
            <div className="mini"><h3>Defect and readiness tracking</h3><p>Across every test cycle, in one view for leadership.</p></div>
            <div className="mini"><h3>Go or no-go</h3><p>A clear recommendation to leadership at each milestone.</p></div>
            <div className="mini"><h3>QA practice setup</h3><p>Strategy, standards, team structure and automation vendor selection, for teams with no QA function yet. <a href="/qa-practice">Learn more</a></p></div>
          </div>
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
                  <td>ERP Readiness / Go-No-Go Review</td>
                  <td>
                    An independent review of test coverage, defects and readiness before a milestone, with a written
                    recommendation
                  </td>
                  <td>2&ndash;3 weeks</td>
                  <td>$7,500&ndash;12,000</td>
                </tr>
                <tr>
                  <td>QA Practice Setup &amp; Automation Vendor Selection</td>
                  <td>
                    Phase 1: assessment, test strategy, standards, release gates, QA team structure and a vendor RFP
                    package. Phase 2: hiring support, RFP scoring and vendor onboarding
                  </td>
                  <td>Phase 1: 3&ndash;4 weeks. Phase 2: usually 2&ndash;3 months</td>
                  <td>Phase 1 from $8,000&ndash;12,000. Phase 2 in monthly packages, about $6,000&ndash;9,000 a month</td>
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
          <p className="meta">Final price depends on project size and how many milestones you want covered. For QA practice setup, Phase 2 timing depends on how quickly your team can approve hiring and vendor decisions.</p>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap">
          <h2>The full testing lifecycle</h2>
          <p>I have led testing through every stage of a Dynamics 365 project, so I can step in at whichever stage you are at.</p>
          <div className="cards">
            <div className="mini"><h3>Build-phase testing</h3><p>Catch defects while configuration and development are still under way.</p></div>
            <div className="mini"><h3>SIT 1, 2 and 3</h3><p>Each integration test cycle, with entry and exit criteria and end-to-end cases.</p></div>
            <div className="mini"><h3>UAT</h3><p>Acceptance testing that reflects real operational scenarios.</p></div>
            <div className="mini"><h3>Performance testing</h3><p>Owning the plans and checking the system holds up under realistic load.</p></div>
            <div className="mini"><h3>Test automation</h3><p>Regression coverage that survives version upgrades.</p></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap split">
          <div>
            <h2>Experience behind it</h2>
            <div className="panel">
              <ul>
                <li>
                  Led the complete end-to-end test effort for a full Dynamics 365 F&amp;O implementation, across every
                  phase: build-phase testing, SIT cycles 1, 2 and 3, UAT, performance testing and test automation
                </li>
                <li>Built a fully automated regression suite that kept four Microsoft version upgrades a year on schedule</li>
                <li>
                  Built a QA practice from scratch for a Dynamics 365 rollout, including the RFP and selection of the
                  automation vendor
                </li>
                <li>
                  Currently the independent test strategy lead on a Dynamics 365 rollout for a provincial Crown
                  corporation
                </li>
              </ul>
            </div>
          </div>
          <div>
            <h2>A second opinion on your partner&rsquo;s testing</h2>
            <div className="callout">
              <p style={{ margin: 0 }}>
                If an implementation partner is already testing, you can still get an independent view. On a recent
                Dynamics 365 rollout for a provincial Crown corporation, I reviewed the functional and performance
                testing carried out by the implementation partner and gave independent feedback to the client. That
                review covers whether test coverage matches your business processes, whether the results support a
                go-live decision, and where the risks are that the partner&rsquo;s reports do not show.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap">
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

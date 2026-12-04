import type { Metadata } from 'next';
import Link from 'next/link';
import CtaBand from '@/components/CtaBand';
import Testimonials from '@/components/Testimonials';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'QA Practice Setup & Test Automation Vendor Selection - Northline',
  description:
    'Build a QA function from scratch: test strategy, standards, team structure, release gates and automation vendor selection. Phase 1 from $8,000 CAD.',
  alternates: { canonical: '/qa-practice' },
};

export default function QaPractice() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>QA Practice Setup &amp; Automation Vendor Selection</h1>
          <p className="lead">
            Starting a QA function, or fixing one that is not working? I build the strategy, standards and team around
            it, and help you choose the automation vendor, so releases stop depending on luck.
          </p>
          <div className="head-actions">
            <a className="btn" href={site.bookingUrl}>Request a 30-minute call</a>
            <a className="btn secondary" href="#pricing">See pricing</a>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap split">
          <div>
            <h2>Who this is for</h2>
            <ul>
              <li>Teams shipping software, an e-commerce platform or business systems with little or no formal testing</li>
              <li>Companies that rely on developers or the business to &ldquo;check it works&rdquo; before each release</li>
              <li>Organizations about to buy test automation and unsure what to ask vendors</li>
              <li>Leaders who need a QA lead but are not ready to hire a full team yet</li>
            </ul>
          </div>
          <div>
            <h2>Signs you need it</h2>
            <ul>
              <li>Defects are found by customers or after go-live</li>
              <li>No one owns test strategy, and release decisions are made by feel</li>
              <li>Regression testing is manual, slow, or skipped</li>
              <li>Automation was bought or built, but nobody uses it</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap">
          <h2>How it works</h2>
          <div className="cards cols3">
            <div className="mini"><h3>Phase 1: Assess and design</h3><p>Where testing stands today, then the test strategy, standards, release gates, team structure and role profiles.</p></div>
            <div className="mini"><h3>Phase 1: Vendor package</h3><p>Automation requirements and an RFP package, so you can compare vendors on what matters to you.</p></div>
            <div className="mini"><h3>Phase 2: Build the team</h3><p>Hiring support, interview guidance and onboarding, so the right people are in place.</p></div>
            <div className="mini"><h3>Phase 2: Select the vendor</h3><p>Proposal scoring, reference checks and onboarding of the vendor you choose.</p></div>
            <div className="mini"><h3>Phase 2: Set the habits</h3><p>Entry and exit criteria, defect process and release gates that the team keeps using.</p></div>
            <div className="mini"><h3>Hand-over</h3><p>A working QA practice your own people run, and a written plan for what comes next.</p></div>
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
                  <td>Phase 1: Assessment and design</td>
                  <td>Assessment, test strategy, standards, release gates, QA team structure and a vendor RFP package</td>
                  <td>3&ndash;4 weeks</td>
                  <td>$8,000&ndash;12,000</td>
                </tr>
                <tr>
                  <td>Phase 2: Build and select</td>
                  <td>Hiring support, RFP scoring, vendor onboarding and getting the practice running</td>
                  <td>Usually 2&ndash;3 months</td>
                  <td>Monthly packages, about $6,000&ndash;9,000 a month</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="meta">
            Phase 1 stands on its own, and you can decide about Phase 2 afterwards. Phase 2 timing depends on how
            quickly your team can approve hiring and vendor decisions. Final price depends on your starting point.
          </p>
        </div>
      </section>

      <section className="block soft">
        <div className="wrap split">
          <div>
            <h2>Experience behind it</h2>
            <div className="panel">
              <ul>
                <li>
                  Built a QA team from nothing for a Dynamics 365 implementation at a TSX-listed e-commerce company:
                  hired five full-time leads and analysts and directed four contract automation consultants
                </li>
                <li>Ran two complete test-automation vendor selections, from RFP and evaluation criteria to scoring and onboarding</li>
                <li>Set the standards, ownership and release gates the project used through go-live</li>
                <li>Built a fully automated regression suite that kept four Microsoft version upgrades a year on schedule</li>
              </ul>
            </div>
          </div>
          <div>
            <h2>Common questions</h2>
            <dl className="faq">
              <dt>Do we need to be running an ERP?</dt>
              <dd>No. The method applies to any team that ships software or business systems.</dd>
              <dt>Will you hire the team for us?</dt>
              <dd>
                I define the roles, help screen and interview candidates, and onboard them. The hiring decisions and
                offers stay with you.
              </dd>
              <dt>Do you sell automation tools?</dt>
              <dd>
                No. I help you choose and manage a vendor, and I take no commission from any of them.
              </dd>
              <dt>Are you also testing for ERP projects?</dt>
              <dd>
                Yes, see <Link href="/erp-assurance">Dynamics 365 &amp; ERP Implementation Assurance</Link>.
              </dd>
            </dl>
          </div>
        </div>
      </section>

      <Testimonials where="qa" />
      <CtaBand title="Need a QA practice that lasts?" />
    </>
  );
}

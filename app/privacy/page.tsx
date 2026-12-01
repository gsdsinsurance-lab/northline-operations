import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy - Northline Operations',
  description: 'How Northline Operations collects, uses and protects personal information submitted through this website.',
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Privacy policy</h1>
          <p className="lead">Last updated December 1, 2026.</p>
        </div>
      </section>
      <section className="block">
        <div className="wrap prose">
          <h2>Who is responsible</h2>
          <p>
            This website is operated by {site.owner}, doing business as {site.name}, in {site.location}. For any privacy
            question or request, email <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>What we collect</h2>
          <p>
            When you use the contact form we collect your name, work email, company (optional) and your message. When you
            request the readiness checklists we collect your name, work email and company (optional). Like most websites,
            our hosting provider also records basic technical data such as IP address and browser type in server logs.
          </p>

          <h2>How we use it</h2>
          <p>
            We use your details to reply to you, to deliver the checklists you asked for, and to follow up once by email
            about your request. We do not run a newsletter, we do not sell personal information, and we do not use it for
            advertising. Every email we send tells you how to opt out, and you can also ask us to stop at any time.
          </p>

          <h2>Where it is stored and who can see it</h2>
          <p>
            Submissions are stored in a private Google Sheet and may be sent to us by email. The website is hosted on
            Vercel. These providers may process data on servers outside Canada, including in the United States, where
            the law may differ from Canadian law. Only {site.owner} has access to the leads sheet.
          </p>

          <h2>Cookies and tracking</h2>
          <p>
            At the time of writing, this website does not use advertising cookies or third-party analytics. If that
            changes, we will update this page.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep your information only as long as needed for the purposes above, then delete it. You can ask us to
            delete it sooner.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask to see the personal information we hold about you, correct it, withdraw your consent or have it
            deleted by emailing <a href={`mailto:${site.email}`}>{site.email}</a>. If you are not satisfied with our
            response, you can contact the Office of the Privacy Commissioner of Canada.
          </p>
        </div>
      </section>
    </>
  );
}

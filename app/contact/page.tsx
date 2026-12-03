import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Northline Operations',
  description: 'Request a 30-minute call about integration costs or ERP assurance. Hamilton, Ontario.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Contact</h1>
          <p className="lead">
            A 30-minute conversation is usually enough to tell whether I can help.
          </p>
        </div>
      </section>
      <section className="block">
        <div className="wrap grid-2">
          <div>
            <h2>Send a message</h2>
            <ContactForm />
          </div>
          <div>
            <h2>Or reach me directly</h2>
            <p>
              To request a 30-minute call, send a message with a few times that suit you. I will reply
              within one business day to confirm one.
            </p>
            <p>
              Email: <a href={`mailto:${site.email}`}>{site.email}</a>
              <br />
              Phone: <a href={site.phoneHref}>{site.phone}</a>
              <br />
              Location: {site.location}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

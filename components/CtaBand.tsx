import { site } from '@/lib/site';

export default function CtaBand({
  title = 'Ready to talk?',
  text = 'A 30-minute conversation is usually enough to tell whether I can help.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <h2>{title}</h2>
        <p>{text}</p>
        <a className="btn" href={site.bookingUrl}>
          Request a 30-minute call
        </a>
      </div>
    </section>
  );
}

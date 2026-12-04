import { testimonials } from '@/content/testimonials';

type Where = 'home' | 'integration' | 'erp' | 'qa';

export default function Testimonials({ where }: { where: Where }) {
  // The home page shows every testimonial; other pages show only those tagged for them.
  const items = where === 'home' ? testimonials : testimonials.filter((t) => !t.page || [t.page].flat().includes(where));
  if (items.length === 0) return null;
  return (
    <section className="block">
      <div className="wrap">
        <h2>What clients and colleagues say</h2>
        <div className="quotes">
          {items.map((t) => (
            <figure className={t.quote.length > 500 ? 'quote long' : 'quote'} key={t.name + t.quote.slice(0, 12)}>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                <span>
                  {t.title}, {t.company}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

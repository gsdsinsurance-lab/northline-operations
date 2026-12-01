import Link from 'next/link';
import type { Metadata } from 'next';
import { getPosts } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Blog - Integration & ERP Insights - Northline Operations',
  description: 'Practical writing on integration costs, Dynamics 365 testing and ERP go-live readiness.',
  alternates: { canonical: '/blog' },
};

export default function Blog() {
  const posts = getPosts();
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Blog</h1>
          <p className="lead">Practical writing on integration costs, Dynamics 365 testing and ERP go-live readiness.</p>
        </div>
      </section>
      <section className="block">
        <div className="wrap prose">
          {posts.length === 0 ? (
            <p>
              The first articles are on the way. In the meantime, <Link href="/contact">get in touch</Link> with a
              question.
            </p>
          ) : (
            <ul className="post-list">
              {posts.map((p) => (
                <li key={p.slug}>
                  <h2 style={{ fontSize: '1.3rem', margin: 0 }}>
                    <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                  </h2>
                  <div className="meta">{p.date}</div>
                  <p>{p.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}

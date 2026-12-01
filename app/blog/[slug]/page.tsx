import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CtaBand from '@/components/CtaBand';
import { getPost, getPosts } from '@/lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} - Northline`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: 'article', publishedTime: post.date },
  };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>{post.title}</h1>
          <p className="meta">Garry Sharma &middot; {post.date}</p>
        </div>
      </section>
      <section className="block">
        <div className="wrap prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      </section>
      <CtaBand />
    </>
  );
}

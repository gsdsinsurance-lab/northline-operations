import type { MetadataRoute } from 'next';
import { getPosts } from '@/lib/posts';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/integration-optimization', '/erp-assurance', '/qa-practice', '/readiness-checklists', '/about', '/blog', '/contact', '/privacy'];
  const now = new Date();
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: now })),
    ...getPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date) })),
  ];
}

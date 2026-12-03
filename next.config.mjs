/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    // Old WordPress URLs -> new pages (301)
    return [
      { source: '/managed-it', destination: '/', permanent: true },
      { source: '/managed-it/', destination: '/', permanent: true },
      { source: '/custom-web', destination: '/', permanent: true },
      { source: '/custom-web/', destination: '/', permanent: true },
      { source: '/price', destination: '/integration-optimization', permanent: true },
      { source: '/price/', destination: '/integration-optimization', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/contact-us/', destination: '/contact', permanent: true },
      { source: '/sample-page', destination: '/', permanent: true },
      { source: '/sample-page/', destination: '/', permanent: true },
      { source: '/blogs', destination: '/blog', permanent: true },
      {
        source:
          '/5-signs-your-manufacturing-operation-needs-an-operational-audit',
        destination: '/blog',
        permanent: true,
      },
      {
        source:
          '/why-most-manufacturing-logistics-companies-dont-have-a-software-problem-they-have-a-visibility-problem',
        destination: '/blog',
        permanent: true,
      },
      {
        source:
          '/before-you-automate-4-questions-every-operations-leader-should-ask',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/erp-workflow-review-why-most-systems-are-underutilized',
        destination: '/blog',
        permanent: true,
      },
      // Other common leftovers from the old WordPress site -> home page
      { source: '/pricing', destination: '/', permanent: true },
      { source: '/pricing/', destination: '/', permanent: true },
      { source: '/services', destination: '/', permanent: true },
      { source: '/services/:path*', destination: '/', permanent: true },
      { source: '/home', destination: '/', permanent: true },
      { source: '/index.php', destination: '/', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/about-us/', destination: '/about', permanent: true },
      { source: '/feed', destination: '/', permanent: true },
      { source: '/category/:path*', destination: '/', permanent: true },
      { source: '/tag/:path*', destination: '/', permanent: true },
      { source: '/author/:path*', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;

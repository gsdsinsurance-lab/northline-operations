export const site = {
  name: 'Northline Operations',
  url: 'https://northlineoperations.com',
  owner: 'Garry Sharma',
  email: 'info@northlineoperations.com',
  phone: '(289) 689-2028',
  phoneHref: 'tel:+12896892028',
  location: 'Hamilton, Ontario',
  linkedin: 'https://www.linkedin.com/in/garrysharma',
  // Set NEXT_PUBLIC_BOOKING_URL in Vercel to the Calendly link. Falls back to the contact page.
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || '/contact',
  tagline: 'Integration cost and ERP risk, handled by someone who has run both.',
};

export const nav = [
  { href: '/erp-assurance', label: 'D365 & ERP Assurance' },
  { href: '/integration-optimization', label: 'Integration Optimization' },
  { href: '/qa-practice', label: 'QA Practice Setup' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

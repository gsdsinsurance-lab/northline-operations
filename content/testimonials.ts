export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string; // use an anonymous descriptor if the client has not approved naming
  page?: ('home' | 'integration' | 'erp') | ('home' | 'integration' | 'erp')[];
};

// Add real, approved quotes here. The section stays hidden while this list is empty.
export const testimonials: Testimonial[] = [
  {
    quote:
      'Garry brought clear, independent testing leadership to our Dynamics 365 project. His recommendations at each milestone helped our leadership make confident go or no-go decisions, and he worked well across our implementation partner, IT, and the business.',
    name: 'Keji Allo',
    title: 'IT Lead',
    company: 'a provincial Crown corporation',
    page: ['home', 'erp'],
  },
];

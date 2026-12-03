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
    company: 'ANBL',
    page: ['home', 'erp'],
  },
  {
    quote:
      'Garry brings vast experience from multiple ERP implementations, and it showed throughout our Dynamics 365 project. What stood out most was the accuracy of his foresight. The risks and challenges he flagged early on consistently played out just as he predicted. He was instrumental in helping us define and guide a proper end-to-end business process testing framework, while also providing valuable direction and recommendations on our test automation strategy. Beyond that, his deep risk assessments and detailed analysis of performance testing results and severities gave our leadership the clarity needed to make confident decisions. Collaborating seamlessly across our implementation partner, IT, and the business, Garry would be a tremendous asset to any organization.',
    name: 'Shiran Daniel',
    title: 'Quality Assurance Lead',
    company: 'ANBL',
    page: ['home', 'erp'],
  },
];

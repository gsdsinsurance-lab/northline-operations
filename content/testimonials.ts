export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string; // use an anonymous descriptor if the client has not approved naming
  page?: 'home' | 'integration' | 'erp';
};

// Add real, approved quotes here. The section stays hidden while this list is empty.
export const testimonials: Testimonial[] = [];

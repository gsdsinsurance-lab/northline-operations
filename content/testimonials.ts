export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string; // use an anonymous descriptor if the client has not approved naming
  page?: ('integration' | 'erp' | 'qa') | ('integration' | 'erp' | 'qa')[]; // the home page always shows all
};

// Add real, approved quotes here. The section stays hidden while this list is empty.
export const testimonials: Testimonial[] = [
  {
    quote:
      'Garry brings vast experience from multiple ERP implementations, and it showed throughout our Dynamics 365 project. What stood out most was the accuracy of his foresight. The risks and challenges he flagged early on consistently played out just as he predicted. He was instrumental in helping us define and guide a proper end-to-end business process testing framework, while also providing valuable direction and recommendations on our test automation strategy. Beyond that, his deep risk assessments and detailed analysis of performance testing results and severities gave our leadership the clarity needed to make confident decisions. Collaborating seamlessly across our implementation partner, IT, and the business, Garry would be a tremendous asset to any organization.',
    name: 'Shiran Daniel',
    title: 'Quality Assurance Lead',
    company: 'ANBL (Provincial Crown Corporation)',
    page: 'erp',
  },
  {
    quote:
      "As Director of Solution Delivery, I valued having an independent view of how ready our Dynamics 365 project really was. Garry's recommendations at each milestone were clear and well supported, and his analysis of the performance testing results helped us understand the risks and make confident decisions. His guidance to our QA lead and the wider team strengthened the project.",
    name: 'Stephen Standing',
    title: 'Director, Solution Delivery',
    company: 'ANBL (Provincial Crown Corporation)',
    page: 'erp',
  },
  {
    quote:
      'Garry brought clear, independent testing leadership to our Dynamics 365 project. His recommendations at each milestone helped our leadership make confident go or no-go decisions, and he worked well across our implementation partner, IT, and the business.',
    name: 'Keji Allo',
    title: 'IT Lead',
    company: 'ANBL (Provincial Crown Corporation)',
    page: 'erp',
  },
  {
    quote:
      'Garry built our QA practice at Goodfood from the ground up. He hired and onboarded a team of five, selected and engaged a vendor for test automation, and put in place the strategy and processes to test our mobile app, website and D365 for operations with confidence. He did it in a way that fit how our business actually worked rather than imposing heavy processes. He is thorough, practical, and communicates risk clearly to both technical teams and business leaders. I would gladly work with him again and recommend him to any organization that needs to build a QA practice.',
    name: 'Laurie McBride',
    title: 'Senior Director, PMO',
    company: 'GoodFood Market',
    page: 'qa',
  },
  {
    quote:
      "I've worked with Garry on multiple projects over the years, and I hired him at StarTech, where he was the sole test lead on our D365 and Kentico CMS implementations. He built a Robot Framework automation solution that let us test four Microsoft releases a year without pulling in key users, and he led an offshore team to build it end to end. He's dependable and thorough, and I'd gladly work with him again.",
    name: 'Pat J',
    title: 'Program Manager',
    company: 'Crestwood Consulting Partners',
    page: 'qa',
  },
];

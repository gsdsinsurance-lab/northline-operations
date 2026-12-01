export type Item = { text: string; critical?: boolean };
export type Checklist = { id: string; title: string; question: string; items: Item[] };

export const checklists: Checklist[] = [
  {
    id: 'uat',
    title: 'Are we ready for UAT?',
    question: 'Are business users set up to test their own processes on a stable system, and to sign off with confidence?',
    items: [
      { text: 'SIT-2 exit criteria are met, with no open critical defects and a documented workaround for every high defect', critical: true },
      { text: 'Business testers are named for each process, and their time is protected, with backfill where needed', critical: true },
      { text: 'UAT scripts are written in business language, using real scenarios and realistic data' },
      { text: 'The UAT environment is stable and holds a recent data migration trial' },
      { text: 'Testers are trained on the system and on how to log defects before UAT starts' },
      { text: 'Defect triage is daily, and sign-off is recorded for each process' },
      { text: 'Integrations run against external parties in test mode wherever the partner allows it' },
      { text: 'The automated regression pack runs on the final build before UAT starts' },
    ],
  },
  {
    id: 'releases',
    title: 'After go-live: is there a plan for D365 releases?',
    question:
      'Dynamics 365 is updated several times a year. After go-live, business users are back in their day jobs and cannot test every release by hand, so automated regression testing has to be planned before go-live.',
    items: [
      { text: 'A release owner decides which updates to take and when, and the update calendar is planned', critical: true },
      { text: 'Automated regression testing was planned before go-live: tool chosen, scenarios prioritized, owner and budget agreed', critical: true },
      { text: 'The automated suite covers the end-to-end scenarios, including integrations, and someone keeps it current', critical: true },
      { text: 'The business knows its role is to review results and test what automation cannot cover, with hours agreed and backfill planned' },
      { text: 'A sandbox receives each update ahead of production, with enough lead time to test' },
      { text: 'Every customization and add-on has an owner who checks compatibility before each release' },
      { text: 'Integrations are retested against each release, including APIs, EDI and middleware flows' },
      { text: 'A freeze window protects month-end and peak season, and there is a plan if a release causes problems' },
    ],
  },
];

export const lockedTopics = [
  'Scope and governance',
  'Ready for SIT-1 (including cross-process scenarios)',
  'Ready for SIT-2 (including security role testing)',
  'Performance test plan and requirements',
  'People and support readiness',
];

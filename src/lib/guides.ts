export interface Guide {
  slug: string
  title: string
  description: string
  category: string
  readMinutes: number
  datePublished: string
  dateModified: string
  /** Service page slugs to link at the end of the guide. */
  relatedServices: string[]
  /** Commercial guides link to /commercial-cleaning pages and use a commercial call to action. */
  audience?: 'medical' | 'commercial'
}

export const guides: Guide[] = [
  {
    slug: 'medical-cleaning-cost-adelaide',
    title: 'What Medical Cleaning Actually Costs in Adelaide (2026)',
    description:
      'Real numbers for Adelaide medical cleaning — hourly rates, what drives monthly pricing up or down, and why the cheapest quote usually costs practices more at accreditation time.',
    category: 'Pricing',
    readMinutes: 7,
    datePublished: '2026-06-10',
    dateModified: '2026-06-10',
    relatedServices: ['gp-practice', 'medical-centre'],
  },
  {
    slug: 'prepare-practice-accreditation-audit',
    title: 'How to Prepare Your Practice for an Accreditation Audit',
    description:
      'A practical preparation plan for your next accreditation review — what surveyors look at, the cleaning and documentation evidence to have ready, and the timeline to work backwards from.',
    category: 'Compliance',
    readMinutes: 8,
    datePublished: '2026-06-10',
    dateModified: '2026-06-10',
    relatedServices: ['gp-practice', 'medical-centre', 'day-surgery'],
  },
  {
    slug: 'colour-coded-cleaning-explained',
    title: 'Colour-Coded Cleaning Explained: Why the Zones Matter',
    description:
      'What the red, yellow, green and blue cleaning zones actually mean, the cross-contamination problem they solve, and how to tell if your cleaner is really following the system.',
    category: 'Infection Control',
    readMinutes: 6,
    datePublished: '2026-06-10',
    dateModified: '2026-06-10',
    relatedServices: ['gp-practice', 'specialist-clinic'],
  },
  {
    slug: 'cleaning-documentation-accreditation',
    title: 'Cleaning Documentation: What Your Accreditor Will Ask For',
    description:
      'The exact cleaning records accreditation surveyors request — checklists, schedules, product evidence and reports — and how to build a file that answers every question in minutes.',
    category: 'Compliance',
    readMinutes: 7,
    datePublished: '2026-06-10',
    dateModified: '2026-06-10',
    relatedServices: ['gp-practice', 'medical-centre'],
  },
  {
    slug: 'racgp-cleaning-requirements-checklist',
    title: 'The RACGP Cleaning Requirements Checklist for GP Practices',
    description:
      'What RACGP GP4.1 actually requires of your practice cleaning — zones, products, documentation and schedules — laid out as a practical checklist you can walk your practice against today.',
    category: 'Compliance',
    readMinutes: 8,
    datePublished: '2026-06-10',
    dateModified: '2026-06-10',
    relatedServices: ['gp-practice', 'medical-centre'],
  },
  {
    slug: 'commercial-cleaning-cost-adelaide',
    title: 'Commercial and Office Cleaning Cost in Adelaide (2026)',
    description:
      'What commercial and office cleaning costs in Adelaide: typical prices by the hour, by the square metre and by the month, what moves the price, and how to compare quotes fairly.',
    category: 'Pricing',
    readMinutes: 6,
    datePublished: '2026-12-17',
    dateModified: '2026-12-17',
    relatedServices: ['office-cleaning', 'retail-cleaning', 'warehouse-cleaning'],
    audience: 'commercial',
  },
  {
    slug: 'childcare-cleaning-checklist',
    title: 'Childcare Centre Cleaning Checklist: What the Rules Expect',
    description:
      'A room-by-room cleaning checklist for Adelaide childcare and early learning centres, based on the National Quality Standard and the NHMRC Staying Healthy guidelines.',
    category: 'Compliance',
    readMinutes: 7,
    datePublished: '2026-12-17',
    dateModified: '2026-12-17',
    relatedServices: ['childcare-cleaning', 'school-cleaning'],
    audience: 'commercial',
  },
  {
    slug: 'builders-clean-checklist',
    title: 'Builders Clean Checklist for Adelaide Commercial Fit-Outs',
    description:
      'A stage-by-stage builders clean checklist for Adelaide offices, clinics and shops: the rough clean, the final clean before handover, and how to keep construction dust safe.',
    category: 'Compliance',
    readMinutes: 6,
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
    relatedServices: ['builders-cleaning', 'office-cleaning'],
    audience: 'commercial',
  },
]

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find(g => g.slug === slug)
}

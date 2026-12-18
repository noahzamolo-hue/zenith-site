import { business } from './business'
export interface FaqItem {
  q: string
  a: string
}

export const faqs: FaqItem[] = [
  {
    q: 'Are your cleaners specifically trained for medical environments?',
    a: 'Yes. Every cleaner we place in a medical facility is trained in RACGP GP4.1 infection control protocols before their first shift — including colour-coded zone discipline, correct TGA-approved product use, and clinical waste handling. This is not general commercial cleaning training; it is specific to the medical environment.',
  },
  {
    q: 'What happens if something is missed or not done properly?',
    a: 'We have a 24-hour redo guarantee. If anything is missed or not completed to standard, we come back within 24 hours at no charge. Because every clean is photo-documented, there is no ambiguity about what was done — the evidence is there on both sides.',
  },
  {
    q: 'Do you work after hours so patients aren\'t disrupted?',
    a: 'Yes — after-hours scheduling is standard for all our medical clients. We work around your patient hours and staff schedules. Most cleans happen in the evening or early morning before the practice opens. We hold keys and alarm codes and have a clean handover process for site access.',
  },
  {
    q: 'How does RACGP documentation actually work?',
    a: 'After every clean, your team receives a completed checklist with photos of each zone. At the end of each month, we compile these into a single compliance report — organised by date and room. When your RACGP accreditation reviewer asks for cleaning records, you send them that file. Most of our clients have never had a cleaning-related gap in their accreditation review.',
  },
  {
    q: 'Will we get the same cleaners every visit?',
    a: 'Yes. We assign a dedicated team to your practice, not a roster of rotating agency staff. The same people every visit means they know your layout, your preferences, and your compliance requirements without needing to be re-briefed. If a team member is unavailable, we notify you in advance and ensure a trained replacement is briefed before attending.',
  },
  {
    q: 'What TGA-approved products do you use?',
    a: 'We use TGA-listed hospital-grade disinfectants appropriate to each zone. Clinical and procedure areas receive higher-level disinfectants than general areas. We can provide a full product list and Safety Data Sheets on request — useful for your infection control policy documentation.',
  },
  {
    q: 'How is pricing structured?',
    a: 'Pricing is based on your practice size, cleaning frequency, and any after-hours or specialist requirements. We provide a written quote after a free on-site compliance walkthrough — not just a square-metre rate over the phone. Use our online estimate tool to get a ballpark range before we visit.',
  },
  {
    q: 'Do you clean practices outside Adelaide CBD?',
    a: `Yes — we service practices across metropolitan Adelaide including the inner suburbs, eastern suburbs, southern suburbs, and northern corridor. If you're unsure whether we cover your area, call us on ${business.phoneDisplay} or send an enquiry and we'll confirm.`,
  },
  {
    q: 'What is the free compliance walkthrough?',
    a: 'It\'s a 30-minute on-site visit where we walk every room in your practice against the RACGP GP4.1 standard. You receive a written gap report — what\'s compliant, what isn\'t, and what needs to change — whether or not you become a client. There is no cost and no obligation. Most practice managers find at least one issue they weren\'t aware of.',
  },
  {
    q: 'How long does it take to get started?',
    a: 'After the compliance walkthrough and a signed agreement, we can typically begin within one to two weeks. We do a site induction with your Practice Manager before the first clean to confirm zone classifications, access arrangements, and any specific requirements.',
  },
]

/* Home page questions: short, and true for every kind of site. The medical
   pages keep the list above. */
export const homeFaqs: FaqItem[] = [
  {
    q: 'What kinds of sites do you clean?',
    a: 'Medical and dental clinics, offices, childcare centres, schools, gyms, aged care, shops, strata buildings, warehouses and builders cleans. We only clean businesses, not homes.',
  },
  {
    q: 'What happens if something is missed?',
    a: 'Tell us and we come back within 24 hours to fix it at no charge. Every clean has a photo checklist, so it is clear what was done.',
  },
  {
    q: 'Are your cleaners insured and vetted?',
    a: 'Yes. Our cleaners are vetted and trained before they start, and we hold $20 million public liability insurance.',
  },
  {
    q: 'Is there a lock-in contract?',
    a: 'No. You see the written scope and fixed price before you agree to anything, and your first clean is free.',
  },
  {
    q: 'How do I know the cleaning is being done?',
    a: 'Every clean ends with a photo checklist, and you get a monthly report on how we are tracking.',
  },
  {
    q: 'Do you supply products and consumables?',
    a: 'We bring all cleaning products and equipment. Toilet paper, hand towels and soap usually come from your supply, and we restock them each visit.',
  },
  {
    q: 'Do you clean after hours?',
    a: 'Yes. Most cleans happen in the evening or early morning, around your staff and customers.',
  },
  {
    q: 'Will we get the same cleaners every visit?',
    a: 'Yes. You get a dedicated team and a supervisor you can call.',
  },
  {
    q: 'How is pricing worked out?',
    a: 'After a free walkthrough we send a written scope and one fixed monthly price. Our online estimate gives you a ballpark first.',
  },
  {
    q: 'Which areas do you cover?',
    a: `Metropolitan Adelaide and the Adelaide Hills. Call ${business.phoneDisplay} if you are not sure we cover your site.`,
  },
]

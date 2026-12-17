/* ─────────────────────────────────────────────────────────────
   COMMERCIAL CLEANING VERTICALS — non-medical landing pages

   One page per keyword group, served at /commercial-cleaning/[slug].
   The medical pages stay at /services/[slug] (see clinicTypes.ts).

   Content rules for this file:
   - No prices, client names, review counts or certifications that
     Zenith can't show proof of. Add them here once they are real.
   - Each page must read as its own useful page, not a find-and-
     replace of another (Google treats near-identical pages as
     doorways).
   ───────────────────────────────────────────────────────────── */

export interface VerticalFaq {
  q: string
  a: string
}

export interface CommercialVertical {
  slug: string
  /** Matches a SITE_TYPES option in ContactForm, so the form opens pre-selected. */
  siteType: string
  /** Name used in schema and breadcrumbs */
  name: string
  /** Short label for chips and nav */
  shortName: string
  /** The search terms this page is built to rank for, main term first */
  keywords: string[]
  metaTitle: string
  metaDescription: string
  eyebrow: string
  headline: string
  subheadline: string
  intro: string[]
  standard: { title: string; detail: string }
  keyNeeds: { title: string; detail: string }[]
  included: string[]
  schedule: string
  faqs: VerticalFaq[]
  /** Slugs of related vertical pages to link to */
  related: string[]
  /** Optional link to a medical service page that fits this buyer */
  medicalLink?: { href: string; label: string }
  /** Optional deeper sections, used on the highest-volume pages */
  siteKinds?: { heading: string; items: { title: string; detail: string }[] }
  taskSchedule?: { heading: string; intro: string; rows: { area: string; everyVisit: string; periodic: string }[] }
  frequencies?: { heading: string; rows: { visits: string; suits: string }[] }
  cost?: { heading: string; intro: string; factors: string[]; close: string }
  switching?: { heading: string; intro: string; steps: string[] }
  /** A buyer guide that supports this page. */
  guide?: { slug: string; text: string; label: string }
}

export const commercialVerticals: CommercialVertical[] = [
  /* ── Office ─────────────────────────────────────────────── */
  {
    slug: 'office-cleaning',
    siteType: 'Office',
    name: 'Office Cleaning Adelaide',
    shortName: 'Offices',
    keywords: [
      'office cleaning Adelaide',
      'office cleaners Adelaide',
      'commercial office cleaning Adelaide',
      'office cleaning services Adelaide',
    ],
    guide: {
      slug: 'commercial-cleaning-cost-adelaide',
      text: 'Comparing prices before you get quotes?',
      label: 'Read our guide to office and commercial cleaning costs in Adelaide',
    },
    metaTitle: 'Office Cleaners Adelaide | After-Hours Office Cleaning',
    metaDescription:
      'Office cleaners in Adelaide with the same team every visit, after-hours scheduling, photo-checked cleans and a 24-hour redo guarantee. Book a free walkthrough.',
    eyebrow: 'Adelaide Office Cleaning',
    headline: 'Office Cleaners in Adelaide Who Clean the Same Way Every Night',
    subheadline:
      'After-hours office cleaning in Adelaide by a team that knows your floor, checks its own work and fixes anything missed within 24 hours.',
    intro: [
      'Most offices change cleaners for the same reason: the first month is great, then standards slide. Bins get emptied but desks stop being wiped, the kitchen gets a quick once-over, and nobody notices until a client does. Zenith was built for medical clinics, where a missed surface is an accreditation problem, and we run every office the same way.',
      'Your office gets a written scope that lists every room and task, a dedicated team that cleans it on a fixed schedule, and a photo checklist after each visit so you can see what was done without walking the floor yourself.',
    ],
    standard: {
      title: 'Work Health and Safety Act 2012 (SA)',
      detail:
        'A clean office is part of a safe workplace. Slip hazards, blocked walkways and poorly kept kitchens and bathrooms are WHS issues as well as presentation issues. Our scope covers both, and we flag anything we notice on site, such as a leak or a damaged floor tile, in the visit report.',
    },
    keyNeeds: [
      {
        title: 'Desks, phones and shared equipment',
        detail:
          'High-touch points such as keyboards on hot desks, meeting room tables, door handles, lift buttons and printers are wiped every visit, not just when they look dirty.',
      },
      {
        title: 'Kitchens and break-out areas',
        detail:
          'Benches, sinks, appliance fronts, microwaves and fridge handles cleaned with food-safe products. Dishwashers loaded and run if that is part of your scope.',
      },
      {
        title: 'Bathrooms',
        detail:
          'Toilets, basins, mirrors and floors cleaned and disinfected with equipment kept only for bathrooms, and consumables restocked from your supply.',
      },
      {
        title: 'Floors and carpets',
        detail:
          'Hard floors vacuumed and mopped, carpets vacuumed edge to edge. Periodic carpet steam cleaning and hard-floor scrubbing can be added to the monthly plan.',
      },
      {
        title: 'Reception and client-facing areas',
        detail:
          'Glass doors, reception desks and waiting areas are the first thing clients see, so they get detail attention on every visit.',
      },
      {
        title: 'Security and access',
        detail:
          'We hold keys or swipe cards under a sign-out process, follow your alarm and lock-up procedure, and log the time we arrive and leave.',
      },
    ],
    included: [
      'Written scope covering every room and task',
      'Same team every visit, with a named supervisor',
      'After-hours or early-morning cleans',
      'Photo checklist after every clean',
      'Waste and recycling to your bins',
      'Kitchen, bathroom and high-touch disinfection',
      '24-hour redo guarantee if anything is missed',
    ],
    schedule:
      'Most offices book two to five cleans a week, after close or before 7am. Small offices with low foot traffic often start with two visits and add a third if the kitchen needs it.',
    faqs: [
      {
        q: 'How much does office cleaning cost in Adelaide?',
        a: 'It depends on floor area, number of bathrooms and kitchens, and how many visits a week you need. We give a fixed monthly price after a free walkthrough, so you are not paying by the hour or for surprises.',
      },
      {
        q: 'Do you clean after hours?',
        a: 'Yes. Most of our office cleans happen in the evening or early morning so your team never has to work around a vacuum.',
      },
      {
        q: 'Will we have the same cleaners every visit?',
        a: 'Yes. A dedicated team learns your office, and if someone is away we brief the replacement before they arrive.',
      },
      {
        q: 'Do you supply the cleaning products and equipment?',
        a: 'Yes, all products and equipment are supplied. Toilet paper, hand towels and soap are usually supplied by you, and we restock them each visit.',
      },
      {
        q: 'What happens if something is missed?',
        a: 'Tell us and we come back within 24 hours to fix it at no charge. The photo checklist from each visit means there is a clear record of what was done.',
      },
      {
        q: 'Can you clean a shared or strata office building?',
        a: 'Yes. We can clean your tenancy only, or work with building management on common areas too. See our strata cleaning page for common-area work.',
      },
      {
        q: 'How do I switch from my current office cleaner?',
        a: 'Check your notice period, book a free walkthrough, and compare our written scope and fixed price with what you pay now. If you go ahead, we plan the first clean for the day after your current cleaner finishes, so there is no gap.',
      },
      {
        q: 'Can we change the scope or number of cleans later?',
        a: 'Yes. Offices grow, move floors and change how often people come in. Tell us what has changed and we update the scope and monthly price in writing.',
      },
      {
        q: 'Do you clean offices outside the CBD?',
        a: 'Yes. We clean offices across metropolitan Adelaide and the Adelaide Hills, from the city and inner suburbs out to the northern, southern, eastern and western suburbs.',
      },
    ],
    related: ['strata-cleaning', 'retail-cleaning', 'builders-cleaning'],
    siteKinds: {
      heading: 'Offices we clean across Adelaide',
      items: [
        {
          title: 'CBD office floors',
          detail:
            'Single floors and whole tenancies in city buildings, cleaned after the building empties, working within building management rules for loading docks, lifts and after-hours access.',
        },
        {
          title: 'Suburban and business-park offices',
          detail:
            'Standalone offices in places like Mile End, Kent Town, Unley, Mawson Lakes and the Adelaide Hills, often with their own car park, kitchen and several bathrooms to look after.',
        },
        {
          title: 'Professional practices',
          detail:
            'Accountants, law firms, real estate agencies and financial planners, where the reception and meeting rooms are seen by clients every day and confidential paperwork stays untouched on desks.',
        },
        {
          title: 'Coworking and shared offices',
          detail:
            'Hot desks, phone booths and shared kitchens used by many people a day, which need high-touch points wiped every visit rather than once a week.',
        },
        {
          title: 'Open-plan and call centre floors',
          detail:
            'Large floors with dense desk layouts, headsets and shared equipment, where the main risk is illness passing through the team.',
        },
        {
          title: 'Not-for-profit and community offices',
          detail:
            'Smaller teams on tight budgets who need a reliable clean a couple of times a week and a clear monthly price they can plan around.',
        },
      ],
    },
    taskSchedule: {
      heading: 'What gets cleaned, and how often',
      intro:
        'Your written scope lists every task. This is the usual starting point for an Adelaide office, which we adjust after walking your floor.',
      rows: [
        {
          area: 'Desks and workstations',
          everyVisit: 'Clear desk surfaces wiped, bins emptied, chairs tucked in',
          periodic: 'Monitors, phones and keyboards detailed; chair bases and desk legs wiped',
        },
        {
          area: 'Kitchen and break-out',
          everyVisit: 'Benches, sink, tap and appliance fronts cleaned; floor mopped',
          periodic: 'Microwave inside, fridge shelves cleared of old food by agreement, cupboard fronts',
        },
        {
          area: 'Bathrooms',
          everyVisit: 'Toilets, basins, mirrors and floor disinfected; consumables restocked',
          periodic: 'Tiles and grout, partitions, vents and skirting',
        },
        {
          area: 'Floors',
          everyVisit: 'Carpets vacuumed, hard floors mopped, entry mats shaken',
          periodic: 'Carpet steam clean and hard-floor scrub, quoted as add-ons',
        },
        {
          area: 'Reception and meeting rooms',
          everyVisit: 'Glass doors and reception desk polished, tables wiped, chairs straightened',
          periodic: 'Internal glass partitions, skirting boards and high dusting',
        },
        {
          area: 'High-touch points',
          everyVisit: 'Door handles, light switches, lift buttons, printers and shared phones',
          periodic: 'Not periodic: these are done every visit',
        },
      ],
    },
    frequencies: {
      heading: 'How many cleans a week does your office need?',
      rows: [
        { visits: 'Five a week', suits: 'Busy offices of 30 or more people, client-facing receptions and shared kitchens used all day' },
        { visits: 'Three a week', suits: 'Offices of 10 to 30 people, usually Monday, Wednesday and Friday so the floor never goes two days without a clean' },
        { visits: 'Two a week', suits: 'Small teams under 10 people with a light kitchen load, or offices where staff work from home part of the week' },
        { visits: 'One a week', suits: 'Very small offices or satellite sites, often with a mid-week bathroom and kitchen top-up added later' },
      ],
    },
    cost: {
      heading: 'What office cleaning costs in Adelaide',
      intro:
        'Office cleaning is usually priced as a fixed monthly amount rather than by the hour. These are the things that move the price for your office:',
      factors: [
        'Floor area, and how much of it is carpet compared with hard floor',
        'The number of bathrooms and kitchens, which take the most time per visit',
        'How many cleans a week you book',
        'How many people use the space each day',
        'Whether cleans happen after hours, early morning or on weekends',
        'Building access, such as loading dock times, lift bookings and parking',
        'Add-ons such as carpet steam cleaning, hard-floor scrubbing or internal glass',
      ],
      close:
        'We walk your floor for free, then send a written scope and one fixed monthly price. You pay that price whether a clean takes your team one hour or two.',
    },
    switching: {
      heading: 'Switching office cleaners without a gap',
      intro:
        'Most offices that call us already have a cleaner and are tired of chasing them. Changing over is simpler than it sounds:',
      steps: [
        'Check the notice period in your current cleaning agreement so you know your end date.',
        'Book a free walkthrough with us, ideally while your current cleaner is still in place.',
        'We send a written scope and a fixed monthly price for you to compare like for like.',
        'Once you agree, we arrange keys or swipe cards and alarm codes, and plan the first clean for the day after your old cleaner finishes.',
        'Your first few cleans are supervised, and you get the photo checklist from the very first visit.',
      ],
    },
  },

  /* ── Childcare ──────────────────────────────────────────── */
  {
    slug: 'childcare-cleaning',
    siteType: 'Childcare or school',
    name: 'Childcare Centre Cleaning Adelaide',
    shortName: 'Childcare Centres',
    keywords: [
      'childcare cleaning Adelaide',
      'childcare centre cleaning Adelaide',
      'early learning centre cleaning Adelaide',
      'kindergarten cleaning Adelaide',
    ],
    guide: {
      slug: 'childcare-cleaning-checklist',
      text: 'Checking your own routine first?',
      label: 'Use our childcare cleaning checklist',
    },
    metaTitle: 'Childcare Centre Cleaning Adelaide | Early Learning Cleaners',
    metaDescription:
      'Childcare and early learning centre cleaning in Adelaide, built around infection control and the National Quality Standard. Child-safe products, photo-checked cleans.',
    eyebrow: 'Adelaide Childcare Cleaning',
    headline: 'Childcare Centre Cleaning Built Around Infection Control',
    subheadline:
      'Cleaning for early learning centres, kindergartens and OSHC that supports your National Quality Standard rating and keeps illness from spreading through the rooms.',
    intro: [
      'Young children share everything: toys, mats, tables, taps and colds. A childcare centre needs cleaning that treats infection control as the job, not an extra. That is the same thinking Zenith uses in medical clinics, and it carries straight across to early learning.',
      'We clean to a written scope that separates nappy change areas, toilets, kitchens and play rooms, using separate colour-coded equipment for each so nothing from a bathroom ends up on a play table. Every visit is photo-checked, which gives your director a clear record to show an assessor.',
    ],
    standard: {
      title: 'National Quality Standard and the NHMRC Staying Healthy guide',
      detail:
        'Quality Area 2 (Children\'s health and safety) and Quality Area 3 (Physical environment) of the National Quality Standard expect hygiene practices that limit the spread of infection and premises kept clean and well maintained. The NHMRC\'s Staying Healthy guide sets out how to clean surfaces, toys and nappy change areas in early childhood services. We build your scope around both.',
    },
    keyNeeds: [
      {
        title: 'Nappy change and toilet areas',
        detail:
          'Cleaned and disinfected with equipment that is used nowhere else, including change mats, benches, taps, child-height toilets and hand basins.',
      },
      {
        title: 'Play rooms and floors',
        detail:
          'Floors where children sit, crawl and nap are vacuumed and mopped every visit. Tables, chairs, shelves and door handles are wiped down at child height as well as adult height.',
      },
      {
        title: 'Kitchens and meal areas',
        detail:
          'Food preparation benches, sinks, highchairs and meal tables cleaned with food-safe products, kept separate from bathroom equipment.',
      },
      {
        title: 'Child-safe products',
        detail:
          'We use products suited to early childhood settings and provide Safety Data Sheets for your records. Chemicals are never left on site in rooms children can reach.',
      },
      {
        title: 'Outbreak cleans',
        detail:
          'When gastro or hand, foot and mouth moves through a room, we can add an extra disinfection clean of that room at short notice.',
      },
      {
        title: 'Records for assessment',
        detail:
          'A photo checklist after every clean and a monthly summary make it easy to show an assessor how and when the centre is cleaned.',
      },
    ],
    included: [
      'Colour-coded equipment for toilets, nappy change, kitchen and play areas',
      'Child-height and adult-height surface disinfection',
      'Cleans after the last pick-up, so no children are on site',
      'Photo checklist after every clean',
      'Monthly cleaning summary for your quality records',
      'Same team every visit',
      '24-hour redo guarantee if anything is missed',
    ],
    schedule:
      'Most centres need a full clean every operating day, after the last child is collected. Some add a midday bathroom refresh during the busiest months.',
    faqs: [
      {
        q: 'Do your cleaners have Working with Children Checks?',
        a: 'Every team member placed at a childcare centre holds a current Working with Children Check, and we share the details with your director before the first clean.',
      },
      {
        q: 'Do you clean while children are on site?',
        a: 'No. Daily cleans start after the last pick-up. Any daytime work, such as a bathroom refresh, is arranged with your director so it happens away from children.',
      },
      {
        q: 'What products do you use around children?',
        a: 'We use products suited to early childhood services and follow the dilution and contact times on the label. Safety Data Sheets are provided for your records.',
      },
      {
        q: 'Can you help during an illness outbreak?',
        a: 'Yes. We can add an extra disinfection clean of affected rooms at short notice, focusing on toilets, nappy change areas, toys and high-touch surfaces.',
      },
      {
        q: 'Do you clean toys?',
        a: 'Hard toys and play equipment can be included in the scope on a set rotation. Many centres prefer their educators handle daily toy cleaning and we take the deeper weekly clean.',
      },
      {
        q: 'Will this help with our National Quality Standard assessment?',
        a: 'The cleaning record helps you show how hygiene is managed under Quality Areas 2 and 3. Your rating depends on your whole service, so we support it rather than promise it.',
      },
    ],
    related: ['school-cleaning', 'gym-cleaning', 'office-cleaning'],
  },

  /* ── Schools ────────────────────────────────────────────── */
  {
    slug: 'school-cleaning',
    siteType: 'Childcare or school',
    name: 'School Cleaning Adelaide',
    shortName: 'Schools',
    keywords: [
      'school cleaning Adelaide',
      'school cleaners Adelaide',
      'education cleaning Adelaide',
      'college and campus cleaning Adelaide',
    ],
    metaTitle: 'School Cleaning Adelaide | Education & Campus Cleaners',
    metaDescription:
      'School and campus cleaning across Adelaide for independent schools, colleges and training providers. After-hours cleans, screened staff, photo-checked work.',
    eyebrow: 'Adelaide School Cleaning',
    headline: 'School Cleaning in Adelaide, After the Bell',
    subheadline:
      'School cleaning across Adelaide: classrooms, toilets, staff rooms and gyms cleaned after hours by screened staff who follow your site rules.',
    intro: [
      'A school is several buildings in one: classrooms, toilet blocks, a staff room, offices, a library, often a gym or hall and a canteen. Each needs a different level of cleaning, and the toilet blocks need the most attention of all.',
      'Zenith gives each area its own written task list and its own colour-coded equipment, so toilet equipment never ends up in a classroom. Every visit is photo-checked, which gives your business manager a record instead of a guess. We work with independent schools, colleges, kindergartens and training providers across Adelaide.',
    ],
    standard: {
      title: 'Child safety screening and WHS',
      detail:
        'Anyone working at a school site in South Australia needs the right screening, and schools have their own sign-in and site rules. Our team members placed at schools hold current Working with Children Checks and follow your visitor and lock-up procedures. Cleaning work itself is run under the Work Health and Safety Act 2012 (SA).',
    },
    keyNeeds: [
      {
        title: 'Toilet blocks',
        detail:
          'Cleaned and disinfected every visit with dedicated equipment, including basins, taps, partitions and floors, and consumables restocked from your supply.',
      },
      {
        title: 'Classrooms',
        detail:
          'Desks, benches, door handles and light switches wiped, bins emptied and floors vacuumed or mopped, with a deeper clean of each room on a rotation.',
      },
      {
        title: 'Staff rooms and offices',
        detail:
          'Kitchens, staff bathrooms and front office cleaned to the same standard as a professional office.',
      },
      {
        title: 'Halls, gyms and libraries',
        detail:
          'Large floor areas cleaned on a schedule that suits your timetable, with extra cleans booked around events and exams.',
      },
      {
        title: 'Holiday deep cleans',
        detail:
          'Term breaks are the time for carpet steam cleaning, hard-floor scrubbing, window washing and high dusting. We plan these with you at the start of the year.',
      },
      {
        title: 'Site rules and security',
        detail:
          'We follow your sign-in, key and alarm procedures and report any damage, graffiti or maintenance issue we find during the clean.',
      },
    ],
    included: [
      'Written scope by building and room type',
      'Colour-coded equipment by area',
      'After-school and evening cleans',
      'Screened team members with Working with Children Checks',
      'Photo checklist after every clean',
      'Planned term-break deep cleans',
      '24-hour redo guarantee if anything is missed',
    ],
    schedule:
      'Most schools need a clean every school day, starting after students leave. Term-break deep cleans are scheduled in advance.',
    faqs: [
      {
        q: 'Do you clean government schools?',
        a: 'South Australian government school cleaning is usually arranged through the Department for Education\'s own contracts. We mainly work with independent and Catholic schools, colleges, kindergartens and training providers that arrange their own cleaning.',
      },
      {
        q: 'Are your staff screened to work in schools?',
        a: 'Yes. Every team member placed at a school holds a current Working with Children Check, and we share the details with the school before the first clean.',
      },
      {
        q: 'Can you clean during the day?',
        a: 'Day cleaning of toilets and high-traffic areas can be arranged where the school wants it, following your site rules on where and when staff can work.',
      },
      {
        q: 'Do you do holiday deep cleans?',
        a: 'Yes. Carpet steam cleaning, hard-floor scrubbing, window washing and high dusting can be booked for term breaks as part of your yearly plan.',
      },
      {
        q: 'How is a school cleaning contract priced?',
        a: 'We price on floor area, number of toilet blocks and how often each area is cleaned. You get a fixed monthly price and a written scope after a free site walkthrough.',
      },
    ],
    related: ['childcare-cleaning', 'gym-cleaning', 'office-cleaning'],
  },

  /* ── Gyms ───────────────────────────────────────────────── */
  {
    slug: 'gym-cleaning',
    siteType: 'Gym or fitness',
    name: 'Gym Cleaning Adelaide',
    shortName: 'Gyms & Fitness',
    keywords: [
      'gym cleaning Adelaide',
      'gym cleaners Adelaide',
      'fitness centre cleaning Adelaide',
      'pilates and yoga studio cleaning Adelaide',
    ],
    metaTitle: 'Gym Cleaning Adelaide | Fitness Centre & Studio Cleaners',
    metaDescription:
      'Gym, fitness centre and studio cleaning in Adelaide. Equipment and change room disinfection, overnight cleans for 24/7 gyms, photo-checked work.',
    eyebrow: 'Adelaide Gym Cleaning',
    headline: 'Gym Cleaning in Adelaide for Fitness Centres and Studios',
    subheadline:
      'Gym cleaning across Adelaide: equipment, mats and change rooms disinfected on a schedule that works around early classes and 24/7 members.',
    intro: [
      'Members judge a gym by its change rooms and its equipment. Sweat on benches, a smelly mat store or a dirty shower is the kind of thing people mention when they cancel, and skin infections such as tinea and staph spread easily where people share damp surfaces.',
      'Zenith brings medical-grade habits to gyms: a written scope, colour-coded equipment so change room tools never touch the gym floor, disinfectants left on for the time the label requires, and a photo checklist after every visit. We clean commercial gyms, 24/7 clubs, CrossFit boxes, pilates and yoga studios across Adelaide.',
    ],
    standard: {
      title: 'Disinfection that actually works',
      detail:
        'Disinfectants only kill germs if they stay wet on a clean surface for the contact time on the label. A quick spray-and-wipe often skips that. Our team cleans first, then disinfects and leaves the product to work, on benches, handles, mats and change room surfaces.',
    },
    keyNeeds: [
      {
        title: 'Equipment and touch points',
        detail:
          'Benches, handles, cable attachments, dumbbells, cardio screens and grips cleaned and disinfected, including the parts members touch that are easy to miss.',
      },
      {
        title: 'Change rooms and showers',
        detail:
          'Showers, toilets, basins, benches and lockers cleaned and disinfected with equipment used only in wet areas, with attention to mould-prone grout and drains.',
      },
      {
        title: 'Rubber and studio floors',
        detail:
          'Rubber flooring, timber studio floors and turf cleaned with the right product for each surface, so they are not damaged or left slippery.',
      },
      {
        title: 'Mats and studio equipment',
        detail:
          'Yoga and pilates mats, reformers, balls and blocks disinfected on a set rotation.',
      },
      {
        title: 'Odour control',
        detail:
          'Bins, drains, mat stores and change rooms are the usual sources of smell. We clean the source rather than masking it.',
      },
      {
        title: '24/7 gyms',
        detail:
          'For gyms that never close, we clean overnight in zones so members can keep training while we work around them.',
      },
    ],
    included: [
      'Equipment and touch-point disinfection',
      'Change room, shower and toilet cleaning',
      'Surface-specific floor care',
      'Overnight or early-morning cleans',
      'Photo checklist after every clean',
      'Same team every visit',
      '24-hour redo guarantee if anything is missed',
    ],
    schedule:
      'Busy gyms usually need a full clean every day plus a mid-day change room refresh. Smaller studios often book three to five cleans a week.',
    faqs: [
      {
        q: 'Can you clean a 24/7 gym while members are training?',
        a: 'Yes. We clean in zones overnight, closing one area at a time, so members can keep using the rest of the floor.',
      },
      {
        q: 'Do you clean the gym equipment itself?',
        a: 'Yes. Benches, handles, attachments, dumbbells and cardio machine touch points are part of the scope. We follow the equipment maker\'s guidance on which products to use on upholstery and screens.',
      },
      {
        q: 'How do you deal with change room smell?',
        a: 'Smell usually comes from drains, grout, bins and damp corners. We clean those on a schedule rather than covering the smell with fragrance.',
      },
      {
        q: 'Do you clean pilates reformers and yoga studios?',
        a: 'Yes. Reformers, mats and small equipment can be included on a rotation, along with the studio floor and mirrors.',
      },
      {
        q: 'How is gym cleaning priced?',
        a: 'On floor area, number of change rooms and showers, and how many visits a week you need. You get a fixed monthly price after a free walkthrough.',
      },
    ],
    related: ['retail-cleaning', 'office-cleaning', 'school-cleaning'],
    medicalLink: { href: '/services/allied-health', label: 'Physio and allied health clinic cleaning' },
  },

  /* ── Retail ─────────────────────────────────────────────── */
  {
    slug: 'retail-cleaning',
    siteType: 'Retail',
    name: 'Retail Cleaning Adelaide',
    shortName: 'Retail & Showrooms',
    keywords: [
      'retail cleaning Adelaide',
      'shop cleaning Adelaide',
      'showroom cleaning Adelaide',
      'car dealership cleaning Adelaide',
    ],
    metaTitle: 'Retail Cleaning Adelaide | Shop & Showroom Cleaners',
    metaDescription:
      'Retail store, showroom and car dealership cleaning in Adelaide. Early-morning cleans before opening, glass and floor care, photo-checked work.',
    eyebrow: 'Adelaide Retail Cleaning',
    headline: 'Retail Cleaning in Adelaide for Shops and Showrooms',
    subheadline:
      'Retail cleaning across Adelaide: floors, glass and fitting rooms ready before your doors open, every trading day.',
    intro: [
      'In retail, the store is part of the product. Smudged glass, dusty shelves and a grubby fitting room cost sales, and the busiest trading days are the ones that leave the biggest mess.',
      'Zenith cleans shops, showrooms and car dealerships before opening or after close, to a written scope that covers floors, glass, displays, fitting rooms, staff areas and bathrooms. Every clean is photo-checked, so an area manager can see the state of the store without visiting.',
    ],
    standard: {
      title: 'Customer safety on the shop floor',
      detail:
        'Slips are a common cause of injury claims in shops. We keep floors clean and dry before opening, use signage when floors are wet, and report hazards such as damaged flooring or leaks in the visit report.',
    },
    keyNeeds: [
      {
        title: 'Shopfront glass and entry',
        detail:
          'Front windows, doors and entry mats cleaned so the first thing customers see is a clear view into the store.',
      },
      {
        title: 'Floors',
        detail:
          'Hard floors swept and mopped, carpets vacuumed, and scheduled machine scrubbing or polishing for high-traffic stores and showrooms.',
      },
      {
        title: 'Displays and fixtures',
        detail:
          'Shelving, display tables, mirrors and counters dusted and wiped without moving stock out of place.',
      },
      {
        title: 'Fitting rooms',
        detail:
          'Mirrors, benches, hooks and floors cleaned every visit, and the room cleared of rubbish and tags.',
      },
      {
        title: 'Staff and stock areas',
        detail:
          'Back-of-house kitchens, bathrooms and stockrooms kept clean and clear of trip hazards.',
      },
      {
        title: 'Showrooms and dealerships',
        detail:
          'Large showroom floors, glass walls, customer lounges and service reception areas cleaned to a presentation standard.',
      },
    ],
    included: [
      'Before-opening or after-close cleans',
      'Shopfront glass and entry cleaning',
      'Floor care matched to each surface',
      'Fitting room and display cleaning',
      'Photo checklist after every clean',
      'Same team every visit',
      '24-hour redo guarantee if anything is missed',
    ],
    schedule:
      'Most stores book a clean before opening on every trading day. Lower-traffic showrooms often need three visits a week plus a monthly floor machine clean.',
    faqs: [
      {
        q: 'Can you clean before the store opens?',
        a: 'Yes. Early-morning cleans are the most common for retail, so the floor and glass are fresh when you open.',
      },
      {
        q: 'Do you clean shopping centre tenancies?',
        a: 'Yes. We clean inside your tenancy and follow the centre\'s rules on access, loading docks and waste.',
      },
      {
        q: 'Can you look after several stores?',
        a: 'Yes. Each store gets its own scope and checklist, and you get one point of contact and one monthly invoice.',
      },
      {
        q: 'Do you polish or scrub floors?',
        a: 'Machine scrubbing and polishing can be scheduled weekly or monthly on top of the regular clean, depending on the floor and foot traffic.',
      },
      {
        q: 'How is retail cleaning priced?',
        a: 'By floor area, glass area, number of fitting rooms and bathrooms, and visit frequency. We give a fixed monthly price after a free walkthrough.',
      },
    ],
    related: ['office-cleaning', 'warehouse-cleaning', 'strata-cleaning'],
  },

  /* ── Strata ─────────────────────────────────────────────── */
  {
    slug: 'strata-cleaning',
    siteType: 'Strata or body corporate',
    name: 'Strata Cleaning Adelaide',
    shortName: 'Strata & Body Corporate',
    keywords: [
      'strata cleaning Adelaide',
      'body corporate cleaning Adelaide',
      'common area cleaning Adelaide',
      'apartment building cleaning Adelaide',
    ],
    metaTitle: 'Strata Cleaning Adelaide | Common Area & Body Corporate',
    metaDescription:
      'Strata and common area cleaning for Adelaide apartment and office buildings. Lobbies, lifts, stairwells, bin rooms and car parks, with photo reports for your strata manager.',
    eyebrow: 'Adelaide Strata Cleaning',
    headline: 'Strata Cleaning in Adelaide for Common Areas',
    subheadline:
      'Strata cleaning across Adelaide: lobbies, lifts, stairwells, bin rooms and car parks kept clean, with a photo report after every visit for your strata manager and committee.',
    intro: [
      'In a strata building, nobody owns the lobby but everyone notices it. Owners complain to the strata manager, the manager chases the cleaner, and without a record nobody can tell whether the clean happened at all.',
      'Zenith fixes that with a written common-area scope and a photo checklist after every visit, sent to whoever you nominate. Your strata manager can answer an owner\'s question in a minute, and the committee can see what it is paying for. We clean residential apartment blocks, mixed-use buildings and strata office complexes across Adelaide.',
    ],
    standard: {
      title: 'Strata and community corporations in SA',
      detail:
        'Under South Australia\'s Strata Titles Act 1988 and Community Titles Act 1996, the corporation is responsible for keeping common property in good condition. Regular, recorded common-area cleaning is one of the simplest ways to show that, and it helps the corporation meet its work health and safety duties for contractors and visitors.',
    },
    keyNeeds: [
      {
        title: 'Lobbies and entries',
        detail:
          'Floors, glass doors, letterboxes, intercoms and entry mats cleaned so the building makes a good first impression.',
      },
      {
        title: 'Lifts and stairwells',
        detail:
          'Lift cars, buttons, rails and mirrors wiped and disinfected. Stairwells swept, mopped and cleared of anything left behind.',
      },
      {
        title: 'Bin rooms',
        detail:
          'Bin rooms washed down, spills cleaned up and bins put out and brought back on collection days if that is part of the scope.',
      },
      {
        title: 'Car parks and driveways',
        detail:
          'Sweeping, litter pick-up and oil-stain treatment on a set rotation, with periodic pressure washing.',
      },
      {
        title: 'Shared facilities',
        detail:
          'Gyms, pools surrounds, BBQ areas, rooftop terraces and function rooms cleaned on the schedule the committee sets.',
      },
      {
        title: 'Reporting to the strata manager',
        detail:
          'A photo checklist after every visit, plus a note of any damage, leaks, graffiti or dumped rubbish we find, so issues are logged straight away.',
      },
    ],
    included: [
      'Written common-area scope agreed with the committee',
      'Photo report after every visit, sent to your strata manager',
      'Lobby, lift, stairwell and corridor cleaning',
      'Bin room cleaning and bin presentation',
      'Same team every visit',
      'Maintenance issues flagged in each report',
      '24-hour redo guarantee if anything is missed',
    ],
    schedule:
      'Most residential buildings book one to three visits a week depending on size and foot traffic. Larger or mixed-use buildings often need daily lobby and lift cleaning.',
    faqs: [
      {
        q: 'Who do you report to, the strata manager or the committee?',
        a: 'Whoever you nominate. Most buildings have the photo report sent to the strata manager, who can forward it to the committee or owners.',
      },
      {
        q: 'Can you put the bins out?',
        a: 'Yes. Bin presentation on collection days and bin room wash-downs can be included in the scope.',
      },
      {
        q: 'Do you pressure wash car parks and driveways?',
        a: 'Periodic pressure washing can be added to the yearly plan, along with window cleaning of common-area glass.',
      },
      {
        q: 'Can you clean a strata office building?',
        a: 'Yes. We clean common areas for the owners corporation, and can also clean individual tenancies under separate agreements with each tenant.',
      },
      {
        q: 'How is strata cleaning priced?',
        a: 'On the size of the common areas, the number of floors and lifts, and the visit frequency. You get a fixed monthly price that the committee can budget for, after a free walkthrough.',
      },
    ],
    related: ['office-cleaning', 'builders-cleaning', 'retail-cleaning'],
  },

  /* ── Warehouse and industrial ───────────────────────────── */
  {
    slug: 'warehouse-cleaning',
    siteType: 'Warehouse or industrial',
    name: 'Warehouse & Industrial Cleaning Adelaide',
    shortName: 'Warehouses & Industrial',
    keywords: [
      'warehouse cleaning Adelaide',
      'industrial cleaning Adelaide',
      'factory cleaning Adelaide',
      'industrial cleaners Adelaide',
    ],
    metaTitle: 'Warehouse & Industrial Cleaning Adelaide | Factory Cleaners',
    metaDescription:
      'Warehouse, factory and industrial cleaning in Adelaide. Office, amenities and floor cleaning around your shifts, with WHS-focused reporting and photo-checked work.',
    eyebrow: 'Adelaide Industrial Cleaning',
    headline: 'Warehouse, Factory and Industrial Cleaning in Adelaide',
    subheadline:
      'Offices, lunchrooms, amenities and floors kept clean around your shifts, with hazards reported as we find them.',
    intro: [
      'A warehouse or factory has two jobs for a cleaner: keep the offices, lunchrooms and amenities as clean as any office, and keep the operational floor free of dust, spills and debris that cause slips and damage stock and machinery.',
      'Zenith covers both, to a written scope built around your site rules, inductions and shift times. Every visit is photo-checked, and anything that looks like a hazard, such as a spill, a leak or blocked egress, goes in the visit report so your site manager can act on it.',
    ],
    standard: {
      title: 'WHS housekeeping duties',
      detail:
        'Under the Work Health and Safety Act 2012 (SA), a business must provide a safe work environment, and Safe Work Australia\'s Code of Practice on managing the work environment and facilities covers keeping floors and walkways clean and clear, and amenities hygienic. Our scope is written with those duties in mind.',
    },
    keyNeeds: [
      {
        title: 'Lunchrooms and amenities',
        detail:
          'Kitchens, lunchrooms, toilets, showers and change rooms cleaned and disinfected every visit. These are the areas staff notice most.',
      },
      {
        title: 'Site offices',
        detail:
          'Desks, meeting rooms, reception and dispatch offices cleaned to an office standard.',
      },
      {
        title: 'Warehouse floors',
        detail:
          'Sweeping and scrubbing of concrete and sealed floors on a set schedule, with walkway line markings kept visible.',
      },
      {
        title: 'Spill and dust control',
        detail:
          'Spills cleaned according to your site procedure and Safety Data Sheets, and dust kept down on racking, ledges and high-traffic aisles.',
      },
      {
        title: 'Site inductions and PPE',
        detail:
          'Our team completes your site induction, wears the PPE you require and follows your forklift exclusion zones and sign-in rules.',
      },
      {
        title: 'Hazard reporting',
        detail:
          'Leaks, damaged flooring, blocked exits and overflowing waste are noted in the visit report with photos.',
      },
    ],
    included: [
      'Written scope built around your site rules',
      'Office, lunchroom and amenities cleaning',
      'Scheduled warehouse floor sweeping and scrubbing',
      'Cleans timed around your shifts',
      'Photo checklist and hazard notes after every visit',
      'Same team every visit',
      '24-hour redo guarantee if anything is missed',
    ],
    schedule:
      'Amenities and offices usually need cleaning every working day. Warehouse floors are often swept weekly and machine scrubbed monthly, depending on traffic.',
    faqs: [
      {
        q: 'Can you work around our shifts?',
        a: 'Yes. We schedule cleans between shifts, overnight or on weekends so we are not in the way of forklifts or production.',
      },
      {
        q: 'Do you machine scrub warehouse floors?',
        a: 'Floor scrubbing can be scheduled on top of the regular clean. For very large floors we can arrange ride-on equipment.',
      },
      {
        q: 'Will your team complete our site induction?',
        a: 'Yes. Every team member completes your induction before working on site and follows your PPE and sign-in rules.',
      },
      {
        q: 'Do you handle hazardous spills?',
        a: 'We clean general spills under your site procedure and Safety Data Sheets. Hazardous chemical spills need your trained staff or a specialist, and we will tell you if something is outside what we can safely do.',
      },
      {
        q: 'How is industrial cleaning priced?',
        a: 'On the size of the office and amenity areas, the warehouse floor area and how often each is cleaned. You get a fixed monthly price after a free walkthrough.',
      },
    ],
    related: ['builders-cleaning', 'office-cleaning', 'retail-cleaning'],
  },

  /* ── Builders / post-construction ───────────────────────── */
  {
    slug: 'builders-cleaning',
    siteType: 'Other',
    guide: {
      slug: 'builders-clean-checklist',
      text: 'Briefing a cleaner or checking one before handover?',
      label: 'Use our builders clean checklist',
    },
    name: 'Builders Cleaning Adelaide',
    shortName: 'Builders & Post-Construction',
    keywords: [
      'builders clean Adelaide',
      'post construction cleaning Adelaide',
      'commercial builders cleaning Adelaide',
      'fit-out cleaning Adelaide',
    ],
    metaTitle: 'Builders Clean Adelaide | Commercial Post-Construction Cleaning',
    metaDescription:
      'Builders cleans in Adelaide for commercial fit-outs and new builds, with post-construction cleaning. Handover-ready cleans, dust control and photo sign-off.',
    eyebrow: 'Adelaide Builders Cleaning',
    headline: 'Builders Clean in Adelaide for Fit-Outs and New Builds',
    subheadline:
      'A handover-ready builders clean for builders, project managers and businesses moving into a new fit-out, with photo sign-off room by room.',
    intro: [
      'A fit-out is not finished until it is clean enough to hand over. Construction dust settles for days, labels and paint marks are left on glass and fixtures, and the client\'s first walk-through is where defects get noticed.',
      'Zenith does commercial builders cleans for offices, clinics, shops and showrooms. We work in stages if needed, a rough clean after trades finish and a final clean before handover, and sign off each room with photos so the builder and client can see it is done. Because Zenith also cleans medical clinics, we know what a clinic fit-out needs before it can open to patients.',
    ],
    standard: {
      title: 'Construction dust and silica',
      detail:
        'Dust from cutting concrete, tiles, bricks and stone can contain respirable crystalline silica, which SafeWork SA treats as a serious health risk. We avoid dry sweeping fine construction dust and use vacuums with HEPA filters and wet methods instead.',
    },
    keyNeeds: [
      {
        title: 'Dust removal from every surface',
        detail:
          'Top-down cleaning of ledges, light fittings, vents, skirting, joinery inside and out, and floors, so dust is not stirred back up.',
      },
      {
        title: 'Glass and windows',
        detail:
          'Labels, stickers, paint and plaster marks removed from glass, frames and tracks without scratching.',
      },
      {
        title: 'Bathrooms and kitchens',
        detail:
          'Grout haze, silicone smears and adhesive cleaned from fixtures, tapware and splashbacks.',
      },
      {
        title: 'Floors',
        detail:
          'Hard floors cleaned of plaster, paint and adhesive, and carpets vacuumed with HEPA filtration. Initial seal or polish can be arranged for vinyl floors.',
      },
      {
        title: 'Staged cleans',
        detail:
          'Rough clean after trades, a final clean before handover, and a touch-up clean after defects are fixed, on a timeline set by your program.',
      },
      {
        title: 'Clinic fit-outs',
        detail:
          'For medical and dental fit-outs, a final clean to clinical standard so the practice can open, and a handover to ongoing medical cleaning if wanted.',
      },
    ],
    included: [
      'Site walkthrough and written scope before the clean',
      'Staged rough, final and touch-up cleans',
      'HEPA vacuums and wet methods for fine dust',
      'Glass, frame and track cleaning',
      'Room-by-room photo sign-off',
      'Work booked around your handover date',
      'Return visit for any item flagged at handover',
    ],
    schedule:
      'Builders cleans are booked per project. Tell us your handover date and we work back from it, usually with a rough clean one to two weeks before and a final clean in the days before handover.',
    faqs: [
      {
        q: 'Do you do residential builders cleans?',
        a: 'We focus on commercial projects: offices, clinics, shops, showrooms and common areas of new buildings.',
      },
      {
        q: 'Can you work to a tight handover date?',
        a: 'Yes, where we have the date in advance. Send us the program and we plan the rough and final cleans around it.',
      },
      {
        q: 'Do you clean windows on multi-storey buildings?',
        a: 'We clean internal glass and external glass reachable safely from the ground or with standard equipment. High-rise external windows need rope access or an elevated work platform, which we can arrange through a specialist.',
      },
      {
        q: 'Can you provide ongoing cleaning after handover?',
        a: 'Yes. Many clients move straight to a regular contract, with the same team that did the builders clean.',
      },
      {
        q: 'How is a builders clean priced?',
        a: 'Per project, based on floor area, glass area, how much dust and residue is left, and how many stages are needed. We quote after seeing the site or the plans.',
      },
    ],
    related: ['office-cleaning', 'warehouse-cleaning', 'strata-cleaning'],
    medicalLink: { href: '/services/medical-centre', label: 'Ongoing medical centre cleaning after a clinic fit-out' },
  },

  /* ── Aged care is already covered under /services/aged-care ─ */
]

export function getVerticalBySlug(slug: string): CommercialVertical | undefined {
  return commercialVerticals.find(v => v.slug === slug)
}

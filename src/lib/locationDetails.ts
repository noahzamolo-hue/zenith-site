// Extra local detail for each suburb page, kept apart from locations.ts so the
// two can be edited separately.
//
// Rules for this file: name only hospitals and public clinics that can be
// checked on SA Health or healthdirect, never claim a practice as a client,
// never give travel times or prices, and never add reviews or client counts.

export interface LocationFaq {
  question: string
  answer: string
}

export interface LocationDetail {
  /** Short paragraphs about the local healthcare landscape. */
  healthcare: string[]
  /** How we get to practices here and how access is handled. */
  access: string
  /** Local questions, shown on the page and in FAQPage schema. */
  faqs: LocationFaq[]
}

export const locationDetails: Record<string, LocationDetail> = {
  'adelaide-cbd': {
    healthcare: [
      'The city holds two of the state\'s biggest hospital campuses. The Royal Adelaide Hospital sits at the west end of North Terrace beside SAHMRI in the Adelaide BioMed City precinct, and Calvary Adelaide Hospital is on Angas Street in the south-east of the grid. St Andrew\'s Hospital is on South Terrace. Around them sit specialist suites, day procedure rooms, imaging centres, pathology collection points and GP clinics, many of them in multi-storey buildings with shared lifts, foyers and bathrooms.',
      'That mix shapes how a CBD clean has to run. Specialist rooms often share a floor with offices, so clinical waste, colour-coded equipment and wet floors have to be handled without spilling into common areas the building\'s own cleaner looks after. Procedure and treatment rooms sit in the yellow clinical zone, with yellow-coded equipment that never leaves those rooms.',
    ],
    access: 'Most city buildings have security sign-in, swipe access and a building manager who sets the hours contractors may work, and parking near the medical precincts is tight. We plan each CBD site around those rules during the free walkthrough: who holds keys or swipes, where the team unloads, where the cleaner\'s cupboard is, which areas belong to the practice and which to the building, and what time the last patient leaves. You get that written into the scope, so nothing depends on one person remembering it.',
    faqs: [
      {
        question: 'Can you work inside a CBD building with its own security and building cleaner?',
        answer: 'Yes. We sign in under the building\'s contractor rules, hold our own swipe or key where the building allows it, and clean only the areas your lease covers. Shared foyers and lifts stay with the building\'s cleaner unless you ask us to quote for them.',
      },
      {
        question: 'Do you clean specialist suites and day procedure rooms in the city?',
        answer: 'Yes. Consulting rooms, treatment rooms and procedure rooms are each mapped to the right RACGP colour zone on the walkthrough, and each zone has its own colour-coded equipment that never crosses into another.',
      },
      {
        question: 'What time do CBD cleans usually happen?',
        answer: 'After your last patient. For most city practices that is early evening, but we fit the building\'s contractor hours first, so the time is agreed with you and building management before the first clean.',
      },
      {
        question: 'Do you cover the areas just outside the city?',
        answer: 'Yes. North Adelaide, Kent Town, Wayville and Mile End are on the same inner run, so a practice group with rooms in more than one of them can have one team and one set of records.',
      },
    ],
  },

  'north-adelaide': {
    healthcare: [
      'North Adelaide has one of the oldest medical precincts in the state. The Women\'s and Children\'s Hospital is on King William Road, and Calvary North Adelaide Hospital and Memorial Hospital are both in the suburb. Specialist rooms, obstetric and paediatric practices, allied health and dental clinics cluster around these hospitals and along Melbourne Street and O\'Connell Street.',
      'Many of those practices work out of converted bluestone villas and terraces rather than purpose-built suites. Older buildings bring timber floors next to vinyl, small bathrooms, steps between rooms and storage tucked into odd corners, so a checklist written for a new fit-out does not map well onto them. On the walkthrough we give each room its RACGP zone, its floor type and the products that suit it, so a heritage floor is never wet-mopped like a clinical vinyl. Paediatric and obstetric waiting rooms get extra time on toys, change tables and low surfaces that small children touch.',
    ],
    access: 'North Adelaide sits just across the parklands and the River Torrens from the city. Street parking around the hospitals and the main streets is limited, and many practices in houses have only a side gate or rear lane entrance. We agree the entrance, alarm code process and key arrangement with you on the walkthrough and keep them in the written scope.',
    faqs: [
      {
        question: 'Do you clean practices in heritage or converted buildings?',
        answer: 'Yes. The walkthrough records each floor surface and room layout, and the scope sets the right method for each one, so timber, tile and clinical vinyl are each cleaned the right way.',
      },
      {
        question: 'Can you clean paediatric and obstetric rooms?',
        answer: 'Yes. Children\'s waiting areas, play items, change tables and exam couches are cleaned and disinfected every visit and recorded on the photo checklist.',
      },
      {
        question: 'Do you also service practices in the CBD and Prospect?',
        answer: 'Yes. The CBD, Prospect, Medindie and Walkerville are on the same inner run, so a group with rooms on both sides of the parklands can have one team and one set of compliance records.',
      },
      {
        question: 'How soon could a North Adelaide clean start?',
        answer: 'Usually after one walkthrough and your sign-off on the written scope. We confirm a start date with you on the walkthrough itself.',
      },
    ],
  },

  norwood: {
    healthcare: [
      'Norwood\'s practices sit mostly along The Parade, Magill Road and Kensington Road, in a mix of shopfront clinics, upstairs suites and converted houses. GP clinics share the strip with physiotherapy, podiatry, dental, psychology and skin clinics. Burnside War Memorial Hospital in Toorak Gardens is a short drive south-east, and the CBD hospitals are just to the west.',
      'Allied health clinics on The Parade often have gym equipment, treatment tables and rehab areas as well as consulting rooms. Each gets its own line on the checklist, so the photo record shows that equipment was cleaned, not only the floors and bins. Shopfront clinics on a busy strip also collect more dust and foot traffic through the front door than suites inside an office building, so entries and waiting rooms get extra time.',
      'A Norwood clinic\'s scope usually covers consulting rooms, a treatment or procedure room, the waiting area and reception, staff kitchen and bathrooms. Clinical zones are cleaned first with their own colour-coded cloths and mops, then shared and staff areas, so nothing moves from a bathroom back into a treatment room. Bins, sharps containers and clinical waste are checked against your waste contractor\'s collection days so nothing overflows between pickups.',
    ],
    access: 'Many Norwood clinics share back lanes, bin areas or toilets with the shops next door, and some are upstairs above retail with a shared stairwell. We mark on the walkthrough which areas are yours and which are shared, use the entrance you nominate after hours, and clean and charge only for what you are responsible for.',
    faqs: [
      {
        question: 'Do you clean allied health and physio clinics in Norwood?',
        answer: 'Yes. Treatment tables, rehab equipment, consulting rooms and waiting areas are each listed on the checklist and cleaned with products suited to each surface.',
      },
      {
        question: 'Our clinic shares a back lane and toilets with other shops. How is that handled?',
        answer: 'The walkthrough marks which areas are yours and which are shared. We clean and charge only for your areas, unless you ask us to include shared spaces.',
      },
      {
        question: 'Can you clean before we open in the morning instead of at night?',
        answer: 'Yes, where your building allows early access. Most clinics prefer evenings, but the time is set to suit your hours.',
      },
      {
        question: 'Do you cover the suburbs around Norwood?',
        answer: 'Yes. Kent Town, St Peters, Magill and Burnside are all within the same eastern suburbs run.',
      },
    ],
  },

  unley: {
    healthcare: [
      'Unley Road and King William Road carry a long run of GP clinics, dentists, physiotherapists, psychologists and skin clinics in shopfronts and converted houses. St Andrew\'s Hospital on South Terrace is just across the south parklands, so many specialists split their week between hospital rooms and suburban consulting rooms here.',
      'Inner-south practices often run evening sessions for patients coming after work, and many dental and allied health clinics share one building with several tenants. Dental surgeries need a different zone and separate equipment from reception and waiting areas, and treatment rooms used by more than one practitioner need the same standard however many people use them in a day.',
      'For a typical Unley practice, the walkthrough lists every room with its zone: red for bathrooms and toilets, yellow for consulting, treatment and procedure rooms, blue for reception, waiting areas and offices, and green for the staff kitchen. Each zone has its own colour-coded mops, cloths and buckets, and none of that equipment is used in any other zone. You see that order in the written scope, and the photos after each visit follow the same list.',
    ],
    access: 'Unley sits just south of the city parklands, with practices spread along Unley Road, King William Road and Goodwood Road and in the side streets between them. Many are in houses with a rear car park or lane access. We use the entrance you nominate, keep noise low for neighbours, and record the access plan in your written scope.',
    faqs: [
      {
        question: 'Can you clean after our late evening sessions?',
        answer: 'Yes. Cleans are booked after your last patient, even when that is late, so the team never crosses paths with patients.',
      },
      {
        question: 'Do you clean dental clinics in Unley?',
        answer: 'Yes. Dental surgeries are cleaned to the zone set on the walkthrough, with separate equipment for the surgery and the reception areas.',
      },
      {
        question: 'Our building has several clinics in it. Can you clean just ours?',
        answer: 'Yes. The scope covers only your rooms, unless the other tenants or the owner ask us to quote for shared areas.',
      },
      {
        question: 'Which nearby suburbs do you cover?',
        answer: 'Parkside, Malvern, Goodwood and Fullarton are on the same inner-south run as Unley.',
      },
    ],
  },

  prospect: {
    healthcare: [
      'Prospect Road is the inner north\'s main clinic strip, with GP practices, dentists, physiotherapists and pharmacies spread from the Fitzroy end up towards Regency Road. The Women\'s and Children\'s Hospital and the North Adelaide hospitals are just to the south.',
      'Many Prospect clinics are busy practices with full waiting rooms through the day, which puts the weight of each clean on seating, counters, door handles, card readers and bathrooms. Those surfaces are each on the checklist and photographed every visit, so the record shows they were done rather than assumed.',
      'Busy inner-north clinics also wear their floors hard. Consulting and treatment room floors are cleaned with yellow-coded equipment and a TGA-approved hospital-grade disinfectant each visit, and waiting room floors with blue-coded equipment, so dirt from the street never reaches a clinical room. The monthly compliance report shows each room was done, which is what an accreditation surveyor asks to see.',
    ],
    access: 'Most clinics on Prospect Road are shopfronts with street parking out the front and a rear car park or lane behind. We agree the entrance, alarm process and key arrangement on the walkthrough, and keep them in your written scope so the same steps happen every visit.',
    faqs: [
      {
        question: 'Our waiting room is full all day. What gets the most attention?',
        answer: 'High-touch surfaces: chairs, armrests, counters, door handles, pens, card readers and bathroom fittings. Each one is on the checklist and photographed every visit.',
      },
      {
        question: 'How often should a busy clinic be cleaned?',
        answer: 'It depends on your patient numbers and the rooms you use. The walkthrough sets a frequency that meets the RACGP standard for your practice, and you agree it before anything starts.',
      },
      {
        question: 'Do you clean pharmacies as well as clinics?',
        answer: 'Yes. Pharmacy cleaning is one of our services, with its own scope for dispensary and retail areas.',
      },
      {
        question: 'Which nearby areas do you cover?',
        answer: 'North Adelaide, Blair Athol, Sefton Park and Walkerville are on the same inner-north run.',
      },
      {
        question: 'Do you work with clinics that bulk bill and run on tight margins?',
        answer: 'Yes. The walkthrough sets a scope sized to the rooms you use and the patient numbers you see, so you are not paying for a city specialist suite\'s schedule in a busy inner-north GP clinic.',
      },
    ],
  },

  glenelg: {
    healthcare: [
      'Glenelg\'s clinics are spread along Jetty Road, Brighton Road and Anzac Highway, from GP practices and dentists to physiotherapy and skin clinics. Ashford Hospital, a large private hospital, is further up Anzac Highway towards the city.',
      'Coastal clinics bring sand, salt and wet shoes through the door all year, so entry mats and hard floors need more attention than at inland practices. Salt air also leaves a film on glass and metal fittings near the entrance. Both are built into the scope rather than treated as extras.',
      'Beachside practices are often in mixed-use buildings with apartments above and cafes alongside. Where a building has shared corridors, lifts or bin rooms, the walkthrough marks which areas belong to the practice. Clinical waste stays inside your rooms until your waste contractor collects it, and general waste goes out to the bins your lease allows, so neighbours are not left with anything from the clinic.',
    ],
    access: 'Glenelg is at the end of Anzac Highway and the tram line from the city. Jetty Road is busy late into the evening, especially in summer, so we plan access through rear entrances or car parks where a practice has them, and agree the entry and alarm process on the walkthrough.',
    faqs: [
      {
        question: 'Do you allow for sand tracked in from the beach?',
        answer: 'Yes. Entries and waiting room floors get extra time in the scope, and entry mats are vacuumed and checked every visit.',
      },
      {
        question: 'Our clinic is on Jetty Road and the street is busy at night. Is that a problem?',
        answer: 'No. We use your rear entrance or car park where there is one and lock up behind us. The access plan is written into your scope.',
      },
      {
        question: 'Do you clean skin and cosmetic clinics?',
        answer: 'Yes. Treatment rooms are set in the yellow clinical zone on the walkthrough and cleaned with yellow-coded equipment that is used nowhere else.',
      },
      {
        question: 'Which nearby suburbs do you cover?',
        answer: 'Brighton, Somerton Park, Plympton and Morphettville are all on the same western beaches run.',
      },
    ],
  },

  marion: {
    healthcare: [
      'Marion\'s practices sit around Westfield Marion, along Sturt Road and Marion Road, and in Oaklands Park and Warradale. SA Health runs the GP Plus Health Care Centre Marion, and Flinders Medical Centre at Bedford Park is just to the south-east.',
      'The area has a large mix of GP clinics, dentists, physiotherapists and allied health practices serving families across the south-west. Many are in shopping centres or shopping strips, which brings centre rules on contractor hours, loading docks and waste, and in larger clinics a lot of rooms to keep consistent.',
      'A clinic in a shopping centre also has to keep its clinical rooms separate from the retail traffic outside the door. Entry and waiting areas are cleaned last, after consulting and treatment rooms, so the team never walks floor dirt from the mall back into a clinical zone. Doors, push plates and the reception counter facing the mall are disinfected every visit, because they are touched by the most people.',
    ],
    access: 'Clinics inside or beside a shopping centre often need contractors to sign in with centre security and use a set entry after trading hours. We follow those rules, agree them on the walkthrough and record them in your scope. Standalone clinics on Marion Road and Sturt Road usually have their own car park.',
    faqs: [
      {
        question: 'Do you clean clinics in or near the shopping centre?',
        answer: 'Yes. We follow the centre\'s contractor and after-hours rules and clean only the areas your lease covers.',
      },
      {
        question: 'We have many consulting rooms. How do you keep them consistent?',
        answer: 'Every room is listed on the checklist with its zone, and each one is photographed every visit, so you can see that none was missed.',
      },
      {
        question: 'Can you clean on weekends?',
        answer: 'Yes. Clinics with Saturday sessions can book a clean after the last weekend patient.',
      },
      {
        question: 'Which nearby areas do you cover?',
        answer: 'Oaklands Park, Warradale, Sturt and Bedford Park are on the same southern run as Marion.',
      },
      {
        question: 'Do you clean GP clinics and dental practices in the same building?',
        answer: 'Yes. Each practice gets its own scope, its own zones and its own records, even when they share a building, car park or entrance, so one tenant\'s cleaning never mixes with another\'s.',
      },
    ],
  },

  'bedford-park': {
    healthcare: [
      'Bedford Park is built around Flinders Medical Centre, one of Adelaide\'s major public teaching hospitals, and Flinders Private Hospital beside it on Flinders Drive. Flinders University\'s campus is next door.',
      'Specialist rooms, imaging, pathology and allied health clinics in the surrounding streets work closely with both hospitals, often with procedure rooms as well as consulting rooms. Those rooms sit in the yellow clinical zone with yellow-coded equipment that never leaves them, and the records are kept ready for accreditation.',
      'Clinics in a hospital precinct are often inspected more closely, with infection control audits from the hospital or from their own accreditation body. We keep the cleaning records in the same shape every visit: the rooms cleaned, the zone, the products used and the photos. That means you can hand an auditor the monthly report rather than gathering paperwork before a visit, and any room that was skipped, for example because it was in use, is noted with the reason.',
    ],
    access: 'Parking and access around the hospital and university precinct are busy through the day, so most cleans here run after hours. We agree the building entrance, security process and key or swipe arrangement on the walkthrough and keep them in your written scope.',
    faqs: [
      {
        question: 'Can you clean procedure rooms near the hospitals?',
        answer: 'Yes. Procedure and treatment rooms are set in the yellow clinical zone on the walkthrough and cleaned with yellow-coded equipment that is used nowhere else.',
      },
      {
        question: 'Do you clean imaging and pathology rooms?',
        answer: 'Yes. Radiology and pathology are both services we cover, each with its own scope for equipment areas and patient areas.',
      },
      {
        question: 'Will we get records for accreditation?',
        answer: 'Yes. Every clean is photo-documented, and you get a monthly compliance report for your accreditation file.',
      },
      {
        question: 'Which nearby areas do you cover?',
        answer: 'Marion, St Marys and Pasadena are on the same southern run as Bedford Park.',
      },
      {
        question: 'Do you work around hospital-linked sessions that run late?',
        answer: 'Yes. Cleans are booked after your last patient, and if a session runs over we wait or come back at the agreed backup time rather than cleaning around patients or staff still working.',
      },
    ],
  },

  modbury: {
    healthcare: [
      'Modbury is the north-east\'s main health hub. Modbury Hospital on Smart Road is an SA Health public hospital, and GP clinics, dentists, physiotherapists and specialist rooms are spread around it and around Westfield Tea Tree Plaza.',
      'Many practices here serve large family catchments from Tea Tree Gully and Golden Grove, with busy waiting rooms, children\'s areas and extended hours. That puts the focus of each clean on high-touch surfaces, bathrooms and play areas as well as the consulting and treatment rooms.',
      'North-eastern family practices often run vaccination clinics, child health checks and chronic disease clinics alongside general appointments. Those sessions can bring extra patients through the waiting room on particular days. Waiting room seating, door handles, counters and bathrooms are cleaned and disinfected every visit, and if your clinic has a known busy day, tell us on the walkthrough so the schedule can be set around it.',
    ],
    access: 'Modbury sits on North East Road, with the O-Bahn interchange at Tea Tree Plaza. Most clinics here have their own car parks, which makes after-hours access straightforward. We agree the entrance, alarm process and key arrangement on the walkthrough.',
    faqs: [
      {
        question: 'Do you service practices near Modbury Hospital?',
        answer: 'Yes. Clinics and specialist rooms across Modbury and the Tea Tree Gully area are on our north-eastern run.',
      },
      {
        question: 'Do you clean children\'s play areas in waiting rooms?',
        answer: 'Yes. Toys, play mats and low surfaces are cleaned and disinfected every visit and recorded on the photo checklist.',
      },
      {
        question: 'Can you clean after extended evening hours?',
        answer: 'Yes. Cleans are booked after your last patient, whatever time that is.',
      },
      {
        question: 'Which nearby areas do you cover?',
        answer: 'Tea Tree Gully, Golden Grove, St Agnes and Ridgehaven are on the same run as Modbury.',
      },
      {
        question: 'Do you clean physiotherapy and allied health clinics near Tea Tree Plaza?',
        answer: 'Yes. Treatment tables, rehab equipment, consulting rooms and waiting areas are each on the checklist, and each piece of equipment is cleaned with products suited to its surface.',
      },
    ],
  },

  salisbury: {
    healthcare: [
      'Salisbury\'s clinics sit around the town centre on John Street and Commercial Road and out through Parafield Gardens and Paralowie. The Lyell McEwin Hospital at Elizabeth Vale is the closest major public hospital.',
      'Practices here range from large multi-doctor GP clinics to dentists, physiotherapists and community health services. Larger clinics need a scope that covers every consulting room, treatment room and waiting area the same way each visit, with the same team who know the building.',
      'Bulk-billing clinics with many doctors often have rooms used by different practitioners across the day. Every consulting room gets the same clean regardless of who used it, and examination couches, trolleys and equipment surfaces are wiped with a hospital-grade disinfectant every visit. Paper rolls and hand hygiene stations are checked and noted on the checklist, so the morning team does not open to an empty dispenser.',
    ],
    access: 'Salisbury is served by Main North Road, Port Wakefield Road and the Salisbury train and bus interchange. Most clinics have their own car parks, and the access plan for each site is agreed on the walkthrough and written into your scope.',
    faqs: [
      {
        question: 'Do you clean large multi-doctor clinics?',
        answer: 'Yes. Larger clinics get a scope that covers every consulting room, treatment room and waiting area, with the same team each visit.',
      },
      {
        question: 'Do you clean community health services?',
        answer: 'Yes. Community health sites are scoped room by room on the walkthrough, the same as any clinic.',
      },
      {
        question: 'How do we know every room was done?',
        answer: 'Every room is on the checklist and photographed each visit, and you get a monthly compliance report.',
      },
      {
        question: 'Which areas around Salisbury do you cover?',
        answer: 'Mawson Lakes, Parafield Gardens, Elizabeth and Paralowie are on the same northern run.',
      },
      {
        question: 'Can you clean dental clinics in the Salisbury area?',
        answer: 'Yes. Dental surgeries sit in the yellow clinical zone with their own equipment, separate from reception, waiting areas and the staff kitchen, and every surgery is photographed after each clean.',
      },
    ],
  },

  'port-adelaide': {
    healthcare: [
      'Port Adelaide\'s clinics are spread around the historic town centre and along Commercial Road and St Vincent Street, with GP practices, dentists and allied health in both modern units and older shopfronts. The Queen Elizabeth Hospital at Woodville South is the nearest major public hospital.',
      'Older buildings around the Port bring high ceilings, original floors and small bathrooms, while newer clinics in West Lakes and Findon are purpose-built. The walkthrough records each floor and room so the right method is used for each, whatever the building\'s age.',
      'Western suburbs practices often include community and outreach services alongside general practice, with group rooms, interview rooms and shared kitchens. Each of those spaces is listed on the walkthrough with the right zone, and group rooms used for clinics one day and meetings the next get the clinical standard every visit so they are ready for either use. The scope says which rooms are cleaned on which days.',
    ],
    access: 'Port Adelaide is reached along Port Road and the Port River Expressway. Many town-centre clinics have street parking at the front and lane access behind. We agree the entrance, alarm process and keys on the walkthrough and keep them in your written scope.',
    faqs: [
      {
        question: 'Do you clean practices in older shopfronts around the Port?',
        answer: 'Yes. The walkthrough records each floor and room, and the scope sets the right method for older surfaces.',
      },
      {
        question: 'Do you clean dental clinics in the western suburbs?',
        answer: 'Yes. Dental surgeries are cleaned to their own zone with separate equipment from reception and waiting areas.',
      },
      {
        question: 'What does the free walkthrough cover?',
        answer: 'We assess every room against the RACGP colour-coded zones and give you a written gap report. There is no cost and no obligation.',
      },
      {
        question: 'Which nearby areas do you cover?',
        answer: 'Semaphore, West Lakes, Woodville and Findon are on the same western run.',
      },
      {
        question: 'Do you clean clinics at West Lakes and Findon too?',
        answer: 'Yes. Practices at West Lakes, Findon and Woodville are on the same western run as Port Adelaide, with the same zone system, checklists and monthly compliance report as every other site.',
      },
    ],
  },

  burnside: {
    healthcare: [
      'Burnside War Memorial Hospital, a community-owned private hospital in Toorak Gardens, sits at the centre of a busy eastern suburbs health area. Around it are specialist rooms, GP clinics, dentists, physiotherapists and psychology practices along Greenhill Road, Portrush Road and around Burnside Village.',
      'Specialist and procedure rooms that work with the hospital sit in the yellow clinical zone, with yellow-coded equipment that never leaves those rooms, and their own photos in the monthly report.',
      'Eastern suburbs specialist practices often have more than one practitioner sharing rooms across the week, with different equipment in the same space on different days. The checklist is set by room rather than by practitioner, so a procedure room is cleaned to its zone every visit whoever used it that day. Cleans run after the last patient, so a room used for a late list is still ready for the next morning without anyone staying back.',
    ],
    access: 'Many eastern suburbs practices are in converted homes on residential streets. That brings quiet-hours expectations from neighbours, limited parking and rooms that were never built as clinics. We plan cleans to keep noise low at night, park and enter where you nominate, and set the right method for each room on the walkthrough.',
    faqs: [
      {
        question: 'Our practice is in a converted house on a quiet street. Is night cleaning a problem?',
        answer: 'No. The team keeps noise low, parks where you tell us and uses quiet equipment after dark. If an early-morning clean suits your neighbours better, we can do that instead.',
      },
      {
        question: 'Do you clean specialist rooms that do procedures?',
        answer: 'Yes. Procedure and treatment rooms are set in the yellow clinical zone and cleaned with yellow-coded equipment that is used nowhere else.',
      },
      {
        question: 'Will we get records for our accreditation?',
        answer: 'Yes. Every clean is photo-documented, and you get a monthly compliance report to keep in your accreditation file.',
      },
      {
        question: 'Which nearby suburbs do you cover?',
        answer: 'Toorak Gardens, Tusmore, Glenside and Norwood are on the same eastern run.',
      },
    ],
  },

  'mawson-lakes': {
    healthcare: [
      'Mawson Lakes has newer purpose-built medical centres, dentists and allied health clinics around the town centre and the University of South Australia campus. The Lyell McEwin Hospital at Elizabeth Vale and Modbury Hospital are both within reach.',
      'Newer fit-outs here tend to have large areas of hard flooring, glass partitions and open waiting areas. They look clean easily but show marks quickly, so glass, stainless fittings and floors are each on the checklist and photographed every visit.',
      'Clinics near the university also see a younger, student-heavy patient mix and often run walk-in sessions. That means a lot of short visits and a lot of hands on door handles, counters and card readers. Those surfaces are disinfected every visit, and bathrooms get a full clean rather than a quick tidy, so the clinic opens each morning to the same standard it closed on.',
    ],
    access: 'Mawson Lakes is served by Main North Road, the Salisbury Highway and the Mawson Lakes train and bus interchange. Most clinics are in centres with shared car parks and after-hours entry rules, which we agree on the walkthrough and keep in your scope.',
    faqs: [
      {
        question: 'Do you clean newer purpose-built medical centres?',
        answer: 'Yes. Newer fit-outs are mapped room by room into RACGP zones just like older buildings.',
      },
      {
        question: 'Our clinic is inside a larger centre. Can you clean only our space?',
        answer: 'Yes. The scope covers only your rooms unless the centre asks us to quote for shared areas.',
      },
      {
        question: 'Do you supply your own products and equipment?',
        answer: 'Yes. We bring TGA-approved hospital-grade disinfectants and colour-coded equipment for each zone.',
      },
      {
        question: 'Which areas around Mawson Lakes do you cover?',
        answer: 'Salisbury, Parafield, Pooraka and Greenfields are on the same northern run.',
      },
      {
        question: 'Can you clean student health and walk-in clinics?',
        answer: 'Yes. Walk-in clinics with a lot of short visits get the same full clean of consulting rooms, bathrooms and high-touch surfaces every visit, and the photo checklist shows each one was done.',
      },
      {
        question: 'When would cleans happen at a centre with shared after-hours rules?',
        answer: 'We follow the centre\'s contractor hours and entry rules, agree a time with you and centre management on the walkthrough, and keep it in your written scope.',
      },
    ],
  },

  gawler: {
    healthcare: [
      'Gawler is the main service town for the northern fringe and the southern Barossa. Gawler Health Service in Gawler East is the local public hospital, and GP clinics, dentists and allied health practices are spread through the town centre on Murray Street and the newer estates around it.',
      'Practices here serve both the town and the farming districts around it, so waiting rooms see mud, dust and work boots as well as everyday foot traffic. Entries and floors get extra time in the scope.',
      'Country and fringe practices often do more procedures in-house than city clinics, because the nearest specialist may be some distance away. That means treatment rooms used for minor procedures, wound care and dressings, and those rooms sit in the yellow clinical zone with yellow-coded equipment that never leaves them. Sharps containers and clinical waste are checked against your waste contractor\'s collection days so nothing overflows between pickups.',
    ],
    access: 'Gawler is reached along the Northern Expressway and Main North Road. We service it on a fixed schedule, so the same team comes each visit and knows the building, and we agree the entrance, alarm process and keys on the walkthrough.',
    faqs: [
      {
        question: 'Do you travel to Gawler for regular cleans?',
        answer: 'Yes. Gawler is in our service area, and visits are set on a fixed schedule so the same team comes each time.',
      },
      {
        question: 'What if a clean has to move because of roads or weather?',
        answer: 'We tell you straight away and agree a new time with you, so your practice is never left uncleaned without notice.',
      },
      {
        question: 'Do you also cover the Barossa?',
        answer: 'Yes. Practices in the Barossa can be booked on the same northern run.',
      },
      {
        question: 'Which suburbs around Gawler do you cover?',
        answer: 'Evanston, Willaston, Hewett and Munno Para are on the same run.',
      },
      {
        question: 'Do you clean treatment rooms used for minor procedures?',
        answer: 'Yes. Treatment and procedure rooms sit in the yellow clinical zone with yellow-coded equipment that never leaves those rooms, and each one is photographed after every clean.',
      },
    ],
  },

  elizabeth: {
    healthcare: [
      'Elizabeth is home to the Lyell McEwin Hospital in Elizabeth Vale, one of the north\'s major public hospitals, and the SA Health GP Plus Health Care Centre Elizabeth. Around them are busy GP clinics, dentists, pathology and allied health practices serving a large northern catchment.',
      'Many clinics here see high patient numbers through the day, which puts the focus of each clean on waiting rooms, bathrooms and high-touch surfaces as well as the consulting rooms. Those are on the checklist and photographed every visit.',
      'Large northern clinics often have several waiting areas, a treatment room, a nurse\'s station and staff areas spread over one floor. The walkthrough maps every one of them, and the team works through them in the same order each visit. That order and the zone of each room are written into the scope, and the photos after each visit follow the same list, so you can check any room on any night.',
    ],
    access: 'Elizabeth is served by Main North Road and the Elizabeth train and bus interchange. Most clinics have their own car parks, and the entrance, alarm process and keys for each site are agreed on the walkthrough.',
    faqs: [
      {
        question: 'Do you service practices near the Lyell McEwin Hospital?',
        answer: 'Yes. Clinics and specialist rooms across Elizabeth and the surrounding suburbs are on our northern run.',
      },
      {
        question: 'Do you clean pathology collection rooms?',
        answer: 'Yes. Pathology is one of our services, with its own scope for collection rooms and waiting areas.',
      },
      {
        question: 'Will it be the same cleaners each time?',
        answer: 'Yes. The same dedicated team comes every visit, so they know your building and your rooms.',
      },
      {
        question: 'Which nearby areas do you cover?',
        answer: 'Elizabeth Vale, Smithfield, Davoren Park and Salisbury are on the same northern run.',
      },
      {
        question: 'Do you service GP clinics near Elizabeth City Centre?',
        answer: 'Yes. Clinics around the city centre and Elizabeth Vale are on our northern run, each with a written scope, the same team every visit and a monthly compliance report.',
      },
    ],
  },

  noarlunga: {
    healthcare: [
      'Noarlunga Centre is the southern suburbs\' main health hub. Noarlunga Hospital and the GP Plus Super Clinic Noarlunga are both on Alexander Kelly Drive, and GP clinics, dentists and allied health practices are spread through the town centre and the surrounding suburbs.',
      'Practices here serve a large family catchment across the south, with busy waiting rooms and children\'s areas. Toys, play mats and low surfaces get the same attention as the consulting rooms and are recorded on the photo checklist.',
      'Southern practices also run a lot of chronic disease, diabetes and mental health appointments, often with longer consults and more time in the waiting room. Waiting room seating, armrests and reading material are cleaned every visit, and consulting rooms get the same clean regardless of how they were used that day. Paper rolls, hand hygiene stations and soap dispensers are checked and noted so nothing runs out overnight.',
    ],
    access: 'Noarlunga Centre is served by the Southern Expressway, Main South Road and the Seaford train line. Most clinics have their own car parks, and the access plan for each site is agreed on the walkthrough and kept in your scope.',
    faqs: [
      {
        question: 'Do you service practices around Noarlunga Centre?',
        answer: 'Yes. Clinics across Noarlunga and the surrounding southern suburbs are on our southern run.',
      },
      {
        question: 'Do you clean children\'s play areas?',
        answer: 'Yes. Toys, play mats and low surfaces are cleaned and disinfected every visit.',
      },
      {
        question: 'Can you clean on weekends?',
        answer: 'Yes. Clinics with weekend sessions can book a clean after the last patient.',
      },
      {
        question: 'Which areas near Noarlunga do you cover?',
        answer: 'Christies Beach, Morphett Vale, Hackham and Port Noarlunga are on the same southern run.',
      },
      {
        question: 'Do you clean mental health and counselling rooms?',
        answer: 'Yes. Counselling and interview rooms are cleaned to the zone set on the walkthrough, quietly and after hours, so the rooms are ready and private for the next day.',
      },
      {
        question: 'Do you also cover Seaford and the coast?',
        answer: 'Yes. Seaford, Moana and Aldinga are on the same southern run as Noarlunga.',
      },
    ],
  },

  'seaford-aldinga': {
    healthcare: [
      'Seaford and Aldinga are fast-growing coastal suburbs with newer GP clinics, dentists and allied health practices around their shopping centres. SA Health runs the GP Plus Health Care Centre Aldinga, and Noarlunga Hospital is the nearest hospital to the north.',
      'Coastal clinics bring sand and wet shoes through the door all year, and newer fit-outs often have large areas of hard flooring. Entries and floors get extra time in the scope rather than being charged as extras.',
      'Newer southern clinics are often in buildings with other tenants, such as pharmacies, gyms or cafes, sharing a car park and sometimes a corridor or bathrooms. The walkthrough marks your rooms and any shared spaces clearly, and only your areas are cleaned and charged unless you ask us to include more. Clinical waste stays inside your rooms until your waste contractor collects it.',
    ],
    access: 'Seaford and Aldinga are reached along Main South Road and the Southern Expressway, and Seaford is the end of the train line from the city. We service them on a fixed schedule with the same team each visit, and agree the entrance, alarm process and keys on the walkthrough.',
    faqs: [
      {
        question: 'Do you travel as far south as Aldinga?',
        answer: 'Yes. Seaford and Aldinga are in our service area, on a fixed schedule with the same team each visit.',
      },
      {
        question: 'Do coastal clinics need anything different?',
        answer: 'Entries and floors get extra time for sand and wet shoes, and that is built into the scope.',
      },
      {
        question: 'Do you clean newer clinics in the new estates?',
        answer: 'Yes. New fit-outs are mapped room by room into RACGP zones on the walkthrough.',
      },
      {
        question: 'Which nearby areas do you cover?',
        answer: 'Moana, Port Willunga, Sellicks Beach and McLaren Vale are on the same southern run.',
      },
      {
        question: 'Do you clean clinics that share a building with a pharmacy or gym?',
        answer: 'Yes. Your rooms are scoped and cleaned on their own, and any shared areas are only included if you or the building owner ask us to quote for them.',
      },
    ],
  },

  'mclaren-vale': {
    healthcare: [
      'McLaren Vale\'s practices are mostly small GP clinics, dentists and allied health rooms in the township and nearby Willunga, serving the town and the farms and wineries around it. Noarlunga Hospital is the nearest major hospital to the north-west.',
      'Smaller practices need a scope sized to them, not a city contract cut down. The walkthrough sets out exactly which rooms are cleaned, how often and to which zone, so a two-room clinic pays for a two-room clinic. Some clinics here are in converted cottages with timber floors, and the walkthrough records each floor type so the right method is used for each.',
      'Wine region practices see visitors and seasonal workers as well as locals, and summer brings more traffic through waiting rooms. If your patient numbers change with the seasons, tell us on the walkthrough so the schedule suits the practice, and any change to it is agreed with you before it starts.',
    ],
    access: 'McLaren Vale is reached along Main South Road and the Victor Harbor Road. We service it on a fixed schedule with the same team each visit, and agree the entrance, alarm process and keys on the walkthrough.',
    faqs: [
      {
        question: 'Do you clean small practices outside the metro area?',
        answer: 'Yes. Smaller clinics in McLaren Vale and Willunga are in our service area, with a scope sized to the practice.',
      },
      {
        question: 'How often would a small clinic need cleaning?',
        answer: 'It depends on patient numbers and the rooms you use. The walkthrough sets a frequency that meets the RACGP standard for your practice.',
      },
      {
        question: 'What if a clean has to move because of roads or weather?',
        answer: 'We tell you straight away and agree a new time with you.',
      },
      {
        question: 'Which nearby areas do you cover?',
        answer: 'Willunga, McLaren Flat, Old Noarlunga and Aldinga are on the same southern run.',
      },
      {
        question: 'Will it be the same cleaners each time?',
        answer: 'Yes. The same dedicated team comes every visit, so they know your building, your rooms and how you like things left at the end of the clean.',
      },
    ],
  },

  'mount-barker': {
    healthcare: [
      'Mount Barker is the fastest-growing town in the Adelaide Hills and its main health centre. Mount Barker District Soldiers\' Memorial Hospital is the local public hospital, and new GP clinics, dentists, physiotherapists and specialist rooms have opened around the town centre and the new housing estates as the population has grown.',
      'Hills practices see more mud and leaf litter through the door in winter and dust in summer than city clinics, and many are newer fit-outs with a lot of hard flooring. Entry areas and floors get extra time in the scope rather than being charged as an extra.',
      'Fast-growing towns also see practices move, expand and fit out new rooms. When a new room or a new site opens, we can walk it before it is used and add it to the scope with its zone. That way the expanded practice is under the same standard and the same records from day one.',
    ],
    access: 'Mount Barker is reached along the South Eastern Freeway. We service it on a fixed schedule, so the same team comes each visit and knows the building. That matters more in the Hills, where a missed or late clean is harder to make up the next day, so we agree the entrance, alarm process and keys on the walkthrough and keep them in your scope.',
    faqs: [
      {
        question: 'Do you travel to Mount Barker for regular cleans?',
        answer: 'Yes. Mount Barker is in our service area, and visits are set on a fixed schedule with the same team each time.',
      },
      {
        question: 'Do you clean new medical centres in the new estates?',
        answer: 'Yes. Newer fit-outs are mapped room by room into RACGP zones on the walkthrough, the same as any other site.',
      },
      {
        question: 'Do you also cover Hahndorf and the rest of the Hills?',
        answer: 'Yes. Littlehampton, Nairne, Hahndorf and Strathalbyn are on the same Hills run.',
      },
      {
        question: 'What happens if weather or roads delay a Hills clean?',
        answer: 'We tell you straight away and agree a new time with you, so your practice is never left uncleaned without notice.',
      },
    ],
  },

  stirling: {
    healthcare: [
      'Stirling is the main health centre for the inner Adelaide Hills. Stirling District Hospital is the local hospital, and GP clinics, dentists and allied health practices sit along Mount Barker Road and around the village centre.',
      'Hills clinics deal with leaf litter and mud through autumn and winter, and many are in older buildings with timber floors and small rooms. The walkthrough sets the right method for each floor and room, and entries get extra time in the scope.',
      'Smaller Hills practices often have one or two consulting rooms, a treatment room and a shared bathroom, and some are part of a group with rooms in Mount Barker or the city. Where a group has more than one site in our service area, each site uses the same zone colours and checklists, so the practice manager sees the same standard at every location.',
    ],
    access: 'Stirling is just off the South Eastern Freeway on Mount Barker Road. We service it on a fixed schedule with the same team each visit, and agree the entrance, alarm process and keys on the walkthrough.',
    faqs: [
      {
        question: 'Do you travel to Stirling for regular cleans?',
        answer: 'Yes. Stirling is in our service area, on a fixed schedule with the same team each visit.',
      },
      {
        question: 'Our practice is in an older building with timber floors. Is that a problem?',
        answer: 'No. The walkthrough records each floor type, and the scope sets the right method so timber is never wet-mopped like clinical vinyl.',
      },
      {
        question: 'What happens if weather or roads delay a clean?',
        answer: 'We tell you straight away and agree a new time with you.',
      },
      {
        question: 'Which nearby areas do you cover?',
        answer: 'Aldgate, Bridgewater, Crafers and Hahndorf are on the same Hills run.',
      },
      {
        question: 'Do you clean practices that are part of a group with sites in Mount Barker or the city?',
        answer: 'Yes. Each site gets its own written scope, with the same zone colours and checklists at every location in our service area, so the group sees one standard.',
      },
    ],
  },

  'victor-harbor': {
    healthcare: [
      'Victor Harbor is the main service town on the south coast. South Coast District Hospital is the local public hospital, and GP clinics, dentists and allied health practices serve a large population across Victor Harbor, Encounter Bay and Port Elliot.',
      'Many south coast patients are older, so practices here see a lot of mobility aids, wheelchairs and walking frames through waiting rooms and bathrooms. Handrails, accessible bathrooms and seating are on the checklist and photographed every visit.',
      'Coastal and regional practices also face salt air on glass and metal fittings near the entrance, and sand tracked in from the beaches. Entry mats, glass doors and metal handles are on the checklist each visit. Because the trip is longer, each visit is planned to cover the full scope in one go.',
    ],
    access: 'Victor Harbor is reached along the Victor Harbor Road through Mount Compass. Visits are set on a fixed schedule agreed on the walkthrough, and if roads or weather move a clean we tell you straight away and agree a new time.',
    faqs: [
      {
        question: 'Do you travel to Victor Harbor for regular cleans?',
        answer: 'Yes. Victor Harbor is in our service area, with visits set on a fixed schedule.',
      },
      {
        question: 'Do you clean accessible bathrooms and handrails?',
        answer: 'Yes. Handrails, grab rails and accessible bathrooms are on the checklist and disinfected every visit.',
      },
      {
        question: 'Do regional practices get the same records as city ones?',
        answer: 'Yes. Every clean is photo-documented and you get the same monthly compliance report.',
      },
      {
        question: 'Which nearby areas do you cover?',
        answer: 'Goolwa, Port Elliot, Middleton and Encounter Bay can be booked on the same run.',
      },
      {
        question: 'Do you clean practices in Goolwa and Port Elliot?',
        answer: 'Yes. Practices in Goolwa, Port Elliot, Middleton and Encounter Bay can be booked on the same south coast run as Victor Harbor.',
      },
      {
        question: 'Will it be the same cleaners each time?',
        answer: 'Yes. The same dedicated team comes every visit, so they know your building, your rooms and your access steps.',
      },
    ],
  },

  'murray-bridge': {
    healthcare: [
      'Murray Bridge is the main regional centre for the Murraylands. Murray Bridge Soldiers\' Memorial Hospital is the local public hospital, and GP clinics, dentists and allied health practices around the town centre serve a wide rural catchment.',
      'Practices here see farm and work traffic through the door, with dust and mud on floors and seating. Entries, floors and waiting room seating get extra time in the scope.',
      'Regional clinics often combine general practice, visiting specialists and allied health in one building, with rooms used by different people on different days. The checklist is set by room rather than by practitioner, so each room is cleaned to its zone every visit. Sharps containers and clinical waste are checked against your waste contractor\'s collection days, which can be less frequent outside the city.',
    ],
    access: 'Murray Bridge is reached along the South Eastern Freeway. Visits are set on a fixed schedule agreed on the walkthrough, and if roads or weather move a clean we tell you straight away and agree a new time.',
    faqs: [
      {
        question: 'Do you travel to Murray Bridge for regular cleans?',
        answer: 'Yes. Murray Bridge is in our service area, with visits set on a fixed schedule.',
      },
      {
        question: 'Do regional practices get the same records as city ones?',
        answer: 'Yes. Every clean is photo-documented and you get the same monthly compliance report.',
      },
      {
        question: 'What does the free walkthrough cover?',
        answer: 'We assess every room against the RACGP colour-coded zones and give you a written gap report. There is no cost and no obligation.',
      },
      {
        question: 'Which nearby areas do you cover?',
        answer: 'Tailem Bend, Mannum, Callington and Strathalbyn can be booked on the same run.',
      },
      {
        question: 'Do you clean clinics with visiting specialists?',
        answer: 'Yes. Rooms used by visiting specialists are cleaned to their zone every visit, whoever used them that day, and each one is on the photo checklist.',
      },
      {
        question: 'Will it be the same cleaners each time?',
        answer: 'Yes. The same dedicated team comes every visit, so they know your building, your rooms and your access steps.',
      },
    ],
  },

  'barossa-valley': {
    healthcare: [
      'The Barossa\'s health services are spread across its towns. Angaston District Hospital and Tanunda War Memorial Hospital are both SA Health hospitals, and GP clinics, dentists and allied health practices sit in Nuriootpa, Tanunda and Angaston.',
      'Practices here serve the towns and the farming and wine districts around them, and vintage brings extra visitors and seasonal workers through waiting rooms each autumn. Tell us on the walkthrough if your patient numbers change with the seasons, so the schedule suits the practice.',
      'Barossa practices are often in older stone buildings in the main streets of Tanunda, Nuriootpa and Angaston, with timber floors and small rooms alongside newer extensions. The walkthrough records each floor type and room so the right method is used for each, and a heritage floor is never wet-mopped like clinical vinyl. Newer extensions with vinyl and tiles get the full clinical clean for their zone.',
    ],
    access: 'The Barossa is reached along the Northern Expressway and the Sturt Highway. Visits are set on a fixed schedule agreed on the walkthrough, and if roads or weather move a clean we tell you straight away and agree a new time.',
    faqs: [
      {
        question: 'Do you travel to the Barossa for regular cleans?',
        answer: 'Yes. Practices in Nuriootpa, Tanunda and Angaston are in our service area, with visits set on a fixed schedule.',
      },
      {
        question: 'Can the schedule change during vintage?',
        answer: 'Tell us on the walkthrough, and any change to the schedule is agreed with you before it starts.',
      },
      {
        question: 'Do you also cover Gawler and Lyndoch?',
        answer: 'Yes. Gawler and Lyndoch are on the same northern run as the Barossa.',
      },
      {
        question: 'Do regional practices get the same records as city ones?',
        answer: 'Yes. Every clean is photo-documented and you get the same monthly compliance report.',
      },
      {
        question: 'Do you clean practices in heritage buildings in the main streets?',
        answer: 'Yes. The walkthrough records each floor type and room, and the scope sets the right method for each, so older timber and stone are cleaned the right way.',
      },
    ],
  },
}

export function getLocationDetail(slug: string): LocationDetail | undefined {
  return locationDetails[slug]
}

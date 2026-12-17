import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Phone, HeartPulse } from 'lucide-react'
import { commercialVerticals } from '@/lib/commercialVerticals'
import HowItWorks from '@/components/commercial/HowItWorks'
import FaqList from '@/components/commercial/FaqList'
import EnquirySection from '@/components/contact/EnquirySection'
import { business, BUSINESS_ID } from '@/lib/business'
import AreasServed from '@/components/commercial/AreasServed'

const BASE = 'https://zenithfacilitymanagement.com.au'
const url = `${BASE}/commercial-cleaning`

const title = 'Commercial Cleaning Adelaide | Zenith Facility Management'
const description =
  'Commercial cleaning across Adelaide for offices, childcare, schools, gyms, retail, strata, warehouses and builders cleans. Same team every visit, photo-checked cleans, fixed monthly price.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
}

const differences = [
  {
    title: 'You can see every clean',
    detail:
      'A photo checklist after every visit shows what was done, room by room. Most commercial cleaners ask you to take their word for it.',
  },
  {
    title: 'One team that knows your site',
    detail:
      'The same people clean your premises every visit, led by a supervisor you can call directly, instead of whoever is rostered that night.',
  },
  {
    title: 'Medical-grade habits everywhere',
    detail:
      'Zenith started in medical clinics, where cross-contamination fails an accreditation. Colour-coded equipment and proper disinfection come with every site we clean.',
  },
  {
    title: 'A fixed price and a written scope',
    detail:
      'You know exactly what is cleaned, how often, and what it costs each month. If anything is missed, we fix it within 24 hours at no charge.',
  },
]

const everyVisit = [
  'Bins emptied and liners replaced, recycling taken to your bins',
  'Bathrooms cleaned and disinfected, consumables restocked from your supply',
  'Kitchens and break-out areas: benches, sinks and appliance fronts',
  'High-touch points: door handles, switches, rails, lift buttons and shared equipment',
  'Floors vacuumed and mopped, entry mats shaken out',
  'Glass entry doors and reception areas spot cleaned',
]

const periodic = [
  'Carpet steam cleaning',
  'Hard-floor scrubbing',
  'Internal glass and partitions',
  'High dusting, vents and skirting boards',
  'Detailed kitchen and appliance cleans',
  'Builders and fit-out cleans before you move in',
]

const choosingQuestions = [
  {
    q: 'Will I get a written scope?',
    why: 'Without one, nobody can say what was meant to be cleaned when something is missed. Ask for every room and task in writing, with how often each is done.',
  },
  {
    q: 'Will the same people clean my site?',
    why: 'Rotating crews are the most common reason standards slip. Ask who your regular team will be and who supervises them.',
  },
  {
    q: 'How will I know each clean happened?',
    why: 'Sign-in sheets prove someone arrived, not what they did. Ask whether you get a checklist or photos after each visit.',
  },
  {
    q: 'What happens when something is missed?',
    why: 'Ask how fast it gets fixed and whether you pay for the return visit.',
  },
  {
    q: 'Can I see your insurance certificate?',
    why: 'A cleaner working on your premises should hold public liability insurance and be able to send the certificate before they start.',
  },
  {
    q: 'What notice do I need to give?',
    why: 'Read the agreement before you sign so you know how to leave if the standard drops.',
  },
]

const costFactors = [
  'Floor area and the type of flooring',
  'The number of bathrooms, kitchens and change rooms',
  'How many cleans a week you need',
  'How busy the site is each day',
  'After-hours, early-morning or weekend timing',
  'Industry rules, such as childcare hygiene standards',
  'Periodic extras such as carpet steam cleaning or floor scrubbing',
]

const hubFaqs = [
  {
    q: 'How much does commercial cleaning cost in Adelaide?',
    a: 'Price depends on floor area, the number of bathrooms and kitchens, how many visits a week you need and whether cleans are after hours. We give a fixed monthly price after a free 30-minute walkthrough, so you are never billed by the hour.',
  },
  {
    q: 'What types of businesses do you clean?',
    a: 'Offices, childcare and early learning centres, schools and colleges, gyms and studios, retail stores and showrooms, strata common areas, warehouses and factories, and commercial builders cleans. We also specialise in medical and dental clinics.',
  },
  {
    q: 'Do you clean after hours?',
    a: 'Yes. Most commercial cleans happen after close or before opening so your staff and customers are never in the way.',
  },
  {
    q: 'Is there a lock-in contract?',
    a: 'You see the full written scope and price before you agree to anything. Contract terms are set out in the agreement, and we would rather keep clients with good work than with a lock-in.',
  },
  {
    q: 'Do you bring your own products and equipment?',
    a: 'Yes. All cleaning products and equipment are supplied. Consumables such as toilet paper and hand towels are usually supplied by you and restocked by us each visit.',
  },
  {
    q: 'How often should a commercial space be cleaned?',
    a: 'Most offices book two to five cleans a week. Childcare centres, gyms and busy retail stores usually need a clean every day they open. Strata common areas are often cleaned once or twice a week. We recommend a frequency after the walkthrough, based on how many people use the site.',
  },
  {
    q: 'What is the difference between commercial and house cleaning?',
    a: 'Commercial cleaning is done to a written scope on a fixed schedule, usually after hours, with work health and safety, insurance and industry rules to meet. House cleaning companies generally clean homes during the day. We only clean businesses and clinics.',
  },
  {
    q: 'What happens at the free walkthrough?',
    a: 'We spend about 30 minutes walking your site with you, noting floor types, bathrooms, kitchens, access and anything you are unhappy with now. Then we send a written scope and a fixed monthly price.',
  },
  {
    q: 'Which areas of Adelaide do you cover?',
    a: 'Metropolitan Adelaide and the Adelaide Hills, from the CBD out to the northern, southern, eastern and western suburbs. Call ' + business.phoneDisplay + ' if you are not sure we cover your site.',
  },
]

export default function CommercialCleaningHub() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Commercial Cleaning', item: url }],
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Commercial Cleaning Adelaide',
    serviceType: 'commercial cleaning',
    url,
    description,
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'City', name: 'Adelaide', containedInPlace: { '@type': 'State', name: 'South Australia' } },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Commercial cleaning services',
      itemListElement: commercialVerticals.map(v => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: v.name, url: `${url}/${v.slug}` },
      })),
    },
  }

  return (
    <div style={{ backgroundColor: '#F7F9FC' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* Hero */}
      <section className="pt-36 pb-20" style={{ backgroundColor: '#0D1F3C' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4" style={{ color: '#2A7FBC' }}>
            Adelaide Commercial Cleaning
          </p>
          <h1
            className="text-white text-4xl md:text-5xl lg:text-[56px] font-bold leading-[1.08] mb-5"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Commercial Cleaning in Adelaide, Checked After Every Clean
          </h1>
          <p className="text-white/55 text-lg max-w-2xl leading-relaxed mb-8">
            Commercial cleaners for offices, childcare centres, schools, gyms, shops, strata buildings, warehouses and
            new fit-outs. One dedicated team, a photo checklist after every visit, and a fixed monthly price.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#enquire"
              className="inline-flex items-center justify-center gap-2.5 text-white font-semibold px-7 py-3.5 rounded-lg text-base hover:opacity-90"
              style={{ backgroundColor: '#2A7FBC' }}
            >
              Get a free quote
              <ArrowRight size={17} />
            </a>
            <a
              href={`tel:${business.phone}`}
              className="inline-flex items-center justify-center gap-2.5 text-white font-semibold px-7 py-3.5 rounded-lg text-base"
              style={{ border: '1.5px solid rgba(255,255,255,0.2)' }}
            >
              <Phone size={16} />
              {business.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <h2
            className="text-2xl md:text-3xl font-bold mb-6"
            style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Commercial cleaners who prove the work was done
          </h2>
          <p className="text-base leading-relaxed mb-5" style={{ color: '#4A5568' }}>
            Most businesses that look for a new commercial cleaner are not looking because the price was wrong. They are
            looking because the standard slipped and nobody could prove what was or was not cleaned. Bins emptied but
            surfaces left, bathrooms rushed, a different face every fortnight.
          </p>
          <p className="text-base leading-relaxed mb-5" style={{ color: '#4A5568' }}>
            Zenith Facility Management began in Adelaide medical clinics, where cleaning has to be documented to pass
            accreditation. We run every commercial site the same way: a written scope agreed with you, the same team on
            every visit, colour-coded equipment so bathroom tools never touch a kitchen or desk, and a photo checklist
            sent after each clean.
          </p>
          <p className="text-base leading-relaxed" style={{ color: '#4A5568' }}>
            Choose your industry below to see exactly what we clean, how often, and what the rules in that industry
            expect. If you run an office, start with our page on{' '}
            <Link href="/commercial-cleaning/office-cleaning" className="font-semibold underline" style={{ color: '#2A7FBC' }}>
              office cleaning in Adelaide
            </Link>
            . Comparing providers? See how to compare{' '}
            <Link href="/cleaning-companies-adelaide" className="font-semibold underline" style={{ color: '#2A7FBC' }}>
              cleaning companies in Adelaide
            </Link>
            , or how we look after cleaning for{' '}
            <Link href="/facility-management-adelaide" className="font-semibold underline" style={{ color: '#2A7FBC' }}>
              facility managers in Adelaide
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Verticals grid */}
      <section className="py-20" style={{ backgroundColor: '#F7F9FC' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <h2
            className="text-2xl md:text-3xl font-bold mb-10"
            style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Commercial cleaning by industry
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {commercialVerticals.map(v => (
              <Link
                key={v.slug}
                href={`/commercial-cleaning/${v.slug}`}
                className="group rounded-xl p-6 transition-shadow hover:shadow-lg"
                style={{ backgroundColor: '#ffffff', border: '1px solid rgba(13,31,60,0.07)' }}
              >
                <h3 className="text-base font-bold mb-2" style={{ color: '#0D1F3C' }}>
                  {v.name}
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: '#6B7A8D' }}>
                  {v.subheadline}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: '#2A7FBC' }}>
                  See {v.shortName.toLowerCase()} cleaning
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
            <Link
              href="/services"
              className="group rounded-xl p-6 transition-shadow hover:shadow-lg"
              style={{ backgroundColor: '#0D1F3C', border: '1px solid rgba(13,31,60,0.07)' }}
            >
              <HeartPulse size={20} className="mb-3" style={{ color: '#2A7FBC' }} />
              <h3 className="text-base font-bold mb-2 text-white">Medical and Clinic Cleaning</h3>
              <p className="text-sm leading-relaxed mb-4 text-white/55">
                Our specialty. RACGP-aligned cleaning for GP practices, medical centres, dental, day surgery, specialist
                and allied health clinics.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: '#2A7FBC' }}>
                See medical cleaning
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Zenith */}
      <section className="py-20" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <h2
            className="text-2xl md:text-3xl font-bold mb-10"
            style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            What makes Zenith different
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {differences.map(d => (
              <div key={d.title} className="flex gap-4">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'rgba(31,122,92,0.12)' }}
                >
                  <Check size={14} style={{ color: '#1F7A5C' }} />
                </div>
                <div>
                  <h3 className="text-sm font-bold mb-1" style={{ color: '#0D1F3C' }}>
                    {d.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#6B7A8D' }}>
                    {d.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What a commercial clean includes */}
      <section className="py-20" style={{ backgroundColor: '#F7F9FC' }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <h2
            className="text-2xl md:text-3xl font-bold mb-3"
            style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            What a commercial clean includes
          </h2>
          <p className="text-base leading-relaxed mb-10 max-w-3xl" style={{ color: '#4A5568' }}>
            Every site gets its own written scope. Most start from these regular tasks, with periodic work added
            where it is needed.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: 'Every visit', items: everyVisit },
              { title: 'Periodic extras', items: periodic },
            ].map(group => (
              <div key={group.title} className="rounded-xl p-7" style={{ backgroundColor: '#ffffff', border: '1px solid rgba(13,31,60,0.07)' }}>
                <h3 className="text-sm font-bold uppercase tracking-wider mb-5" style={{ color: '#2A7FBC' }}>
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.items.map(item => (
                    <li key={item} className="flex gap-3 items-start text-sm leading-relaxed" style={{ color: '#0D1F3C' }}>
                      <Check size={15} className="shrink-0 mt-0.5" style={{ color: '#1F7A5C' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Choosing a cleaner */}
      <section className="py-20" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <h2
            className="text-2xl md:text-3xl font-bold mb-3"
            style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            How to choose a commercial cleaner in Adelaide
          </h2>
          <p className="text-base leading-relaxed mb-10 max-w-3xl" style={{ color: '#4A5568' }}>
            Ask any cleaner you are considering these six questions, us included. The answers tell you more than the
            price does.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {choosingQuestions.map(c => (
              <div key={c.q} className="rounded-xl p-6" style={{ backgroundColor: '#F7F9FC', border: '1px solid rgba(13,31,60,0.07)' }}>
                <h3 className="text-sm font-bold mb-2" style={{ color: '#0D1F3C' }}>
                  {c.q}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#6B7A8D' }}>
                  {c.why}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cost */}
      <section className="py-20" style={{ backgroundColor: '#F7F9FC' }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <h2
            className="text-2xl md:text-3xl font-bold mb-4"
            style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            What commercial cleaning costs in Adelaide
          </h2>
          <p className="text-base leading-relaxed mb-6" style={{ color: '#4A5568' }}>
            Commercial cleaning is best priced as a fixed monthly amount, so you are not paying for slow work by the
            hour. These are the things that set the price for your site:
          </p>
          <ul className="space-y-3 mb-6">
            {costFactors.map(f => (
              <li key={f} className="flex gap-3 items-start text-sm leading-relaxed" style={{ color: '#0D1F3C' }}>
                <Check size={15} className="shrink-0 mt-0.5" style={{ color: '#1F7A5C' }} />
                {f}
              </li>
            ))}
          </ul>
          <p className="text-base leading-relaxed mb-8" style={{ color: '#4A5568' }}>
            We walk your site for free and send one fixed monthly price with a written scope, so you can compare us
            like for like with your current cleaner. For typical Adelaide price ranges, read our{' '}
            <Link href="/guides/commercial-cleaning-cost-adelaide" className="font-semibold underline" style={{ color: '#2A7FBC' }}>
              guide to commercial cleaning costs in Adelaide
            </Link>
            .{' '}
            Moving into a new fit-out? Use our{' '}
            <Link href="/guides/builders-clean-checklist" className="font-semibold underline" style={{ color: '#2A7FBC' }}>
              builders clean checklist
            </Link>
            .
          </p>
          <a
            href="#enquire"
            className="inline-flex items-center gap-2 text-white font-semibold px-6 py-3 rounded-lg text-sm"
            style={{ backgroundColor: '#2A7FBC' }}
          >
            Book a free walkthrough
            <ArrowRight size={15} />
          </a>
        </div>
      </section>

      <HowItWorks />
      <FaqList heading="Commercial cleaning in Adelaide: common questions" faqs={hubFaqs} />
      <EnquirySection
        heading="Get a commercial cleaning quote"
        intro="Tell us about your site and we will book a free walkthrough, then send a written scope and a fixed price."
        source="commercial-cleaning-hub"
      />
      <AreasServed label="Commercial cleaning" />
    </div>
  )
}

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

const title = 'Commercial Cleaning Adelaide | Commercial Cleaners for Every Industry'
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
            expect.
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

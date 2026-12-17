import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Phone } from 'lucide-react'
import HowItWorks from '@/components/commercial/HowItWorks'
import FaqList from '@/components/commercial/FaqList'
import EnquirySection from '@/components/contact/EnquirySection'
import AreasServed from '@/components/commercial/AreasServed'
import { business, BUSINESS_ID } from '@/lib/business'

const BASE = 'https://zenithfacilitymanagement.com.au'
const url = `${BASE}/facility-management-adelaide`

const title = 'Facility Management Adelaide: Cleaning Services | Zenith'
const description =
  'Zenith Facility Management looks after the cleaning side of facility management in Adelaide: a written scope, the same team, photo reports and maintenance issues flagged.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
}

const h2 = { color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }
const body = { color: '#4A5568' }
const link = { color: '#2A7FBC' }

const weManage = [
  {
    title: 'Regular cleaning to a written scope',
    detail: 'Every room and task listed, with how often each is done, agreed with you before we start.',
  },
  {
    title: 'Periodic cleaning on a calendar',
    detail: 'Carpet steam cleaning, hard-floor scrubbing, high dusting and internal glass planned through the year, so they are not forgotten.',
  },
  {
    title: 'Consumables restocked',
    detail: 'Toilet paper, hand towels and soap restocked each visit from your supply, so bathrooms do not run out between deliveries.',
  },
  {
    title: 'A report after every visit',
    detail: 'A photo checklist shows what was cleaned, and anything we notice on site, such as a leak, a damaged tile or a broken fitting, is flagged for you.',
  },
  {
    title: 'One contact for the whole site',
    detail: 'The same team cleans every visit, led by a supervisor you can call, so you are not chasing a different person each week.',
  },
  {
    title: 'Compliance records kept',
    detail: 'For medical, childcare and other regulated sites, the cleaning records your auditors ask for are kept and ready to show.',
  },
]

const faqs = [
  {
    q: 'Is Zenith a full facility management company?',
    a: 'We manage the cleaning side of your facility: regular and periodic cleaning, consumables and reporting. We do not carry out trades such as electrical, plumbing or air conditioning work, but we flag maintenance issues we find during each clean so you can send the right trade.',
  },
  {
    q: 'What kinds of facilities do you look after?',
    a: 'Medical and dental clinics, offices, childcare centres, schools, gyms, shops and showrooms, strata common areas, warehouses and factories.',
  },
  {
    q: 'How do you price it?',
    a: 'We walk your site with you for free, agree a written scope and send one fixed monthly price, with any periodic work listed separately.',
  },
  {
    q: 'Do you clean homes?',
    a: 'No. We only look after commercial and medical facilities.',
  },
  {
    q: 'Which areas of Adelaide do you cover?',
    a: 'Metropolitan Adelaide and the Adelaide Hills. Call ' + business.phoneDisplay + ' if you are not sure we cover your site.',
  },
]

export default function FacilityManagementAdelaide() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Facility Management Adelaide', item: url }],
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Facility cleaning management in Adelaide',
    serviceType: 'commercial cleaning',
    url,
    description,
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'City', name: 'Adelaide', containedInPlace: { '@type': 'State', name: 'South Australia' } },
  }

  return (
    <div style={{ backgroundColor: '#F7F9FC' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* Hero */}
      <section className="pt-36 pb-20" style={{ backgroundColor: '#0D1F3C' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4" style={{ color: '#2A7FBC' }}>
            Adelaide Facility Management
          </p>
          <h1
            className="text-white text-4xl md:text-5xl lg:text-[56px] font-bold leading-[1.08] mb-5"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Facility Management in Adelaide, Starting With the Cleaning
          </h1>
          <p className="text-white/55 text-lg max-w-2xl leading-relaxed mb-8">
            Zenith Facility Management looks after the cleaning of Adelaide clinics, offices, schools, gyms, shops,
            strata buildings and warehouses. One team, one written scope, one fixed monthly price, and a report after
            every visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#enquire"
              className="inline-flex items-center justify-center gap-2.5 text-white font-semibold px-7 py-3.5 rounded-lg text-base hover:opacity-90"
              style={{ backgroundColor: '#2A7FBC' }}
            >
              Book a free walkthrough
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
          <h2 className="text-2xl md:text-3xl font-bold mb-6" style={h2}>
            The part of facility management people notice first
          </h2>
          <p className="text-base leading-relaxed mb-5" style={body}>
            Staff, patients and customers judge a building by how clean it is long before they think about its air
            conditioning or its lifts. Yet cleaning is often the part of facility management with the least oversight:
            a contractor arrives after hours, and nobody can say what was done until something is missed.
          </p>
          <p className="text-base leading-relaxed mb-5" style={body}>
            Zenith manages cleaning the way a facility manager would want it run. Every site has a written scope, a
            calendar for periodic work, the same team on every visit and a photo report after each clean. If our
            cleaners notice a leak, a damaged floor or a broken fitting, it goes in the report so you can send the
            right trade.
          </p>
          <p className="text-base leading-relaxed" style={body}>
            We do not carry out trades such as electrical or plumbing work. We look after the cleaning so you have one
            less contractor to chase. See our page on{' '}
            <Link href="/commercial-cleaning" className="font-semibold underline" style={link}>
              commercial cleaning in Adelaide
            </Link>{' '}
            for the industries we work in.
          </p>
        </div>
      </section>

      {/* What we manage */}
      <section className="py-20" style={{ backgroundColor: '#F7F9FC' }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-10" style={h2}>
            What we manage for you
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {weManage.map(d => (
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

      {/* Who it's for */}
      <section className="py-20" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-6" style={h2}>
            Facilities we look after
          </h2>
          <ul className="space-y-3">
            {[
              { href: '/services', label: 'Medical and dental clinics, day surgeries and aged care' },
              { href: '/commercial-cleaning/office-cleaning', label: 'Offices' },
              { href: '/commercial-cleaning/childcare-cleaning', label: 'Childcare and early learning centres' },
              { href: '/commercial-cleaning/school-cleaning', label: 'Schools and colleges' },
              { href: '/commercial-cleaning/strata-cleaning', label: 'Strata buildings and common areas' },
              { href: '/commercial-cleaning/warehouse-cleaning', label: 'Warehouses and factories' },
              { href: '/commercial-cleaning/retail-cleaning', label: 'Shops and showrooms' },
              { href: '/commercial-cleaning/gym-cleaning', label: 'Gyms and studios' },
            ].map(i => (
              <li key={i.href} className="flex gap-3 items-start text-sm leading-relaxed">
                <ArrowRight size={15} className="shrink-0 mt-0.5" style={link} />
                <Link href={i.href} className="font-semibold underline" style={link}>
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorks />
      <FaqList heading="Facility management in Adelaide: common questions" faqs={faqs} />
      <EnquirySection
        heading="Talk to us about your facility"
        intro="Tell us about your site and we will book a free walkthrough, then send a written scope and a fixed monthly price."
        source="facility-management-adelaide"
      />
      <AreasServed label="Facility cleaning" />
    </div>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Phone, HeartPulse, Home } from 'lucide-react'
import { commercialVerticals } from '@/lib/commercialVerticals'
import HowItWorks from '@/components/commercial/HowItWorks'
import FaqList from '@/components/commercial/FaqList'
import EnquirySection from '@/components/contact/EnquirySection'
import AreasServed from '@/components/commercial/AreasServed'
import { business, BUSINESS_ID } from '@/lib/business'

const BASE = 'https://zenithfacilitymanagement.com.au'
const url = `${BASE}/cleaning-companies-adelaide`

const title = 'Cleaning Companies Adelaide: Commercial & Medical | Zenith'
const description =
  'Comparing cleaning companies in Adelaide? Zenith cleans offices, medical clinics, childcare, schools, gyms, shops, strata and warehouses. Businesses only, no homes.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
}

const h2 = { color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }
const body = { color: '#4A5568' }
const link = { color: '#2A7FBC' }

const compare = [
  {
    q: 'Do they clean businesses or homes?',
    why: 'Many Adelaide cleaning companies mainly clean houses and take the odd office on the side. A commercial site needs after-hours work, a written scope and the insurance to match.',
  },
  {
    q: 'What exactly is cleaned each visit?',
    why: 'Ask for every room and task in writing, with how often each is done. Without it, nobody can say what was missed.',
  },
  {
    q: 'Who turns up?',
    why: 'Ask whether the same people clean your site every time and who supervises them. A different face each fortnight is where standards slip.',
  },
  {
    q: 'How do you know the clean happened?',
    why: 'A sign-in sheet shows someone arrived, not what they did. Ask whether you get a checklist or photos after each clean.',
  },
  {
    q: 'What happens when something is missed?',
    why: 'Ask how quickly they come back to fix it and whether you pay for the return visit.',
  },
  {
    q: 'Is the price fixed?',
    why: 'An hourly rate means you pay for slow work. A fixed monthly price for a written scope is easier to check and to compare.',
  },
]

const faqs = [
  {
    q: 'Do you clean houses or units?',
    a: 'No. Zenith only cleans businesses and clinics. We do not clean houses, units or rental homes, including end-of-lease cleans, so a residential cleaning company will suit you better.',
  },
  {
    q: 'What kinds of businesses do you clean?',
    a: 'Medical and dental clinics, offices, childcare and early learning centres, schools, gyms and studios, shops and showrooms, strata common areas, warehouses and factories, and commercial builders cleans.',
  },
  {
    q: 'How do you price a clean?',
    a: 'We walk your site with you for free, agree a written scope and send one fixed monthly price. You are never billed by the hour.',
  },
  {
    q: 'Do you clean after hours?',
    a: 'Yes. Most commercial cleans happen after close or before opening, so we are never in the way of your staff or customers.',
  },
  {
    q: 'What if something is missed?',
    a: 'Tell us and we fix it within 24 hours at no charge.',
  },
  {
    q: 'Which areas of Adelaide do you cover?',
    a: 'Metropolitan Adelaide and the Adelaide Hills, from the CBD out to the northern, southern, eastern and western suburbs. Call ' + business.phoneDisplay + ' if you are not sure we cover your site.',
  },
]

export default function CleaningCompaniesAdelaide() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Cleaning Company Adelaide', item: url }],
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Commercial and medical cleaning company in Adelaide',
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
            Adelaide Cleaning Company
          </p>
          <h1
            className="text-white text-4xl md:text-5xl lg:text-[56px] font-bold leading-[1.08] mb-5"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            The Adelaide Cleaning Company for Businesses and Clinics
          </h1>
          <p className="text-white/55 text-lg max-w-2xl leading-relaxed mb-8">
            Zenith cleans medical clinics, offices, childcare centres, schools, gyms, shops, strata buildings and
            warehouses across Adelaide. One dedicated team, a photo checklist after every visit, and a fixed monthly
            price.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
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
          <p
            className="inline-flex items-start gap-3 text-sm rounded-lg px-4 py-3 max-w-2xl"
            style={{ color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
          >
            <Home size={16} className="shrink-0 mt-0.5" style={{ color: '#2A7FBC' }} />
            <span>
              <strong>Commercial and medical only.</strong> We don&apos;t clean houses, units or rental homes,
              including end-of-lease cleans.
            </span>
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-6" style={h2}>
            Why businesses change cleaning companies
          </h2>
          <p className="text-base leading-relaxed mb-5" style={body}>
            Most businesses that start looking at other cleaning companies are not unhappy with the price. They are
            unhappy because the standard slipped and nobody could show what was or was not cleaned. Bins emptied but
            desks left, bathrooms rushed, a different cleaner every few weeks.
          </p>
          <p className="text-base leading-relaxed mb-5" style={body}>
            Our founder ran a carpet cleaning business for 20 years before starting Zenith, and kept seeing the same
            gap in commercial cleaning: quality, consistency and reliability. Zenith began in Adelaide medical clinics,
            where cleaning has to be documented to pass accreditation, and we run every site the same way. You get a
            written scope agreed with you, the same team on every visit, colour-coded equipment so bathroom tools never
            touch a kitchen or desk, and a photo checklist after each clean.
          </p>
          <p className="text-base leading-relaxed" style={body}>
            Choose your type of site below to see what we clean and how often. For the full picture, see our page on{' '}
            <Link href="/commercial-cleaning" className="font-semibold underline" style={link}>
              commercial cleaning in Adelaide
            </Link>
            .
          </p>
        </div>
      </section>

      {/* What we clean */}
      <section className="py-20" style={{ backgroundColor: '#F7F9FC' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-10" style={h2}>
            The sites we clean
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold" style={link}>
                See medical cleaning
                <ArrowRight size={14} />
              </span>
            </Link>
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
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold" style={link}>
                  See {v.shortName.toLowerCase()} cleaning
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Comparing cleaning companies */}
      <section className="py-20" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-3" style={h2}>
            How to compare cleaning companies in Adelaide
          </h2>
          <p className="text-base leading-relaxed mb-10 max-w-3xl" style={body}>
            Put these six questions to every cleaning company on your list, us included. The answers tell you more
            than the price does.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {compare.map(c => (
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

      {/* Our answers */}
      <section className="py-20" style={{ backgroundColor: '#F7F9FC' }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-6" style={h2}>
            How Zenith answers them
          </h2>
          <ul className="space-y-3 mb-8">
            {[
              'Businesses and clinics only, cleaned after hours or before you open',
              'A written scope listing every room and task, agreed before we start',
              'The same team on every visit, with a supervisor you can call',
              'A photo checklist sent after every clean',
              'Anything missed fixed within 24 hours at no charge',
              'One fixed monthly price after a free walkthrough',
            ].map(item => (
              <li key={item} className="flex gap-3 items-start text-sm leading-relaxed" style={{ color: '#0D1F3C' }}>
                <Check size={15} className="shrink-0 mt-0.5" style={{ color: '#1F7A5C' }} />
                {item}
              </li>
            ))}
          </ul>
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
      <FaqList heading="Choosing a cleaning company in Adelaide: common questions" faqs={faqs} />
      <EnquirySection
        heading="Get a quote for your business"
        intro="Commercial and medical sites only. Tell us about your site and we will book a free walkthrough, then send a written scope and a fixed price."
        source="cleaning-companies-adelaide"
      />
      <AreasServed label="Commercial cleaning" />
    </div>
  )
}

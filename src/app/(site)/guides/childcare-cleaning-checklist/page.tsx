import type { Metadata } from 'next'
import Link from 'next/link'
import { ArticleShell, h2Style } from '@/components/guides/ArticleShell'
import { getGuideBySlug } from '@/lib/guides'

const guide = getGuideBySlug('childcare-cleaning-checklist')!

export const metadata: Metadata = {
  title: { absolute: 'Childcare Cleaning Checklist | Zenith Facility Management' },
  description:
    'A room-by-room cleaning checklist for Adelaide childcare centres, based on the National Quality Standard and the NHMRC Staying Healthy guidelines.',
  alternates: { canonical: `https://zenithfacilitymanagement.com.au/guides/${guide.slug}` },
  openGraph: { title: guide.title, description: guide.description, type: 'article' },
}

const strong = { color: '#0D1F3C' }
const link = { color: '#2A7FBC', fontWeight: 600 }

export default function Page() {
  return (
    <ArticleShell guide={guide}>
      <p className="text-lg leading-relaxed" style={{ color: '#374151' }}>
        In a childcare centre, cleaning is part of infection control, and assessors look at it that way. This checklist
        sets out what the rules expect, room by room, so a director can check their own routine or brief a cleaner.
        For how we clean early learning centres, see our page on{' '}
        <Link href="/commercial-cleaning/childcare-cleaning" style={link}>
          childcare centre cleaning in Adelaide
        </Link>
        .
      </p>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        What the rules say
      </h2>

      <ul className="list-disc pl-6 space-y-3">
        <li>
          <strong style={strong}>National Quality Standard, Element 3.1.2 (Upkeep):</strong> &ldquo;Premises,
          furniture and equipment are safe, clean and well maintained.&rdquo; ACECQA says assessors may look for
          regular cleaning of the areas children use, and cleaning products and procedures that follow the
          manufacturer&apos;s and recognised safety authorities&apos; advice.
        </li>
        <li>
          <strong style={strong}>Regulation 103</strong> of the Education and Care Services National Regulations
          requires premises, furniture and equipment to be safe, clean and in good repair.
        </li>
        <li>
          <strong style={strong}>National Quality Standard, Quality Area 2 (Children&apos;s health and safety):</strong>{' '}
          expects hygiene practices that limit the spread of illness.
        </li>
        <li>
          <strong style={strong}>The NHMRC&apos;s Staying healthy guidelines</strong> set out how early childhood
          services should clean, which products to use and how often. Most of the checklist below comes from them.
        </li>
      </ul>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        Clean first, then disinfect
      </h2>

      <p>
        Staying healthy is clear that detergent and warm water does most of the work: it removes germs from a surface.
        Disinfectant destroys germs, but only on a surface that has already been cleaned and dried, so cleaning always
        comes first. Routine cleaning of hard surfaces is detergent and warm water, then rinsing and drying.
        Disinfectant is kept for surfaces with body fluids on them. The guidelines also say not to use domestic
        products such as vinegar or bicarbonate of soda, to make up detergent solution fresh each day, and never to put
        bleach in a spray bottle.
      </p>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        Room-by-room checklist
      </h2>

      <h3 className="text-lg font-bold" style={strong}>
        Every day
      </h3>
      <ul className="list-disc pl-6 space-y-3">
        <li>Clean surfaces that are often touched, such as door handles, light switches, tables and benches, and again whenever they are visibly dirty.</li>
        <li>Clean toilets, hand basins and bathroom floors at least once a day, and more often if they are dirty.</li>
        <li>Clean kitchen and food preparation areas at least once a day.</li>
        <li>Vacuum carpets and mats.</li>
        <li>Wash toys at the end of the day in warm water and detergent, starting with toys used by the youngest children.</li>
        <li>Wash sheets and towels, which are generally changed daily.</li>
      </ul>

      <h3 className="text-lg font-bold" style={strong}>
        After every nappy change
      </h3>
      <ul className="list-disc pl-6 space-y-3">
        <li>Wash the change surface with detergent and warm water, and again at the end of the day.</li>
        <li>Disinfect the surface after cleaning if any body fluid is on it.</li>
        <li>Swap between two change mats during the day so each one can be cleaned and dried.</li>
      </ul>

      <h3 className="text-lg font-bold" style={strong}>
        Straight away
      </h3>
      <ul className="list-disc pl-6 space-y-3">
        <li>Clean up spills of body fluids: put on disposable gloves, wipe up the spill and bag the waste, wash the surface with detergent and warm water, then disinfect it and let it dry.</li>
        <li>Put any toy a child has mouthed, sneezed on or used while sick into a &ldquo;toys to wash&rdquo; box.</li>
      </ul>

      <h3 className="text-lg font-bold" style={strong}>
        Every six months
      </h3>
      <ul className="list-disc pl-6 space-y-3">
        <li>Steam clean carpets and mats.</li>
        <li>Wash curtains, and sooner if they are visibly dirty.</li>
      </ul>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        What to ask your cleaner
      </h2>

      <ul className="list-disc pl-6 space-y-3">
        <li>Do you use separate, colour-coded cloths and mops for bathrooms, nappy change areas, kitchens and play rooms?</li>
        <li>Which detergent and disinfectant will you use, and can you give us the Safety Data Sheets?</li>
        <li>Where will chemicals be kept, so children can never reach them?</li>
        <li>Does everyone you send hold a current Working with Children Check?</li>
        <li>How will we know each clean was done, for example by checklists or photos we can show an assessor?</li>
        <li>Can you add an extra disinfection clean at short notice during an outbreak?</li>
      </ul>

      <p>
        Daily toy washing and the clean-up after each nappy change usually fall to educators during the day, while a
        cleaner handles the after-hours clean of floors, bathrooms, kitchens and surfaces. Agree in writing who does
        what, so nothing is missed between the two. Our{' '}
        <Link href="/commercial-cleaning/childcare-cleaning" style={link}>
          childcare centre cleaning
        </Link>{' '}
        scope is built around that split.
      </p>

      <p className="text-sm" style={{ color: '#6B7A8D' }}>
        Sources: ACECQA, National Quality Standard Element 3.1.2 (Upkeep); Education and Care Services National
        Regulations, regulation 103; NHMRC, Staying healthy: Preventing infectious diseases in early childhood
        education and care services, chapter on a healthy environment. Check the current versions for your service.
      </p>
    </ArticleShell>
  )
}

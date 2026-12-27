import type { Metadata } from 'next'
import Link from 'next/link'
import { ArticleShell, h2Style } from '@/components/guides/ArticleShell'
import { getGuideBySlug } from '@/lib/guides'

const guide = getGuideBySlug('commercial-cleaning-cost-adelaide')!

export const metadata: Metadata = {
  title: { absolute: 'Commercial Cleaning Rates Adelaide 2026: Hourly and Monthly Prices' },
  description:
    'Commercial and office cleaning rates in Adelaide for 2026: typical hourly rates, prices per square metre and monthly costs, what moves the price, and how to compare quotes.',
  alternates: { canonical: `https://zenithfacilitymanagement.com.au/guides/${guide.slug}` },
  openGraph: { title: guide.title, description: guide.description, type: 'article' },
}

const strong = { color: '#0D1F3C' }
const link = { color: '#2A7FBC', fontWeight: 600 }

export default function Page() {
  return (
    <ArticleShell guide={guide}>
      <p className="text-lg leading-relaxed" style={{ color: '#374151' }}>
        Most cleaning companies only give a price after a site visit, so it is hard to know what is normal before you
        start collecting quotes. This guide gives you the typical Adelaide ranges, explains what moves a quote up or
        down, and shows how to compare two quotes fairly. If you want a price for your own site, our{' '}
        <Link href="/commercial-cleaning/office-cleaning" style={link}>
          office cleaning in Adelaide
        </Link>{' '}
        page explains how we scope and price a regular clean.
      </p>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        Commercial cleaning rates in Adelaide in 2026: per hour and per square metre
      </h2>

      <p>
        The figures below come from the independent price guide whatsthedamage.com.au, which says it last reviewed its
        Adelaide commercial cleaning prices in December 2026. They include GST and show a low, typical and high
        price.
      </p>

      <ul className="list-disc pl-6 space-y-3">
        <li>
          <strong style={strong}>By the hour:</strong> contract office cleaning runs from about $37 to $56 an hour,
          with $40 typical. Medical and other specialised cleaning runs from about $49 to $68 an hour.
        </li>
        <li>
          <strong style={strong}>By the square metre:</strong> a regular office contract with three to five cleans a
          week runs from about $2.20 to $5.16 per square metre a month, with $3.41 typical.
        </li>
      </ul>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        Office cleaning cost in Adelaide
      </h2>

      <p>
        Most office cleaning in Adelaide is priced as a monthly amount. The same guide gives these typical figures for
        offices, depending on size and how often they are cleaned:
      </p>

      <ul className="list-disc pl-6 space-y-3">
        <li>
          <strong style={strong}>Small office, once a week:</strong> an office under 100 square metres typically costs
          around $345 a month, within a range of $215 to $520.
        </li>
        <li>
          <strong style={strong}>Medium office, cleaned daily:</strong> an office of 100 to 500 square metres
          typically costs around $1,350 a month, within a range of $680 to $2,150.
        </li>
      </ul>

      <p>
        As a worked example, the same guide prices a 450 square metre CBD office floor cleaned five evenings a week at
        about $1,535 a month. Your own number depends on the things below, which is why a walkthrough matters more
        than any average.
      </p>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        What moves the price
      </h2>

      <ol className="list-decimal pl-6 space-y-3">
        <li>
          <strong style={strong}>Floor area and flooring.</strong> Larger sites cost more in total but less per square
          metre. Carpet needs vacuuming and periodic steam cleaning, while hard floors need mopping and occasional
          stripping and sealing.
        </li>
        <li>
          <strong style={strong}>How many cleans a week.</strong> More visits cost more in total, but each visit is
          quicker because less mess builds up between them.
        </li>
        <li>
          <strong style={strong}>Bathrooms, kitchens and change rooms.</strong> Wet areas take the most time per
          square metre, so a site with many of them costs more than an open-plan office of the same size.
        </li>
        <li>
          <strong style={strong}>When the work happens.</strong> Cleaners are paid under the Cleaning Services Award,
          which sets penalty rates for early morning, evening and weekend shifts. An honest quote passes that through
          openly.
        </li>
        <li>
          <strong style={strong}>Access and building type.</strong> Older buildings with stairs and narrow corridors
          take longer than a modern single-level fit-out, and sites with security sign-in add time to every visit.
        </li>
        <li>
          <strong style={strong}>Extras.</strong> Window cleaning, carpet steam cleaning, hard floor stripping and
          sanitary bin services are usually priced separately from the regular clean.
        </li>
      </ol>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        Hourly rate or fixed monthly price
      </h2>

      <p>
        An hourly rate looks simple, but it means you pay for slow work and it is hard to check how many hours were
        actually worked. A fixed monthly price for a written scope puts the risk on the cleaner: they agree what will
        be done each visit, and the price stays the same whether the work takes them two hours or three. For regular
        cleaning, a fixed monthly price with a written scope is usually the easier one to manage and compare.
      </p>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        Why healthcare-grade cleaning costs more
      </h2>

      <p>
        A healthcare-grade clean usually sits at the top of the ranges above, closer to the medical and specialised
        rates than to a basic office clean. The extra cost is in the time and the checks, not the products:
      </p>

      <ul className="list-disc pl-6 space-y-3">
        <li>
          <strong style={strong}>Colour-coded equipment.</strong> Separate cloths, mops and buckets for bathrooms,
          kitchens and work areas, so nothing moves from a toilet to a desk.
        </li>
        <li>
          <strong style={strong}>More time on high-touch points.</strong> Door handles, switches, taps, counters and
          shared equipment get regular disinfection, not only a wipe when they look dirty.
        </li>
        <li>
          <strong style={strong}>Trained, consistent staff.</strong> The same team cleans your site each visit, and
          cleaners placed in clinics are trained in infection control before their first shift. That costs more than a
          rotating roster.
        </li>
        <li>
          <strong style={strong}>Proof of every clean.</strong> A photo checklist after each visit shows what was done,
          so you are not relying on a sign-in sheet.
        </li>
      </ul>

      <p>
        For a clinic this is what accreditation asks for. For an office, gym or childcare centre it means a written
        scope and a clean you can check. A cheaper hourly rate can cost more once you count the call-backs and the
        time spent chasing a cleaner.
      </p>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        How to compare two quotes fairly
      </h2>

      <p>Two quotes are only comparable when they cover the same work. Before you choose, check each one for:</p>

      <ul className="list-disc pl-6 space-y-3">
        <li>A written scope that lists each area and what is done there on every visit.</li>
        <li>The number of visits a week and the times they happen.</li>
        <li>What is excluded, such as consumables, windows and periodic floor work.</li>
        <li>Whether GST is included in the figure you are looking at.</li>
        <li>How long the price is fixed for, and how much notice either side gives to end the contract.</li>
        <li>How you will know each clean was done, such as checklists or photos.</li>
        <li>Proof of public liability insurance and workers compensation cover.</li>
      </ul>

      <p>
        A quote that is much cheaper than the ranges above usually leaves something out, often the time needed to do
        the job properly. Our page on{' '}
        <Link href="/commercial-cleaning" style={link}>
          commercial cleaning in Adelaide
        </Link>{' '}
        covers what a regular commercial clean includes, and our guide to{' '}
        <Link href="/cleaning-companies-adelaide" style={link}>
          choosing between cleaning companies in Adelaide
        </Link>{' '}
        lists the questions worth asking any cleaner. If you manage several sites, see how we work with{' '}
        <Link href="/facility-management-adelaide" style={link}>
          facility managers in Adelaide
        </Link>
        .
      </p>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        Getting a price for your site
      </h2>

      <p>
        We walk your site with you for free, agree a written scope and send one fixed monthly price. That gives you a
        figure you can hold up against your current cleaner, line by line. If you run an office, start with our page on{' '}
        <Link href="/commercial-cleaning/office-cleaning" style={link}>
          office cleaning in Adelaide
        </Link>
        .
      </p>
    </ArticleShell>
  )
}

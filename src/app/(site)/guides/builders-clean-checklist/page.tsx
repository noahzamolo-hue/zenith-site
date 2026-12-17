import type { Metadata } from 'next'
import Link from 'next/link'
import { ArticleShell, h2Style } from '@/components/guides/ArticleShell'
import { getGuideBySlug } from '@/lib/guides'

const guide = getGuideBySlug('builders-clean-checklist')!

export const metadata: Metadata = {
  title: { absolute: 'Builders Clean Checklist Adelaide | Zenith Facility Management' },
  description:
    'A builders clean checklist for Adelaide commercial fit-outs: what to clean at the rough and final stages, room by room, and how to deal with construction dust safely.',
  alternates: { canonical: `https://zenithfacilitymanagement.com.au/guides/${guide.slug}` },
  openGraph: { title: guide.title, description: guide.description, type: 'article' },
}

const strong = { color: '#0D1F3C' }
const link = { color: '#2A7FBC', fontWeight: 600 }

export default function Page() {
  return (
    <ArticleShell guide={guide}>
      <p className="text-lg leading-relaxed" style={{ color: '#374151' }}>
        A builders clean is the last job before an Adelaide office, clinic or shop is handed over, and it is where the
        client first sees the finished space. This checklist sets out what a builders clean includes at each stage, so
        a builder or project manager can brief a cleaner and check the work before handover. For how we do it, see our
        page on{' '}
        <Link href="/commercial-cleaning/builders-cleaning" style={link}>
          builders cleaning in Adelaide
        </Link>
        .
      </p>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        The three stages of a builders clean
      </h2>

      <ol className="list-decimal pl-6 space-y-3">
        <li>
          <strong style={strong}>Rough clean, after the trades finish.</strong> Rubbish, offcuts and packaging removed,
          and the bulk of the dust taken off floors and surfaces so finishing work and inspections can happen.
        </li>
        <li>
          <strong style={strong}>Final clean, in the days before handover.</strong> Every surface cleaned top to bottom,
          glass and fixtures detailed, and floors finished, so the space is ready for the client to move in.
        </li>
        <li>
          <strong style={strong}>Touch-up clean, after defects are fixed.</strong> Trades returning to fix defects
          bring dust and marks back, so the rooms they worked in get cleaned again.
        </li>
      </ol>

      <p>
        Fine dust keeps settling for days after work stops, which is why the final clean is best left as close to
        handover as the program allows.
      </p>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        Final clean checklist, room by room
      </h2>

      <p>Work from the top of each room down, so dust that falls is picked up on the way.</p>

      <h3 className="text-xl font-bold pt-2" style={strong}>
        Every room
      </h3>
      <ul className="list-disc pl-6 space-y-2">
        <li>Light fittings, vents, air conditioning grilles and exposed beams dusted.</li>
        <li>Walls checked for dust and marks, with switch plates and power points wiped.</li>
        <li>Doors, frames and handles wiped, and door tracks cleared.</li>
        <li>Joinery cleaned inside and out, including drawers, shelves and cupboard tops.</li>
        <li>Skirting boards, window sills and ledges wiped.</li>
        <li>Stickers, labels and protective film removed from fixtures and fittings.</li>
      </ul>

      <h3 className="text-xl font-bold pt-2" style={strong}>
        Glass
      </h3>
      <ul className="list-disc pl-6 space-y-2">
        <li>Internal glass, partitions and glass doors cleaned of labels, paint and plaster without scratching.</li>
        <li>Window frames and tracks vacuumed and wiped.</li>
        <li>External glass reachable safely from the ground cleaned, with high windows booked with a specialist.</li>
      </ul>

      <h3 className="text-xl font-bold pt-2" style={strong}>
        Kitchens and bathrooms
      </h3>
      <ul className="list-disc pl-6 space-y-2">
        <li>Grout haze, silicone smears and adhesive removed from tiles, tapware and splashbacks.</li>
        <li>Basins, toilets, mirrors and benches cleaned and polished.</li>
        <li>Appliances wiped inside and out, and their packaging removed.</li>
        <li>Exhaust fans and grilles dusted.</li>
      </ul>

      <h3 className="text-xl font-bold pt-2" style={strong}>
        Floors
      </h3>
      <ul className="list-disc pl-6 space-y-2">
        <li>Hard floors cleaned of plaster, paint and adhesive, then mopped.</li>
        <li>Carpets vacuumed edge to edge with a vacuum suited to fine dust.</li>
        <li>Entry mats, stairs and lift floors cleaned.</li>
      </ul>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        Construction dust needs care
      </h2>

      <p>
        Construction dust is not ordinary dust. SafeWork SA says respirable crystalline silica is found in construction
        materials such as concrete, bricks, tiles, hebel, mortar and engineered stone, and it lists dry sweeping rather
        than wet cleaning as one of the ways people are exposed to it.
      </p>

      <p>
        For a builders clean, that means fine dust is picked up with a vacuum fitted with a high-efficiency filter, or
        cleaned with wet methods, and never dry swept or blown around with compressed air. Ask any cleaner you book how
        they deal with fine dust before they start.
      </p>

      <h2 className="text-2xl md:text-3xl font-bold pt-4" style={h2Style}>
        Before you sign off the clean
      </h2>

      <ul className="list-disc pl-6 space-y-3">
        <li>Walk every room with the cleaner, and check high surfaces and inside joinery, not only floors.</li>
        <li>Run a hand along sills and ledges, where fine dust shows up first.</li>
        <li>Look at glass from an angle in daylight to spot smears and leftover adhesive.</li>
        <li>Ask for photos room by room, so the builder and the client both have a record.</li>
        <li>List anything missed and agree when it will be fixed before the client walks through.</li>
      </ul>

      <p>
        Once the space is handed over, regular cleaning keeps it the way the client first saw it. Our page on{' '}
        <Link href="/commercial-cleaning" style={link}>
          commercial cleaning in Adelaide
        </Link>{' '}
        covers ongoing cleaning for offices, shops and other workplaces.
      </p>

      <p className="text-sm" style={{ color: '#6B7A8D' }}>
        Source: SafeWork SA, Respirable crystalline silica in construction and demolition work.
      </p>
    </ArticleShell>
  )
}

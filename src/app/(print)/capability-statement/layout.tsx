import type { Metadata } from 'next'

// Print-only document: keep it out of Google so it doesn't compete with /about.
export const metadata: Metadata = {
  title: 'Capability Statement',
  description: 'Zenith Facility Management capability statement for Adelaide medical and clinical cleaning.',
  alternates: { canonical: 'https://zenithfacilitymanagement.com.au/capability-statement' },
  robots: { index: false, follow: true },
}

export default function CapabilityLayout({ children }: { children: React.ReactNode }) {
  return children
}

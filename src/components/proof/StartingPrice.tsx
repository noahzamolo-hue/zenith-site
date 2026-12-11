import { startingPriceText } from '@/lib/proof'

/* One line such as "Most GP clinics from $X per week + GST".
   Renders nothing until startingPriceText is set in src/lib/proof.ts. */
export default function StartingPrice({ dark = false }: { dark?: boolean }) {
  if (!startingPriceText) return null
  return (
    <p className="text-sm font-semibold" style={{ color: dark ? 'rgba(255,255,255,0.8)' : '#0D1F3C' }}>
      {startingPriceText}
    </p>
  )
}

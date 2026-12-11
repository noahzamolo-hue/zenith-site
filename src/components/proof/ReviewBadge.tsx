import { Star } from 'lucide-react'
import { business } from '@/lib/business'
import { googleReviews, showReviewBadge } from '@/lib/proof'

/* "★ 4.9 from 12 Google reviews". Renders nothing until the profile has
   enough real reviews (see src/lib/proof.ts). */
export default function ReviewBadge({ dark = false }: { dark?: boolean }) {
  if (!showReviewBadge) return null
  const text = `${googleReviews.rating.toFixed(1)} from ${googleReviews.count} Google reviews`
  const inner = (
    <>
      <Star size={15} fill="#F5B301" stroke="#F5B301" />
      <span>{text}</span>
    </>
  )
  const className = 'inline-flex items-center gap-2 text-sm font-semibold'
  const style = { color: dark ? 'rgba(255,255,255,0.85)' : '#0D1F3C' }
  return business.googleBusinessProfileUrl ? (
    <a href={business.googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer" className={className} style={style}>
      {inner}
    </a>
  ) : (
    <span className={className} style={style}>
      {inner}
    </span>
  )
}

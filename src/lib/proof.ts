/* ─────────────────────────────────────────────────────────────
   REVIEWS AND PRICE — real content only.

   Everything here starts empty, and each section on the site stays
   hidden until it is filled in. Never put made-up quotes, ratings or
   prices here: clinics check, and Google treats fake reviews as spam.
   ───────────────────────────────────────────────────────────── */

// TODO(Noah): copy these from the Google Business Profile. The badge only
// shows once there are at least MIN_REVIEWS_TO_SHOW reviews.
export const googleReviews = {
  rating: 0, // e.g. 4.9
  count: 0, // e.g. 12
}
export const MIN_REVIEWS_TO_SHOW = 5

// TODO(Noah): one plain line, e.g. "Most GP clinics from $X per week + GST".
// Leave empty to hide the line everywhere.
export const startingPriceText = ''

export const showReviewBadge =
  googleReviews.count >= MIN_REVIEWS_TO_SHOW && googleReviews.rating > 0

export function canSaveReview(draft: string, saved: string | null, rating?: number, savedRating?: number | null) {
  const text = draft.trim();
  return text.length > 0 && text.length <= 2000 && (text !== saved || rating !== savedRating);
}

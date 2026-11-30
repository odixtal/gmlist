import type { CreateGameDto, GameDraft, GameDraftErrors } from '../types';

type DraftResult =
  | { status: 'valid'; data: CreateGameDto }
  | { status: 'invalid'; errors: GameDraftErrors };

export function parseGameDraft(draft: GameDraft): DraftResult {
  const name = draft.name.trim();
  const rating = draft.rating.trim();
  const score = Number(rating);
  const errors: GameDraftErrors = {};

  if (!name) errors.name = 'Укажите название игры.';
  if (!rating || !Number.isFinite(score) || score < 0 || score > 5) {
    errors.rating = 'Укажите рейтинг от 0 до 5.';
  }

  return Object.keys(errors).length
    ? { status: 'invalid', errors }
    : { status: 'valid', data: { name, rating: score, released: null, background_image: null } };
}

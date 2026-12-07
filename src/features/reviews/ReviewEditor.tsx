import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../games/api/client';
import { getErrorMessage } from '../games/api/errors';
import { libraryKey } from '../games/hooks/useLibrary';
import type { Game } from '../games/types';
import { canSaveReview } from './review';

export function ReviewEditor({ game }: { game: Game }) {
  const [draft, setDraft] = useState(game.review ?? '');
  const [ratingInput, setRatingInput] = useState(game.reviewRating?.toString() ?? '');
  const rating = Number(ratingInput);
  const client = useQueryClient();
  const navigate = useNavigate();
  const save = useMutation({
    mutationFn: async (body: { text: string; rating: number }) => {
      const response = await apiClient.put<Pick<Game, 'review' | 'reviewRating'>>(`/games/${game.id}/review`, body);
      return response.data;
    },
    onSuccess: async saved => {
      await client.cancelQueries({ queryKey: libraryKey });
      client.setQueryData<Game[]>(libraryKey, games =>
        games?.map(item => item.id === game.id ? { ...item, ...saved } : item));
    },
  });
  const ready = ratingInput !== '' && rating >= 0 && rating <= 5 && canSaveReview(draft, game.review ?? null, rating, game.reviewRating);
  return (
    <form className="review-form" onSubmit={event => {
      event.preventDefault();
      if (ready && !save.isPending) save.mutate({ text: draft.trim(), rating }, {
        onSuccess: () => navigate('/library', { replace: true }),
      });
    }}>
      <label htmlFor="review-rating">Моя оценка от 0 до 5</label>
      <input id="review-rating" className="search-input review-rating" type="number"
        min={0} max={5} step="any" value={ratingInput} disabled={save.isPending}
        onChange={event => setRatingInput(event.currentTarget.value)} />
      <label htmlFor="review-text">Личная рецензия</label>
      <textarea id="review-text" maxLength={2000} value={draft} disabled={save.isPending}
        onChange={event => setDraft(event.target.value)} />
      <small>{draft.length} / 2000</small>
      {save.error && <p role="alert">{getErrorMessage(save.error)}</p>}
      <div className="review-actions">
        <button className="btn btn-primary" disabled={!ready || save.isPending}>{save.isPending ? 'Сохранение…' : 'Сохранить рецензию'}</button>
        <button type="button" className="back-link" disabled={save.isPending} onClick={() => navigate('/library')}>Отмена</button>
      </div>
    </form>
  );
}

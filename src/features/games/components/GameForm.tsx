import { useState } from 'react';
import type { ChangeEvent, SubmitEvent } from 'react';
import { Button } from '@/shared/components/Button';
import { parseGameDraft } from '../model/gameDraft';
import type { CreateGameDto, GameDraft, GameDraftErrors } from '../types';

interface GameFormProps {
  onCreate: (game: CreateGameDto) => Promise<void>;
  isSaving: boolean;
  error: string | null;
}

const emptyDraft: GameDraft = { name: '', rating: '' };

export function GameForm({ onCreate, isSaving, error }: GameFormProps) {
  const [draft, setDraft] = useState<GameDraft>(emptyDraft);
  const [errors, setErrors] = useState<GameDraftErrors>({});

  function changeField(field: keyof GameDraft, event: ChangeEvent<HTMLInputElement>) {
    const { value } = event.currentTarget;
    setDraft((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving) return;

    const parsed = parseGameDraft(draft);
    if (parsed.status === 'invalid') {
      setErrors(parsed.errors);
      return;
    }
    try {
      await onCreate(parsed.data);
      setDraft(emptyDraft);
    } catch {}
  }

  return (
    <form className="game-form" onSubmit={submit} noValidate>
      <h2>Добавить игру</h2>
      <fieldset disabled={isSaving}>
        <label>
          Название
          <input value={draft.name} onChange={(event) => changeField('name', event)}
            required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
          {errors.name && <span id="name-error" className="field-error" role="alert">{errors.name}</span>}
        </label>
        <label>
          Рейтинг
          <input type="number" min="0" max="5" step="any" value={draft.rating}
            onChange={(event) => changeField('rating', event)} required
            aria-invalid={Boolean(errors.rating)} aria-describedby={errors.rating ? 'rating-error' : undefined} />
          {errors.rating && <span id="rating-error" className="field-error" role="alert">{errors.rating}</span>}
        </label>
        <Button type="submit" disabled={isSaving}>{isSaving ? 'Сохранение…' : 'Сохранить'}</Button>
      </fieldset>
      {error && <p className="field-error" role="alert">{error}</p>}
    </form>
  );
}

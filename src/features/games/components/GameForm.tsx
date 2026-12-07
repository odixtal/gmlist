import { useState } from 'react';
import { Button } from '@/shared/components/Button';
import { SearchInput } from '@/shared/components/SearchInput';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { getErrorMessage } from '../api/errors';
import { useGamesQuery } from '../hooks/useGamesQuery';
import { useCreateLibraryGame } from '../hooks/useLibrary';
import { GameList } from './GameList';

export function GameForm() {
  const [search, setSearch] = useState('');
  const term = search.trim();
  const query = useDebounce(term, 400);
  const results = useGamesQuery(query, Boolean(query) && query === term);
  const create = useCreateLibraryGame();

  return (
    <section className="game-form" aria-label="Добавить игру">
      <h2>Добавить игру</h2>
      <SearchInput value={search} placeholder="Поиск по названию"
        onChange={event => { setSearch(event.target.value); create.reset(); }}
        disabled={create.isPending} />
      {term && (query !== term || results.isPending ? <p role="status">Поиск…</p>
        : results.error ? <p role="alert">{getErrorMessage(results.error)} <Button onClick={() => results.refetch()}>Повторить поиск</Button></p>
        : <GameList games={results.data} renderAction={({ name, rating, released, background_image }) => (
          <Button className="btn-primary" disabled={create.isPending} onClick={() =>
            create.mutate({ name, rating, released, background_image }, { onSuccess: () => setSearch('') })}>
            Добавить в мои игры
          </Button>
        )} />)}
      {create.error && <p role="alert">{getErrorMessage(create.error)}</p>}
    </section>
  );
}

import { FavoriteButton } from '@/features/games/components/FavoriteButton';
import { getErrorMessage } from '@/features/games/api/errors';
import { GameList } from '@/features/games/components/GameList';
import { useGamesQuery } from '@/features/games/hooks/useGamesQuery';
import { AsyncBoundary } from '@/shared/components/AsyncBoundary';
import { Button } from '@/shared/components/Button';
import { SearchInput } from '@/shared/components/SearchInput';
import { useDebounce } from '@/shared/hooks/useDebounce';
import { useLocalStorage } from '@/shared/hooks/useLocalStorage';
import type { AsyncState } from '@/shared/types/asyncState';
import type { Game } from '@/features/games/types';

export function HomePage() {
  const [search, setSearch] = useLocalStorage('gmlist_search', '', (value): value is string => typeof value === 'string');
  const query = useDebounce(search.trim(), 400);
  const { data, isPending, isFetching, error, refetch } = useGamesQuery(query);

  const state: AsyncState<Game[]> = isPending
    ? { status: 'loading' }
    : error
      ? { status: 'error', error: getErrorMessage(error) }
      : { status: 'success', data };

  return (
    <>
      <section className="catalog-heading" aria-labelledby="catalog-title">
        <h1 id="catalog-title">Каталог игр</h1>
        <div className="search-controls">
          <SearchInput
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Поиск по названию"
          />
          <Button type="button" onClick={() => setSearch('')} disabled={!search}>
            Сбросить
          </Button>
        </div>
      </section>
      <AsyncBoundary state={state} onRetry={refetch} isBusy={isFetching} renderSuccess={(games) => <GameList games={games} renderAction={({ id }) => <FavoriteButton gameId={id} />} />} />
    </>
  );
}
